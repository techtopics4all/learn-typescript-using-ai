// Union types and narrowing
type Size = "small" | "medium" | "large";

function priceFor(size: Size): number {
  switch (size) {
    case "small":
      return 2.5;
    case "medium":
      return 3.25;
    case "large":
      return 4;
  }
}
console.log(priceFor("medium"));

function show(value: string | number): string {
  if (typeof value === "number") {
    return value.toFixed(2);
  }
  return value.toUpperCase();
}
console.log(show(3.14159), show("tea"));

const sizes: Size[] = ["small", "medium", "large"];
const found = sizes.find((s) => s.startsWith("l"));
const missing = sizes.find((s) => s.startsWith("x"));
console.log(found, missing);

console.log(found?.toUpperCase());
console.log(missing?.toUpperCase());
console.log(missing ?? "not found");
