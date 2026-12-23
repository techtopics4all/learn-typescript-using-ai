// Step 5: the Inventory class, in its own module
import { existsSync, readFileSync, writeFileSync } from "node:fs";

export type Category = "food" | "drinks" | "household";

export interface Product {
  id: number;
  name: string;
  category: Category;
  price: number;
  stock: number;
}

export type Result =
  | { ok: true; message: string }
  | { ok: false; error: string };

export function isCategory(text: string): text is Category {
  return text === "food" || text === "drinks" || text === "household";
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

export class Inventory {
  static readonly LOW_STOCK = 5;
  private products: Product[] = [];
  private readonly file: string;

  constructor(file: string) {
    this.file = file;
  }

  load(): string {
    if (!existsSync(this.file)) return "Starting a new inventory";
    const data: unknown = JSON.parse(readFileSync(this.file, "utf8"));
    if (!Array.isArray(data) || !data.every(isProduct)) {
      throw new Error(`${this.file} has data in the wrong shape`);
    }
    this.products = data;
    return `Loaded ${data.length} products from ${this.file}`;
  }

  save(): string {
    writeFileSync(this.file, JSON.stringify(this.products, null, 2));
    return `Saved ${this.products.length} products to ${this.file}`;
  }

  add(name: string, category: Category, price: number, stock: number): Product {
    const ids = this.products.map((p) => p.id);
    const id = ids.length === 0 ? 1 : Math.max(...ids) + 1;
    const product: Product = { id, name, category, price, stock };
    this.products.push(product);
    return product;
  }

  sell(id: number, quantity: number): Result {
    const product = this.products.find((p) => p.id === id);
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

  lowStock(): Product[] {
    return this.products.filter((p) => p.stock < Inventory.LOW_STOCK);
  }

  totalValue(): number {
    return this.products.reduce((sum, p) => sum + p.price * p.stock, 0);
  }

  table(): string[] {
    const rows = [
      "ID  Name                Category     Price  Stock",
      "-".repeat(49),
    ];
    for (const p of this.products) {
      const name = p.name.length > 19 ? p.name.slice(0, 18) + "…" : p.name;
      const flag = p.stock < Inventory.LOW_STOCK ? "  low!" : "";
      rows.push(
        String(p.id).padEnd(4) +
          name.padEnd(20) +
          p.category.padEnd(11) +
          p.price.toFixed(2).padStart(7) +
          String(p.stock).padStart(7) +
          flag,
      );
    }
    return rows;
  }
}
