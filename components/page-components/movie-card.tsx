//         import Link from "next/link";
// import { Badge } from "@/components/ui/badge";
// import type { Movie } from "@/lib/movies";

// export function MovieCard({ movie }: { movie: Movie }) {
//   return (
//     <Link href={`/movie/${movie.id}`} className="group block">
//       <div className="relative overflow-hidden rounded-lg">
//         <img
//           src={movie.poster}
//           alt={`${movie.title} poster`}
//           className="aspect-[2/3] w-full object-cover transition group-hover:scale-105"
//         />
//         <Badge className="absolute left-2 top-2">HALL {movie.hall}</Badge>
//         <Badge variant="secondary" className="absolute right-2 top-2">
//           {movie.rating}
//         </Badge>
//       </div>
//       <h3 className="mt-2 line-clamp-1 font-semibold">{movie.title}</h3>
//       <p className="line-clamp-1 text-xs text-muted-foreground">
//         {movie.genres.join(" · ")}
//       </p>
//       <p className="text-xs text-muted-foreground">Daily · {movie.time}</p>
//     </Link>
//   );
// }

import Link from "next/link";
import { Clock, Star } from "lucide-react";
import { EmptyState } from "@/components/conditional-components/empty-state";
import type { Movie } from "@/lib/movies";

export function MovieCard({ movie }: { movie: Movie }) {
  return (
    <Link
      href={`/movie/${movie.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition hover:border-white/30"
    >
      <div className="relative aspect-2/3 w-full overflow-hidden bg-zinc-800">
        {movie.poster ? (
          <img
            src={movie.poster}
            alt={`${movie.title} poster`}
            className="h-full w-full object-cover transition group-hover:scale-105"
          />
        ) : (
          <EmptyState />
        )}

        <span className="absolute top-3 left-3 rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-bold tracking-widest uppercase backdrop-blur">
          Hall {movie.hall}
        </span>

        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-black/60 px-2 py-1 text-xs backdrop-blur">
          <Star size={12} className="fill-white" aria-hidden="true" />
          {movie.rating}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-1 p-4">
        <h3 className="line-clamp-2 text-base leading-snug font-semibold">
          {movie.title}
        </h3>
        <p className="line-clamp-1 text-sm text-muted-foreground">
          {movie.genres.join(" · ")}
        </p>
        <div className="mt-auto flex items-center gap-2 border-t border-dashed border-border pt-3 text-sm text-muted-foreground">
          <Clock size={14} aria-hidden="true" />
          Daily · {movie.time}
        </div>
      </div>
    </Link>
  );
}