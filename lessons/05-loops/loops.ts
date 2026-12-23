// Loops: repeat work
for (let i = 1; i <= 3; i++) {
  console.log(`Round ${i}`);
}

const scores: number[] = [72, 85, 90, 64];
let total = 0;
for (const score of scores) {
  total += score;
}
console.log(`Total: ${total}, average: ${total / scores.length}`);

for (const [index, score] of scores.entries()) {
  console.log(`#${index + 1}: ${score}`);
}

let countdown = 3;
while (countdown > 0) {
  console.log(`${countdown}...`);
  countdown--;
}
console.log("Go!");

for (const score of scores) {
  if (score < 70) continue;
  if (score === 90) break;
  console.log(`Good score: ${score}`);
}
