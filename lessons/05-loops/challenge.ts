// Challenge 5: FizzBuzz from 1 to 15
const words: string[] = [];
for (let i = 1; i <= 15; i++) {
  if (i % 15 === 0) {
    words.push("FizzBuzz");
  } else if (i % 3 === 0) {
    words.push("Fizz");
  } else if (i % 5 === 0) {
    words.push("Buzz");
  } else {
    words.push(String(i));
  }
}
console.log(words.join(" "));
