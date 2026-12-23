// Challenge 3: first name, last name and initials
const fullName = "Asha Kumar";
const parts = fullName.split(" ");
const first = parts[0];
const last = parts[1];

console.log(`First: ${first}`);
console.log(`Last: ${last}`);
console.log(`Initials: ${fullName[0]}${last[0]}`);
console.log(`Letters: ${fullName.replace(" ", "").length}`);
