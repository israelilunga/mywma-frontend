import { Eyebrow } from "./Eyebrow";

/** En-tête standard des pages de liste (« MYWMA / PROGRAMMES », titre, sous-titre). */
export function PageIntro({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <header className="space-y-3 py-10 md:py-14">
      <Eyebrow>MYWMA / {eyebrow}</Eyebrow>
      <h1 className="font-serif text-4xl md:text-5xl">{title}</h1>
      <p className="max-w-xl text-muted">{description}</p>
    </header>
  );
}
