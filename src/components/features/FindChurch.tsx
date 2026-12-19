import { MapPin } from "lucide-react";
import { Button } from "../ui/Button";
import { Eyebrow } from "../ui/Eyebrow";

export function FindChurch() {
  return (
    <section className="grid items-center gap-8 lg:grid-cols-2">
      <div className="space-y-4">
        <Eyebrow>Préparer sa visite</Eyebrow>
        <h2 className="font-serif text-3xl md:text-4xl">Trouvez votre église</h2>
        <p className="text-muted">Repérez la chapelle sur la carte et préparez votre itinéraire. L’adresse exacte sera à confirmer.</p>
        <Button href="/nous-trouver">Voir l’itinéraire</Button>
      </div>
      {/* Remplacer par une vraie carte (Leaflet / Google Maps) quand l'adresse est connue. */}
      <div role="img" aria-label="Carte illustrative" className="relative flex aspect-[16/9] items-center justify-center rounded-lg bg-[#ece8df]">
        <MapPin className="size-10 text-brand-700" aria-hidden />
        <span className="absolute bottom-3 left-3 rounded-md bg-white px-2 py-1 text-[11px]">Carte illustrative</span>
      </div>
    </section>
  );
}
