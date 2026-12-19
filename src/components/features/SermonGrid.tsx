"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import type { Sermon, SermonCategory } from "@/lib/content";
import { SermonCard } from "./SermonCard";

const FILTERS: Array<{ label: string; category?: SermonCategory }> = [
  { label: "Toutes" },
  { label: "Cultes", category: "Culte" },
  { label: "Enseignements", category: "Enseignement" },
];

/** Grille de prédications avec filtres par catégorie. */
export function SermonGrid({ sermons }: { sermons: Sermon[] }) {
  const [active, setActive] = useState<SermonCategory | undefined>();
  const visible = active ? sermons.filter((s) => s.category === active) : sermons;

  return (
    <div className="space-y-6">
      <div role="group" aria-label="Filtrer les prédications" className="flex flex-wrap gap-2">
        {FILTERS.map(({ label, category }) => (
          <button
            key={label}
            type="button"
            aria-pressed={active === category}
            onClick={() => setActive(category)}
            className={cn(
              "h-10 rounded-full border px-4 text-sm font-semibold",
              active === category ? "border-brand-700 bg-brand-700 text-white" : "border-line bg-white text-brand-700",
            )}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((sermon) => <SermonCard key={sermon.id} sermon={sermon} />)}
      </div>
    </div>
  );
}
