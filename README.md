# Learn TypeScript Using AI

The code for the video **Learn TypeScript Using AI**, part of a beginner series on the Coder World YouTube channel.

In the video, we use an AI assistant as a learning partner: we ask it for one small piece of code with a clear prompt, go through the code line by line, let TypeScript check it, then run it and read the real output. Along the way we build a small but real project: a shop **Inventory Tracker** that runs in the terminal.

Every program here was checked with **TypeScript 7.1** and run on **Node.js 26** (the current LTS).

## What you need

- Node.js 26 from https://nodejs.org (it comes with npm)
- An editor: VS Code understands TypeScript out of the box
- A terminal. Check your install with `node --version`

## Setup

```bash
git clone <this repo>
cd learn-typescript-using-ai
npm install          # installs TypeScript and the Node types
npx tsc --version    # Version 7.1.x
```

## How to run the code

Node 26 runs `.ts` files directly: it removes the types and runs the JavaScript. **It does not check types**, so check the whole project with `tsc` too:

```bash
npx tsc                       # check every lesson and project step (prints nothing if all is well)
cd lessons/02-types
node types.ts
node challenge.ts
```

The finished project:

```bash
cd project/step5-classes
node main.ts
```

`tsconfig.json` turns on `strict` checks, `noEmit` (only check, don't write JavaScript) and `erasableSyntaxOnly` (only use TypeScript syntax that Node can simply erase).

## Lessons

| Folder | Topic | Files |
|---|---|---|
| `lessons/01-hello` | Your first program, `node` runs it, `npx tsc` checks it | `hello.ts` |
| `lessons/02-types` | `string`, `number`, `boolean`, arrays, `let` and `const`, type inference, template strings, `Number()` | `types.ts`, `challenge.ts` |
| `lessons/03-strings-numbers` | Maths operators, `===`, string methods, indexing and `slice`, `toFixed`, `padEnd` / `padStart` | `strings.ts`, `challenge.ts` |
| `lessons/04-conditions` | `if` / `else if`, `switch`, `&&`, `\|\|`, `!`, the `? :` operator | `conditions.ts`, `challenge.ts` |
| `lessons/05-loops` | `for`, `for...of`, `entries()`, `while`, `break` and `continue` | `loops.ts`, `challenge.ts` |
| `lessons/06-functions` | Typed parameters and return types, optional and default parameters, arrow functions, `map`, `filter`, `reduce` | `functions.ts`, `challenge.ts` |
| `lessons/07-objects` | Type aliases, interfaces, optional and `readonly` properties, arrays of objects | `objects.ts`, `challenge.ts` |
| `lessons/08-unions` | Union types, literal types, narrowing with `typeof`, `undefined`, `?.` and `??` | `unions.ts`, `challenge.ts` |

Each `challenge.ts` is the solution to the "Your turn" challenge from that lesson. Try it yourself first.

## Project: the Inventory Tracker

| Step | New idea | What changes |
|---|---|---|
| `project/step1-types` | Types for your data | A `Category` union type, a `Product` interface, a neat table, stock value with `reduce`, low stock with `filter` |
| `project/step2-functions` | Typed functions | `showTable`, `addProduct`, `sell`, and a `Result` type instead of throwing errors |
| `project/step3-menu` | Keyboard input | A menu with `node:readline/promises`, `async` / `await`, safe number input, an `isCategory` type guard |
| `project/step4-files` | Files and JSON | Saves to `inventory.json` when you quit and loads it when you start. Checks the file's `unknown` data with `isProduct` |
| `project/step5-classes` | Classes and modules | An `Inventory` class in `inventory.ts`, the menu in `main.ts`, whole numbers for ids and quantities, a report |

Step 4 keeps two real bugs that the video shows on purpose: a long product name breaks the table, and a damaged file is replaced by an empty list when you quit. Step 5 fixes both.

## Mistakes, on purpose

The `mistakes` folder has small files with **type errors, on purpose**. It has its own `tsconfig.json` and is left out of the main check. Run them like this:

```bash
cd mistakes
npx tsc --pretty        # shows all 6 type errors
node oops4_args.ts      # node runs it anyway and prints 53
```

- `oops1_type.ts`: `Type 'string' is not assignable to type 'number'`
- `oops2_typo.ts`: `Property 'toUppercase' does not exist ... Did you mean 'toUpperCase'?`
- `oops3_missing.ts`: `Property 'age' is missing`
- `oops4_args.ts`: `Argument of type 'string' is not assignable to parameter of type 'number'`
- `oops5_made_up.ts`: `Property 'sum' does not exist on type 'number[]'` (a method an AI might invent)
- `oops6_undefined.ts`: `'top' is possibly 'undefined'`

## Learning with AI: good habits

1. Say you're a beginner and name the TypeScript and Node.js versions in your prompt.
2. Ask for one small piece at a time, and ask for an explanation.
3. Ask "what could go wrong?"
4. Check every piece of code with `npx tsc`, then run it.
5. Paste errors back and ask what they mean.
6. Never paste passwords, keys or private company code into an AI tool.

All the prompts from the video are in [PROMPTS.md](PROMPTS.md).

## Keep learning

- Subscribe to Coder World on YouTube: https://www.youtube.com/@CoderWorld-o8l
- Practise in short, game-style lessons with the Coder World app: [iOS](https://apps.apple.com/app/id6755934255) and [Android](https://play.google.com/store/apps/details?id=com.coderulagam.tech)
