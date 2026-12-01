        import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import type { Movie } from "@/lib/movies";

export function MovieCard({ movie }: { movie: Movie }) {
  return (
    <Link href={`/movie/${movie.id}`} className="group block">
      <div className="relative overflow-hidden rounded-lg">
        <img
          src={movie.poster}
          alt={`${movie.title} poster`}
          className="aspect-[2/3] w-full object-cover transition group-hover:scale-105"
        />
        <Badge className="absolute left-2 top-2">HALL {movie.hall}</Badge>
        <Badge variant="secondary" className="absolute right-2 top-2">
          {movie.rating}
        </Badge>
      </div>
      <h3 className="mt-2 line-clamp-1 font-semibold">{movie.title}</h3>
      <p className="line-clamp-1 text-xs text-muted-foreground">
        {movie.genres.join(" · ")}
      </p>
      <p className="text-xs text-muted-foreground">Daily · {movie.time}</p>
    </Link>
  );
}