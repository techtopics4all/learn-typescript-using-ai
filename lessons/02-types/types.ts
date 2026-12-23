// Variables and their types
const name: string = "Asha";
let age: number = 17;
const height = 1.62; // TypeScript works out: number
const isStudent: boolean = true;

console.log(name, age, height, isStudent);
console.log(typeof name, typeof age, typeof isStudent);

age = age + 1; // let can change, const can't
console.log(`Next year, ${name} will be ${age}.`);

const text = "42";
const num = Number(text);
console.log(num + 8);
console.log(text + 8);

const hobbies: string[] = ["chess", "music"];
hobbies.push("coding");
console.log(hobbies, hobbies.length);
