# Prompts used in the video

These are the prompts from *Learn TypeScript Using AI*, in the order they appear. Your AI assistant may write slightly different code than the code in this repo, and that's fine: compare its answer with the code here, check it with `npx tsc`, run it, and ask follow-up questions.

**Prompt template:** say you're a beginner, name the TypeScript and Node.js versions, ask for one small thing, ask for an explanation, and ask what could go wrong.

## How to use AI to learn

**Prompt template we'll reuse**

```text
I'm a beginner learning TypeScript 7.1 with Node.js 26.
Write a small program that <does one thing>.
Use strict types and clear names.
Then explain each line in simple words,
and tell me what could go wrong.
```

## Lesson 1: Hello, TypeScript

**Lesson 1 prompt**

```text
I'm a beginner learning TypeScript 7.1 with Node.js 26.
Write a program called hello.ts that stores a message
in a typed variable and prints two lines.
Explain each line in simple words.
```

## Reading error messages

**Use AI to understand errors**

```text
I'm learning TypeScript. Here is my code and the full error:
<paste the line of code>
<paste the whole error message>
What does it mean, in simple words?
Show me two different ways to fix it.
```

## Lesson 2: Variables and types

**Lesson 2 prompt**

```text
I'm a beginner learning TypeScript 7.1.
Show me variables with the basic types: string, number,
boolean and an array. Show let vs const, template strings,
and how to turn text into a number. Explain each line.
```

**Challenge 2**

```text
Convert 36.6 degrees Celsius to Fahrenheit.
Formula: celsius * 9 / 5 + 32
Bonus: print it with 1 decimal place.
```

## Lesson 3: Numbers and strings

**Lesson 3 prompt**

```text
I'm a beginner learning TypeScript 7.1.
Show me the maths operators, comparisons with ===,
useful string methods, indexing and slicing,
and how to format numbers. Explain each line.
```

**Challenge 3**

```text
Start with the full name "Asha Kumar".
Print the first name, the last name, the initials,
and how many letters it has (without the space).
Hint: look up the string method split.
```

## Lesson 4: Conditions

**Lesson 4 prompt**

```text
I'm a beginner learning TypeScript 7.1.
Given a score out of 100, print pass or fail, find the
letter grade, and pick a comment with switch.
Also show &&, ||, ! and the ? : operator. Explain each line.
```

**Challenge 4**

```text
1. Print whether a number is even or odd.
2. Check if a year is a leap year: divisible by 4,
   but not by 100, unless also divisible by 400.
Try 2024, 1900, 2000 and 2027.
```

## Lesson 5: Loops

**Lesson 5 prompt**

```text
I'm a beginner learning TypeScript 7.1.
Show me a counting for loop, for...of over an array,
entries() for the index, a while loop, and break
and continue. Explain each line.
```

**Challenge 5**

```text
FizzBuzz: for the numbers 1 to 15, print
"Fizz" if divisible by 3, "Buzz" if divisible by 5,
"FizzBuzz" if divisible by both, otherwise the number.
Print them all on one line.
```

## Lesson 6: Functions

**Lesson 6 prompt**

```text
I'm a beginner learning TypeScript 7.1.
Show me functions with typed parameters and return types,
an optional parameter, a default value, an arrow function,
and map, filter and reduce. Explain each line.
```

**Challenge 6**

```text
Write two functions with full types:
1. countVowels(text) returns how many vowels the text has.
2. formatPrice(amount, currency) returns text like "$3.50".
   currency should default to "$".
```

## Lesson 7: Objects and interfaces

**Lesson 7 prompt**

```text
I'm a beginner learning TypeScript 7.1.
Show me how to describe objects with a type alias and
an interface, with an optional and a readonly property.
Then use an array of objects. Explain each line.
```

**Challenge 7**

```text
Make an interface Movie with title, year and rating.
Create an array of three movies.
Find and print the movie with the best rating.
```

## Lesson 8: Union types

**Lesson 8 prompt**

```text
I'm a beginner learning TypeScript 7.1.
Show me union types, including a union of exact strings,
narrowing with typeof, and values that may be undefined,
with ?. and ??. Explain each line.
```

**Challenge 8**

```text
Make a type Light that can only be "red", "yellow" or "green".
Write a function next(light: Light): Light that returns
the next colour. Print 4 changes, starting from red.
```

## Project: plan the Inventory Tracker

**Ask the AI for a plan first**

```text
I'm a beginner learning TypeScript 7.1 with Node.js 26.
I want to build a terminal Inventory Tracker for a small shop.
Don't write the code yet. Suggest the types I need,
and split the work into 5 small steps I can test one by one.
```

## Step 1: Types and data

**Step 1 prompt**

```text
Step 1: write inventory.ts with a Category type that only
allows "food", "drinks" or "household", a Product interface,
an array of 4 products, and print them as a neat table.
Also print the total stock value and the low-stock items.
```

## Step 2: Functions with checks

**Step 2 prompt**

```text
Step 2: move the code into typed functions: showTable,
addProduct (it picks the next id) and sell(id, quantity).
sell must never sell more than is in stock. Return a Result type
instead of throwing errors. Mark low-stock rows.
```

## Step 3: A menu and safe input

**Step 3 prompt**

```text
Step 3: add a menu loop: 1) Show 2) Add 3) Sell 0) Quit.
Read the keyboard with node:readline/promises.
If the user types a wrong number or category, explain
the problem and ask again. Never crash on bad input.
```

**Ask: what could go wrong?**

```text
Here is my inventory.ts menu code.
What inputs could still cause problems?
List them, and don't fix them yet.
```

## Step 4: Saving to a JSON file

**Step 4 prompt**

```text
Step 4: save the products to inventory.json when the user
quits, and load them when the program starts.
Use node:fs. Treat the file's data as unknown and check
its shape before using it.
```

## Step 5: Classes and modules

**Step 5 prompt**

```text
Step 5: put the data and functions in an Inventory class
in inventory.ts, and export it. Move the menu to main.ts.
Fix: whole numbers only for ids and quantities, a wider
name column, and never save over a bad file.
```
