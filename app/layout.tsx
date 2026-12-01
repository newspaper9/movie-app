// import "./globals.css";
//     import Image from "next/image";
// import { Star, Ticket, ArrowRight, CalendarDays } from "lucide-react";
// import { ThemeProvider } from "@/components/theme-provider";
// import { Navbar } from "@/components/navbar";
// import { Footer } from "@/components/footer";

// export default function RootLayout({ children }: { children: React.ReactNode }) {
//   return (
//     // <html lang="en" suppressHydrationWarning>
//     //   <body className="min-h-screen bg-background font-sans text-foreground">
//     //     <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
//     //       <Navbar />
//     //       <main>{children}</main>
//     //       <Footer />
//     //     </ThemeProvider>
//     //   </body>
//     // </html>

 
// <main id="main-content">
//   {/* HERO */}
//   <section className="relative isolate mx-auto mt-3 max-w-7xl overflow-hidden bg-neutral-900 text-white sm:mt-6 sm:w-11/12 sm:rounded-3xl">
//     {featured.backdrop && (
//       <Image
//         src={featured.backdrop}
//         alt=""
//         fill
//         priority
//         sizes="100vw"
//         className="object-cover object-top opacity-90"
//       />
//     )}

//     {/* hoyr gradient davhar */}
//     <div className="absolute inset-0 bg-linear-to-r from-neutral-950 via-neutral-900/70 to-transparent" />
//     <div className="absolute inset-0 bg-linear-to-t from-neutral-950/95 via-transparent to-transparent" />

//     {/* text hesgiin container */}
//     <div className="relative flex min-h-104 max-w-3xl flex-col items-start justify-end gap-4 px-6 py-12 sm:px-12 md:min-h-124 md:py-16 lg:px-16">
//       <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-widest">
//         <span className="h-0.5 w-12 bg-red-700" />
//         Featured screening
//       </p>

//       <h1 className="max-w-2xl text-4xl font-black tracking-tight md:text-6xl">
//         {featured.title}
//       </h1>

//       <p className="flex items-center gap-3 text-sm">
//         <Star size={18} className="fill-white" aria-hidden="true" />
//         <span className="font-semibold">{featured.rating}</span>
//         <span className="text-white/30">|</span>
//         <span className="text-white/80">{featured.genres.join(" · ")}</span>
//       </p>

//       <p className="line-clamp-3 max-w-xl text-white/80">{featured.overview}</p>

//       <div className="flex gap-3">
//         <a
//           href="/tickets"
//           className="inline-flex items-center gap-2 rounded-lg bg-red-800 px-6 py-3 font-semibold text-white hover:bg-red-700"
//         >
//           <Ticket size={18} aria-hidden="true" />
//           Get tickets
//           <ArrowRight size={18} aria-hidden="true" />
//         </a>
//         <a
//           href="#now-showing"
//           className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-black/30 px-5 py-3 font-semibold backdrop-blur hover:bg-white/10"
//         >
//           <CalendarDays size={18} aria-hidden="true" />
//           Browse lineup
//         </a>
//       </div>
//     </div>
//   </section>

//   {/* NOW SHOWING */}
//   <section
//     id="now-showing"
//     className="mx-auto max-w-7xl scroll-mt-24 px-5 py-12 sm:px-8"
//   >
//     {/* garchig, search, hall filter, movie card-uud */}
//   </section>
// </main>
//   );
// }

import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-background font-sans text-foreground">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <Navbar />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}