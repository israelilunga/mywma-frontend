import { Play } from "lucide-react";
import Link from "next/link";
import type { Sermon } from "@/lib/content";
import { Eyebrow } from "../ui/Eyebrow";
import { MediaPlaceholder } from "../ui/MediaPlaceholder";

export function SermonCard({ sermon }: { sermon: Sermon }) {
  return (
    <article className="space-y-3 rounded-lg border border-line bg-white p-2 pb-4">
      <MediaPlaceholder className="aspect-video" />
      <div className="space-y-1.5 px-2">
        <Eyebrow>{sermon.category}</Eyebrow>
        <h3 className="text-lg font-semibold leading-snug">{sermon.title}</h3>
        <Link href={`/predications#${sermon.id}`} className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-700 hover:underline">
          <Play className="size-3" aria-hidden /> Regarder
        </Link>
      </div>
    </article>
  );
}
