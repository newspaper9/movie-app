// import Link from "next/link";
// import { Button } from "@/components/ui/button";
// import type { Movie } from "@/lib/movies";
// import Image from "next/image";
// import { Star, Ticket, ArrowRight, CalendarDays } from "lucide-react";

// export function FeaturedMovie({ movie }: { movie: Movie }) {
//   return (
//     <section className="relative h-[70vh] bg-cover bg-center" style={{ backgroundImage: `url(${movie.backdrop})` }}>
//       <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
//       <div className="relative mx-auto flex h-full max-w-6xl flex-col justify-end gap-4 px-4 pb-12">
//         <p className="mb-6 inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-stone-100 uppercase">
//           <span className="h-0.5 w-12 bg-red-700" />
//           Featured screening
//         </p>
//         <h1 className="max-w-2xl text-4xl font-bold md:text-6xl">{movie.title}</h1>
//         <p className="text-sm">
//           ⭐ {movie.rating} | {movie.genres.join(" · ")}
//         </p>
//         <p className="line-clamp-3 max-w-xl text-muted-foreground">{movie.overview}</p>
//         <div className="flex gap-3">
//           <Button render={<Link href={`/movie/${movie.id}`} />}>Get tickets</Button>
//           <Button variant="outline" render={<a href="#now-showing" />}>
//             Browse lineup
//           </Button>
//         </div>
//       </div>
//     </section>
//   );
// }
import Image from "next/image";
import Link from "next/link";
import { Star, Armchair, ArrowRight, CalendarDays } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function FeaturedMovie({ movie: featured }: { movie: any }) {
  return (
    <section className="relative isolate mx-auto max-w-7xl overflow-hidden bg-neutral-900 text-white sm:w-11/12 sm:rounded-3xl">
      {featured.backdrop && <Image src={featured.backdrop} alt="" fill priority sizes="100vw" className="object-cover object-top opacity-90" />}

      {/* hoyr gradient davhar */}
      <div className="absolute inset-0 bg-linear-to-r from-neutral-950 via-neutral-900/70 to-transparent" />
      <div className="absolute inset-0 bg-linear-to-t from-neutral-950/95 via-transparent to-transparent" />

      {/* text hesgiin container */}
      <div className="relative flex min-h-104 max-w-3xl flex-col items-start justify-end gap-4 px-6 py-12 sm:px-12 md:min-h-124 md:py-16 lg:px-16 -mt-10">
        <p className="mb-2 inline-flex items-center gap-3 text-xs font-semibold tracking-widest text-stone-100 uppercase">
          <span className="block h-0.5 w-12 shrink-0 bg-red-800" />
          Featured screening
        </p>

        <h1 className="max-w-2xl text-4xl font-black tracking-tight md:text-6xl">{featured.title}</h1>

        <p className="flex items-center gap-3 text-sm">
          <Star size={18} className="fill-white" aria-hidden="true" />
          <span className="font-semibold">{featured.rating}</span>
          <span className="text-white/30">|</span>
          <span className="text-white/80">{featured.genres?.join(" · ")}</span>
        </p>

        <p className="line-clamp-3 max-w-xl text-white/80">{featured.overview}</p>

        <div className="flex flex-wrap gap-3">
          <Link href={`/movie/${featured.id}`} className={cn(buttonVariants({ size: "lg" }), "bg-red-900 px-6  text-white hover:bg-red-950")}>
            <Armchair size={18} aria-hidden="true" />
            Get tickets
            <ArrowRight size={16} aria-hidden="true" />
          </Link>

          <Link href="#now-showing" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "border-white/20 bg-black/30 px-6 text-white backdrop-blur hover:bg-white/10")}>
            <CalendarDays size={16} aria-hidden="true" />
            Browse lineup
          </Link>
        </div>
      </div>
    </section>
  );
}
