// Challenge 4: even or odd, and leap years
const n = 7;
console.log(`${n} is ${n % 2 === 0 ? "even" : "odd"}`);

for (const year of [2024, 1900, 2000, 2027]) {
  const leap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
  console.log(`${year}: ${leap ? "leap year" : "not a leap year"}`);
}
