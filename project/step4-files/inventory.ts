// Step 4: save and load the inventory as JSON
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

type Category = "food" | "drinks" | "household";

interface Product {
  id: number;
  name: string;
  category: Category;
  price: number;
  stock: number;
}

type Result =
  | { ok: true; message: string }
  | { ok: false; error: string };

const LOW_STOCK = 5;
const FILE = "inventory.json";
const rl = readline.createInterface({ input, output });

function showTable(products: Product[]): void {
  console.log("ID  Name            Category     Price  Stock");
  console.log("-".repeat(45));
  for (const p of products) {
    const flag = p.stock < LOW_STOCK ? "  low!" : "";
    console.log(
      String(p.id).padEnd(4) +
        p.name.padEnd(16) +
        p.category.padEnd(11) +
        p.price.toFixed(2).padStart(7) +
        String(p.stock).padStart(7) +
        flag,
    );
  }
}

function addProduct(
  products: Product[],
  name: string,
  category: Category,
  price: number,
  stock: number,
): Product {
  const ids = products.map((p) => p.id);
  const id = ids.length === 0 ? 1 : Math.max(...ids) + 1;
  const product: Product = { id, name, category, price, stock };
  products.push(product);
  return product;
}

function sell(products: Product[], id: number, quantity: number): Result {
  const product = products.find((p) => p.id === id);
  if (product === undefined) {
    return { ok: false, error: `No product with id ${id}` };
  }
  if (quantity > product.stock) {
    return { ok: false, error: `Only ${product.stock} ${product.name} left` };
  }
  product.stock -= quantity;
  const total = (quantity * product.price).toFixed(2);
  return { ok: true, message: `Sold ${quantity} x ${product.name} for $${total}` };
}

async function askNumber(question: string): Promise<number> {
  while (true) {
    const text = (await rl.question(question)).trim();
    const value = Number(text);
    if (text !== "" && Number.isFinite(value) && value >= 0) {
      return value;
    }
    console.log("Please type a number, like 12.50");
  }
}

function isCategory(text: string): text is Category {
  return text === "food" || text === "drinks" || text === "household";
}

async function askCategory(): Promise<Category> {
  while (true) {
    const answer = await rl.question("Category (food/drinks/household): ");
    const text = answer.trim().toLowerCase();
    if (isCategory(text)) {
      return text;
    }
    console.log("Please type food, drinks or household");
  }
}

function isProduct(value: unknown): value is Product {
  if (typeof value !== "object" || value === null) return false;
  const p = value as Record<string, unknown>;
  return (
    typeof p.id === "number" &&
    typeof p.name === "string" &&
    typeof p.category === "string" &&
    isCategory(p.category) &&
    typeof p.price === "number" &&
    typeof p.stock === "number"
  );
}

function loadProducts(): Product[] {
  if (!existsSync(FILE)) {
    return [{ id: 1, name: "Rice 5kg", category: "food", price: 12.5, stock: 20 }];
  }
  try {
    const data: unknown = JSON.parse(readFileSync(FILE, "utf8"));
    if (Array.isArray(data) && data.every(isProduct)) {
      console.log(`Loaded ${data.length} products from ${FILE}`);
      return data;
    }
    console.log(`${FILE} has data in the wrong shape.`);
  } catch (error) {
    console.log(`Could not read ${FILE}: ${(error as Error).message}`);
  }
  return [];
}

function saveProducts(products: Product[]): void {
  writeFileSync(FILE, JSON.stringify(products, null, 2));
  console.log(`Saved ${products.length} products to ${FILE}`);
}

async function main(): Promise<void> {
  const products = loadProducts();
  while (true) {
    console.log("\n1) Show  2) Add  3) Sell  0) Save and quit");
    const choice = (await rl.question("Choose: ")).trim();
    if (choice === "1") {
      showTable(products);
    } else if (choice === "2") {
      const name = (await rl.question("Name: ")).trim();
      const category = await askCategory();
      const price = await askNumber("Price: ");
      const stock = await askNumber("Stock: ");
      const product = addProduct(products, name, category, price, stock);
      console.log(`Added ${product.name} with id ${product.id}.`);
    } else if (choice === "3") {
      const id = await askNumber("Product id: ");
      const quantity = await askNumber("Quantity: ");
      const result = sell(products, id, quantity);
      console.log(result.ok ? result.message : `Error: ${result.error}`);
    } else if (choice === "0") {
      saveProducts(products);
      console.log("Bye!");
      break;
    } else {
      console.log("Please choose 1, 2, 3 or 0");
    }
  }
  rl.close();
}

await main();
