// Numbers, comparisons and strings
const a: number = 17;
const b: number = 5;
console.log(a + b, a - b, a * b);
console.log(a / b, Math.floor(a / b), a % b);
console.log(2 ** 10, Math.round(3.14159 * 100) / 100);

console.log(a > b, a === 17, a !== b);

const message = "  Learning TypeScript  ";
const clean = message.trim();
console.log(clean, clean.length);
console.log(clean.toUpperCase());
console.log(clean.replace("Learning", "Loving"));
console.log(clean.includes("Type"));

const word = "TypeScript";
console.log(word[0], word.at(-1));
console.log(word.slice(0, 4), word.slice(4));

const price = 4.5;
console.log(`Price: $${price.toFixed(2)}`);
console.log("|" + "Ravi".padEnd(6) + "|" + String(92).padStart(4) + "|");
