// Making decisions
const score: number = 84;
const attendance: number = 92;

if (score >= 60) {
  console.log("Pass");
} else {
  console.log("Fail");
}

let letter: string;
if (score >= 90) {
  letter = "A";
} else if (score >= 80) {
  letter = "B";
} else if (score >= 70) {
  letter = "C";
} else if (score >= 60) {
  letter = "D";
} else {
  letter = "F";
}
console.log(`Letter grade: ${letter}`);

switch (letter) {
  case "A":
    console.log("Excellent!");
    break;
  case "B":
    console.log("Very good");
    break;
  case "C":
  case "D":
    console.log("Keep practising");
    break;
  default:
    console.log("Let's make a plan");
}

if (score >= 80 && attendance >= 90) {
  console.log("On the honors list");
}
if (!(score < 60 || attendance < 75)) {
  console.log("Can take the final exam");
}

const result = score >= 60 ? "passed" : "failed";
console.log(`You ${result}.`);
