export type Movie = {
  id: number;
  title: string;
  rating: number;
  genres: string[];
  poster: string | null;
  backdrop: string | null;
  overview: string;
  hall: string;
  time: string;
};

const HALLS = ["A", "B", "C", "D", "E"];
const TIMES = ["10:00", "13:00", "16:00", "19:00"];

const BASE = {
  id: 1300968,
  title: "You Can See Everything",
  rating: 7.6,
  genres: ["Sci-Fi", "Action", "Adventure"],
  overview:
    "Return to the world of Panem 24 years before Katniss Everdeen volunteers in her sister's place, commencing on the morning of the reaping of the 50th Hunger Games, also known as the Second Quarter Quell.",
};

const MOVIES: Movie[] = Array.from({ length: 20 }, (_, i) => ({
  ...BASE,
  id: BASE.id + i,                        // id бүр өвөрмөц байх ёстой
  poster: null,
  backdrop: null,
  hall: HALLS[i % 5],
  time: TIMES[Math.floor(i / 5) % 4],
}));

export async function getMovies(): Promise<Movie[]> {
  return MOVIES;
}

export async function getMovie(id: number): Promise<Movie | null> {
  return MOVIES.find((m) => m.id === id) ?? null;
}