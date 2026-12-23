// Step 5: the menu, using the Inventory class
import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { Inventory, isCategory, type Category } from "./inventory.ts";

const rl = readline.createInterface({ input, output });

async function askNumber(question: string, wholeOnly = false): Promise<number> {
  while (true) {
    const text = (await rl.question(question)).trim();
    const value = Number(text);
    if (text === "" || !Number.isFinite(value) || value < 0) {
      console.log("Please type a number, like 12.50");
    } else if (wholeOnly && !Number.isInteger(value)) {
      console.log("Please type a whole number, like 3");
    } else {
      return value;
    }
  }
}

async function askCategory(): Promise<Category> {
  while (true) {
    const answer = await rl.question("Category (food/drinks/household): ");
    const text = answer.trim().toLowerCase();
    if (isCategory(text)) return text;
    console.log("Please type food, drinks or household");
  }
}

async function main(): Promise<void> {
  const inventory = new Inventory("inventory.json");
  try {
    console.log(inventory.load());
  } catch (error) {
    console.log(`Error: ${(error as Error).message}`);
    rl.close();
    return;
  }
  while (true) {
    console.log("\n1) Show  2) Add  3) Sell  4) Report  0) Save and quit");
    const choice = (await rl.question("Choose: ")).trim();
    if (choice === "1") {
      console.log(inventory.table().join("\n"));
    } else if (choice === "2") {
      const name = (await rl.question("Name: ")).trim();
      const category = await askCategory();
      const price = await askNumber("Price: ");
      const stock = await askNumber("Stock: ", true);
      const product = inventory.add(name, category, price, stock);
      console.log(`Added ${product.name} with id ${product.id}.`);
    } else if (choice === "3") {
      const id = await askNumber("Product id: ", true);
      const quantity = await askNumber("Quantity: ", true);
      const result = inventory.sell(id, quantity);
      console.log(result.ok ? result.message : `Error: ${result.error}`);
    } else if (choice === "4") {
      const low = inventory.lowStock().map((p) => `${p.name} (${p.stock})`);
      console.log(`Stock value: $${inventory.totalValue().toFixed(2)}`);
      console.log(`Low stock: ${low.length > 0 ? low.join(", ") : "none"}`);
    } else if (choice === "0") {
      console.log(inventory.save());
      console.log("Bye!");
      break;
    } else {
      console.log("Please choose 1, 2, 3, 4 or 0");
    }
  }
  rl.close();
}

await main();
