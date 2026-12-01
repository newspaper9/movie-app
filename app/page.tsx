// import { ThemeProvider } from 'next-themes'
// function MyApp({ Component, pageProps }) {
//   return <Component {...pageProps} />
// }

// export default MyApp

// function MyApp({ Component, pageProps }) {
//   return (
//     <ThemeProvider>
//       <Component {...pageProps} />
//     </ThemeProvider>
//   )
// }

// export default MyApp
// import { Suspense } from "react";
// import { getMovies } from "@/lib/movies";
// import { FeaturedMovie } from "@/components/page-components/featured-movie";
// import { MovieGrid } from "@/components/movie-grid";

// async function MoviesContent() {
//   const movies = await getMovies();

//   return (
//     <>
//       <FeaturedMovie movie={movies[0]} />
//       <MovieGrid movies={movies} />
//     </>
//   );
// }

// export default function Home() {
//   return (
//     // app/page.tsx
//      <main id="main-content" className="pt-3 sm:pt-6">
//       <Suspense fallback={...}>
//          <MoviesContent />
//        </Suspense>
//      </main> 
//   );
// }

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