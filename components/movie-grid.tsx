"use client";

import { useState } from "react";
import { HallFilter } from "./page-components/hall-filter";
import { MovieCard } from "./page-components/movie-card";
import type { Movie } from "@/lib/movies";

export function MovieGrid({ movies }: { movies: Movie[] }) {
  const [hall, setHall] = useState("All");
  const filtered = hall === "All" ? movies : movies.filter((m) => m.hall === hall);

  return (
    <section id="now-showing" className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h2 className="hidden text-sm sm:block text-primary dark:text-stone-200">
          Now showing <span className="text-muted-foreground">{filtered.length} movies</span>
        </h2>
        <HallFilter value={hall} onChange={setHall} />
      </div>
      <div className="grid grid-cols-2 gap-6 md:grid-cols-4 lg:grid-cols-5">
        {filtered.map((m) => (
          <MovieCard key={m.id} movie={m} />
        ))}
      </div>
    </section>
  );
}
