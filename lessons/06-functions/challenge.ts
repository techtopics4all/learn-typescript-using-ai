// Challenge 6: two small functions
function countVowels(text: string): number {
  let count = 0;
  for (const ch of text.toLowerCase()) {
    if ("aeiou".includes(ch)) count++;
  }
  return count;
}

function formatPrice(amount: number, currency = "$"): string {
  return `${currency}${amount.toFixed(2)}`;
}

console.log(countVowels("TypeScript is fun"));
console.log(formatPrice(3.5), formatPrice(12, "€"));
