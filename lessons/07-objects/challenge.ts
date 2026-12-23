// Challenge 7: a Movie type and the best-rated movie
interface Movie {
  title: string;
  year: number;
  rating: number;
}

const movies: Movie[] = [
  { title: "Inside Out", year: 2015, rating: 8.1 },
  { title: "Coco", year: 2017, rating: 8.4 },
  { title: "Soul", year: 2020, rating: 8.0 },
];

let best = movies[0];
for (const m of movies) {
  if (m.rating > best.rating) best = m;
}
console.log(`Best rated: ${best.title} (${best.year}), ${best.rating}`);
