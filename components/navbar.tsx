import Link from "next/link";
import { Clapperboard, Scan } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { ThemeToggle } from "./theme-toggle";
import { cn } from "@/lib/utils";

export function Navbar() {
  return (
  //   <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-xl">
  // <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
  //   <Link href="/" className="flex items-center gap-2 text-2xl font-black tracking-tight">
  //     <span className="rounded-lg bg-primary p-2 text-primary-foreground">
  //       <Clapperboard size={22} aria-hidden="true" />
  //     </span>
  //     <span>
  //       Box <span className="text-primary dark:text-stone-200">Office</span>
  //     </span>
  //   </Link>

    //     <div className="flex items-center gap-2  size-[14px]">
    //       <Link href="/#now-showing" className="px-2 whitespace-nowrap text-stone-200  transition-colors font-sans hover:text-foreground">
    //         Now showing
    //       </Link>
    //       <Link href="/scan" aria-label="Scan ticket" className={buttonVariants({ variant: "ghost", size: "icon" })}>
    //         <Scan />
    //       </Link>
    //       <ThemeToggle />
    //     </div>
    //   </nav>
    // </header>

  // <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-xl">
  // <nav className="flex h-16 w-full items-center justify-between px-8">
  //   <Link href="/" className="flex items-center gap-2 text-2xl font-black tracking-tight">
  //     <span className="rounded-lg bg-primary p-2 text-primary-foreground">
  //       <Clapperboard size={22} aria-hidden="true" />
  //     </span>
  //     <span>
  //       Box <span className="text-primary dark:text-stone-200">Office</span>
  //     </span>
  //   </Link>

  //   <div className="flex items-center gap-2  size-[14px]">
  //         <Link href="/#now-showing" className="px-2 whitespace-nowrap text-stone-200  transition-colors font-sans hover:text-foreground">
  //           Now showing
  //         </Link>
  //         <Link href="/scan" aria-label="Scan ticket" className={buttonVariants({ variant: "ghost", size: "icon" })}>
  //           <Scan />
  //         </Link>
  //         <ThemeToggle />
  //       </div>
  //     </nav>
  //   </header>
  // );

 <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-xl">
      <nav className="flex h-16 w-full items-center justify-between px-8">
        <Link href="/" className="flex items-center gap-2 text-2xl font-black tracking-tight">
          <span className="rounded-lg bg-primary p-2 text-primary-foreground">
            <Clapperboard size={22} aria-hidden="true" />
          </span>
          <span>
            Box <span className="text-primary dark:text-stone-200">Office</span>
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <a
            href="/#now-showing"
            className="px-2 font-sans whitespace-nowrap text-stone-200 transition-colors hover:text-foreground"
          >
            Now showing
          </a>
          <Link
            href="/scan"
            aria-label="Scan ticket"
            className={cn(buttonVariants({ variant: "ghost", size: "icon" }))}
          >
            <Scan />
          </Link>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  )
};


