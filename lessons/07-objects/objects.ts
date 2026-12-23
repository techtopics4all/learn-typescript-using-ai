// Objects, type aliases and interfaces
type Student = {
  name: string;
  age: number;
  email?: string; // optional
};

interface Book {
  readonly id: number;
  title: string;
  author: string;
  pages: number;
}

const asha: Student = { name: "Asha", age: 17 };
asha.age = 18;
console.log(asha, asha.email);

const books: Book[] = [
  { id: 1, title: "The Hobbit", author: "Tolkien", pages: 310 },
  { id: 2, title: "Matilda", author: "Dahl", pages: 240 },
  { id: 3, title: "Dune", author: "Herbert", pages: 412 },
];

function summary(book: Book): string {
  return `${book.title} by ${book.author} (${book.pages} pages)`;
}

for (const book of books) {
  console.log(summary(book));
}

const longBooks = books.filter((b) => b.pages > 300).map((b) => b.title);
console.log("Long books:", longBooks);
