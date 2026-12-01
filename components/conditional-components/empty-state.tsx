import { Clapperboard } from "lucide-react";

export function EmptyState({ title }: { title?: string }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-linear-to-br from-zinc-800 via-zinc-900 to-neutral-950 p-4 text-center">
      <Clapperboard className="size-10 text-zinc-500" aria-hidden="true" />
      <p className="text-sm font-semibold text-zinc-400">No poster yet</p>
      {title && (
        <p className="line-clamp-2 text-xs text-zinc-500">{title}</p>
      )}
    </div>
  );
}