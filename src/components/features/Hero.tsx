import { Button } from "../ui/Button";
import { Eyebrow } from "../ui/Eyebrow";
import { MediaPlaceholder } from "../ui/MediaPlaceholder";

export function Hero() {
  return (
    <section className="grid items-center gap-8 rounded-xl bg-night p-6 text-white md:p-10 lg:grid-cols-2">
      <div className="space-y-6">
        <Eyebrow className="text-white/80">Chapelle des Vainqueurs</Eyebrow>
        <h1 className="font-serif text-5xl leading-[1.1] md:text-6xl">
          Une foi vivante.<br />Une église proche.
        </h1>
        <p className="max-w-md text-white/85">
          Suivez les cultes, retrouvez les prédications et vivez la foi avec votre communauté.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button href="/live" variant="light">Regarder le live</Button>
          <Button href="/nous-trouver" variant="soft">Trouver une église</Button>
        </div>
      </div>
      <MediaPlaceholder className="aspect-[4/3] bg-white/10" />
    </section>
  );
}
