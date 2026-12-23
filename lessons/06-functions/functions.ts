// Functions: name a piece of work
function greet(name: string): string {
  return `Hello, ${name}!`;
}

function average(scores: number[]): number {
  if (scores.length === 0) return 0;
  let total = 0;
  for (const s of scores) total += s;
  return total / scores.length;
}

function describe(name: string, age?: number): string {
  if (age === undefined) return `${name} (age unknown)`;
  return `${name}, ${age}`;
}

function finalPrice(price: number, discount = 0): number {
  return price - price * discount;
}

const double = (n: number): number => n * 2;

console.log(greet("Asha"));
console.log(average([72, 85, 90, 64]), average([]));
console.log(describe("Ravi", 16), "|", describe("Mei"));
console.log(finalPrice(50), finalPrice(50, 0.2));

const scores = [72, 85, 90, 64];
console.log(scores.map(double));
console.log(scores.filter((s) => s >= 70));
console.log(scores.reduce((sum, s) => sum + s, 0));
