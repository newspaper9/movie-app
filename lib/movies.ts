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

const BASE = [
  // ehniih ni featuredscreening
  { id:   1300968 , title: "The Hunger Games: Sunrise on the Reaping", rating: 7.5, genres: ["Action", "Sci-Fi", "Adventure"], overview: "Return to the world of Panem 24 years before Katniss Everdeen volunteers in her sister's place, commencing on the morning of the reaping of the 50th Hunger Games, also known as the Second Quarter Quell." },


  // 10:00am
  {id:1300968, title: "The Hunger Games: Sunrise on the Reaping", rating: 7.5, genres: ["Action", "Sci-Fi", "Adventure"], overview: "Return to the world of Panem 24 years before Katniss Everdeen volunteers in her sister's place, commencing on the morning of the reaping of the 50th Hunger Games, also known as the Second Quarter Quell." },
  {id:1263337, title: "Heart of the Beast", rating: 7.9, genres: ["Adventure", "Thriller"], overview: "After a harrowing plane crash, Special Forces officer James Belmont and his combat dog, Odin, find themselves stranded deep in the Alaskan wilderness. Together, they are forced into a brutal fight for survival against the elements." },
  {id:1400837, title: "Other Mommy", rating: 6.6, genres: ["Horror"], overview: "Young Bela forms a relationship with a sinister entity in her home that looks uncannily like her own mother, drawing her into a terrifying and increasingly dark world." },
  {id:1058424, title: "Hope", rating: 6.9, genres: ["Sci-Fi, Mystery, Action"], overview: "In the remote South Korean village of Hope Harbor, police chief Bum-seok and officer Sung-ae are called to investigate a mysterious creature wreaking havoc on the community. But all is not as it seems, and perceptions can be misleading. What begins as ignorance plants the seed of disaster, escalating through human conflict into a tragedy of cosmic proportions." },
  {id:1765072,title: "You can see everything", rating: 8.4, genres: ["Documentary"], overview: "Thirty-four days before she's sent to prison, notorious Silicon Valley founder Elizabeth Holmes invites a skeptical film crew to document her every move. What begins as an intimate portrait of an enigmatic felon becomes a mind-bending three-year journey into the abyss."},



// 13:00

  {id: 1595124 , title: "Steps", rating: 7.1, genres: ["Animation", "Family", "Comedy", "Adventure", "Fantasy"],overview:"" },
  {id:1458300, title: "The Mosquito Bowl", rating: 7.5, genres: ["War · Drama"],overview:"In the aftermath of Pearl Harbor, four college football stars enlist in the US Marines, discovering the strength of brotherhood and the cost of war." },
  { id:1406492,title: "YLa venganza del Charro Negro", rating: 8.4, genres: ["Animation · Fantasy · Family · Horror"] ,overview:"After several years, the fearsome Charro Negro returns with a new purpose: to take revenge on Leo San Juan and collect a debt that has remained outstanding. To achieve this, he will free some of the supernatural creatures and legends that Leo has faced throughout his adventures, forcing him to reacquaint himself with his former enemies. But this time, the Black Charro has a much more personal goal: his brother, Nando."},
  { id:1538497,title: "Hexed", rating:6.5, genres: ["Animation · Adventure · Fantasy · Family · Comedy"],overview:"An impulsive and unconventional teenage girl named Billie discovers secret magical abilities which, once unleashed, hurtle her into a spectacle-filled journey out of suburbia and into a vast witch realm called Hexe. Forced to team up with her cautious mother, Alice, they uncover family mysteries that could change the world of witches forever." },
  {id:1496696, title: "Breeder", rating: 7.1, genres: ["Horror, Thriller"],overview:"An eccentric poodle breeder lures a broke college student to her remote ranch with a promise of research funding. But, as he soon learns, there’s a catch." },


  // 16:00
  { id:1280115,title: "La venganza del Charro Negro", rating: 7.0, genres: ["Animation", "Fantasy", "Family", "Horror"] , overview: ""},
  { id:1551025,title: "Hexed", rating: 6.5, genres: ["Animation", "Adventure", "Fantasy", "Family", "Comedy"],overview:"" },
  {id:1480665, title: "Breeder", rating: 7.1, genres: ["Horror", "Thriller"],overview:"" },
  {id:1244523,title: "Way of the Warrior Kid", rating: 8.0, genres: ["Drama"] ,overview:""},
  {id:1400940, title: "Guarding Stars", rating: 6.8, genres: ["Romance", "Comedy"] ,overview:""},

  // 19:00
  { title: "The Hunchback, Soul of Paris", rating: 6.4, genres: ["Drama"] ,overview:""},
  {title: "Beware Boiúna", rating: 5.9, genres: ["Adventure", "Horror", "Thriller"] ,overview:""},
  {title: "Clayface", rating: 7.4, genres: ["Horror", "Thriller", "Sci-Fi"],overview:"" },
  {title: "Wicker", rating: 7.6, genres: ["Romance", "Fantasy", "Comedy"] ,overview:""},
  {title: "Ghost Soldier", rating: 8.6, genres: ["Action", "Thriller"] ,overview:""},
]
const MOVIES: Movie[] = Array.from({ length: 20 }, (_, i) => {
  const b = BASE[i % BASE.length];
  return {
    id: 1000 + i,
    title: i < BASE.length ? b.title : `${b.title} ${Math.floor(i / BASE.length) + 1}`,
    rating: b.rating,
    genres: b.genres,
    overview: b.overview,
    poster: null,
    backdrop: null,
    hall: HALLS[i % 5],
    time: TIMES[Math.floor(i / 5)],
  };
});

export async function getMovies(): Promise<Movie[]> {
  return MOVIES;
}

export async function getMovie(id: number): Promise<Movie | null> {
  return MOVIES.find((m) => m.id === id) ?? null;
}