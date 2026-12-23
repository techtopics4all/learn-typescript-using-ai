// Step 2: functions that check their input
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

function report(result: Result): void {
  if (result.ok) {
    console.log(result.message);
  } else {
    console.log(`Error: ${result.error}`);
  }
}

const products: Product[] = [
  { id: 1, name: "Rice 5kg", category: "food", price: 12.5, stock: 20 },
  { id: 2, name: "Orange juice", category: "drinks", price: 3.2, stock: 4 },
  { id: 3, name: "Dish soap", category: "household", price: 2.75, stock: 15 },
];

addProduct(products, "Biscuits", "food", 1.8, 12);
report(sell(products, 4, 9));
report(sell(products, 2, 10));
report(sell(products, 7, 1));
showTable(products);
