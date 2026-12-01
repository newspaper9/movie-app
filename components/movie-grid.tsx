"use client";

import { useState } from "react";
import { Search, X } from "lucide-react";
import { HallFilter } from "./page-components/hall-filter";
import { MovieCard } from "./page-components/movie-card";
import type { Movie } from "@/lib/movies";

export function MovieGrid({ movies }: { movies: Movie[] }) {
  const [hall, setHall] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = movies.filter((m) => {
    const matchesHall = hall === "All" || m.hall === hall;
    const matchesSearch = m.title.toLowerCase().includes(search.toLowerCase().trim());
    return matchesHall && matchesSearch;
  });

  return (
    <section id="now-showing" className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-6 flex flex-col gap-4 border-b border-neutral-800/80 pb-6">
        {/* Мөр 1: Зүүн талд Now showing, баруун талд Search input */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-baseline gap-3">
            <h2 className="text-3xl font-semibold tracking-tight text-white">
              Now showing
            </h2>
            <span className="text-sm text-neutral-400">
              {filtered.length} movies
            </span>
          </div>

          {/* Хайлтын талбар */}
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Find your next movie..."
              className="h-10 w-full rounded-full border border-neutral-800 bg-neutral-900/80 pl-10 pr-9 text-sm text-white placeholder-neutral-400 outline-none transition focus:border-neutral-600 focus:bg-neutral-900"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Мөр 2: Зүүн талд Hall шүүлтүүр */}
        <div className="flex w-full items-center justify-start">
          <HallFilter value={hall} onChange={setHall} />
        </div>
      </div>

      {/* Хайлт/шүүлтүүрт тохирох кино олдохгүй бол */}
      {filtered.length === 0 ? (
        <div className="py-16 text-center text-sm text-neutral-400">
          No movies found matching your filter.
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 md:grid-cols-5">
          {filtered.map((m) => (
            <MovieCard key={m.id} movie={m} />
          ))}
        </div>
      )}
    </section>
  );
};