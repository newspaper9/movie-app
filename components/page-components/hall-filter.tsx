"use client";

import { Button } from "@/components/ui/button";

const HALLS = ["All", "A", "B", "C", "D", "E"];

type Props = {
  value: string;
  onChange: (hall: string) => void;
};

export function HallFilter({ value, onChange }: Props) {
  return (
    <div className="flex  flex-wrap gap-2">
      {HALLS.map((h) => (
        <Button
          key={h}
          size="sm"
          variant={value === h ? "default" : "outline"}
          onClick={() => onChange(h)}
        >
          {h === "All" ? "All halls" : `Hall ${h}`}
        </Button>
      ))}
    </div>
  );
}