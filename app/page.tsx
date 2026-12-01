// import { Suspense } from "react";
// import { getMovies } from "@/lib/movies";
// import { FeaturedMovie } from "@/components/page-components/featured-movie";

// async function MoviesContent() {
//   const movies = await getMovies();

//   return (
//     <>
      
//       <FeaturedMovie movie={movies[0]} />

      
//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-8 px-4">
//         {movies.map((movie) => (
//           <div
//             key={movie.id}
//             className="border rounded-xl p-4 shadow-sm hover:shadow-md transition flex flex-col justify-between"
//           >
//             <div>
//               <div className="flex justify-between items-start gap-2 mb-2">
//                 <h3 className="font-semibold text-lg">{movie.title}</h3>
//                 <span className="text-xs font-bold bg-yellow-400 text-black px-2 py-1 rounded">
//                   ★ {movie.rating}
//                 </span>
//               </div>

//               <div className="flex flex-wrap gap-1 mb-3">
//                 {movie.genres.map((genre) => (
//                   <span
//                     key={genre}
//                     className="text-xs bg-secondary text-secondary-foreground px-2 py-0.5 rounded-full"
//                   >
//                     {genre}
//                   </span>
//                 ))}
//               </div>

//               <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
//                 {movie.overview}
//               </p>
//             </div>

//             <div className="flex justify-between text-xs text-muted-foreground border-t pt-2">
//               <span>Танхим: {movie.hall}</span>
//               <span>Цаг: {movie.time}</span>
//             </div>
//           </div>
//         ))}
//       </div>
//     </>
//   );
// }

// export default function Home() {
//   return (
//     <main id="main-content" className="pt-3 sm:pt-6">
//       <Suspense
//         fallback={
//           <div className="p-10 text-center text-muted-foreground">
//             Loading movies...
//           </div>
//         }
//       >
//         <MoviesContent />
//       </Suspense>
//     </main>
//   );

import { Suspense } from "react";
import { getMovies } from "@/lib/movies";
import { FeaturedMovie } from "@/components/page-components/featured-movie";
import { MovieGrid } from "@/components/movie-grid";

async function MoviesContent() {
  const movies = await getMovies();

  return (
    <>
      <FeaturedMovie movie={movies[0]} />
      <MovieGrid movies={movies} />
    </>
  );
}

export default function Home() {
  return (
    <main id="main-content" className="pt-3 sm:pt-6">
      <Suspense
        fallback={
          <div className="p-10 text-center text-muted-foreground">
            Loading movies...
          </div>
        }
      >
        <MoviesContent />
      </Suspense>
    </main>
  );
};  