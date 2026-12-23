// Step 1: describe the data with types
type Category = "food" | "drinks" | "household";

interface Product {
  id: number;
  name: string;
  category: Category;
  price: number;
  stock: number;
}

const products: Product[] = [
  { id: 1, name: "Rice 5kg", category: "food", price: 12.5, stock: 20 },
  { id: 2, name: "Orange juice", category: "drinks", price: 3.2, stock: 4 },
  { id: 3, name: "Dish soap", category: "household", price: 2.75, stock: 15 },
  { id: 4, name: "Biscuits", category: "food", price: 1.8, stock: 2 },
];

console.log("ID  Name            Category     Price  Stock");
console.log("-".repeat(45));
for (const p of products) {
  console.log(
    String(p.id).padEnd(4) +
      p.name.padEnd(16) +
      p.category.padEnd(11) +
      p.price.toFixed(2).padStart(7) +
      String(p.stock).padStart(7),
  );
}

const value = products.reduce((sum, p) => sum + p.price * p.stock, 0);
console.log(`Stock value: $${value.toFixed(2)}`);

const low = products.filter((p) => p.stock < 5).map((p) => p.name);
console.log(`Low stock: ${low.join(", ")}`);
