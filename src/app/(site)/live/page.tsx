import { SermonCard } from "@/components/features/SermonCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { PageIntro } from "@/components/ui/PageIntro";
import { Section } from "@/components/ui/Section";
import { SERMONS } from "@/lib/content";

export const metadata = { title: "Live" };

export default function LivePage() {
  return (
    <Container className="space-y-12">
      <PageIntro eyebrow="LIVE" title="Live" description="Rejoignez les cultes où que vous soyez." />
      <div className="space-y-4 rounded-xl border border-line bg-white p-4">
        <MediaPlaceholder className="aspect-video" />
        <div className="flex flex-wrap items-center justify-between gap-4 px-2 pb-2">
          <div className="space-y-2">
            <Badge tone="live">En direct · Démo</Badge>
            <h2 className="text-xl font-semibold">Culte de célébration</h2>
          </div>
          <Button>Regarder le direct</Button>
        </div>
      </div>
      <Section eyebrow="Replays" title="À revoir">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERMONS.slice(1).map((s) => <SermonCard key={s.id} sermon={s} />)}
        </div>
      </Section>
    </Container>
  );
}
