import { CalendarDays, Bell, FileText } from "lucide-react";
import { FindChurch } from "@/components/features/FindChurch";
import { Hero } from "@/components/features/Hero";
import { QuickAccess } from "@/components/features/QuickAccess";
import { SermonCard } from "@/components/features/SermonCard";
import { Container } from "@/components/ui/Container";
import { ListRow } from "@/components/ui/ListRow";
import { Section } from "@/components/ui/Section";
import { ANNOUNCEMENTS, DOCUMENTS, PROGRAMS, SERMONS } from "@/lib/content";

export default function HomePage() {
  return (
    <Container className="space-y-16 py-4 md:space-y-20">
      <Hero />
      <QuickAccess />
      <Section eyebrow="Paroles & enseignements" title="Prédications" action={{ label: "Tout voir", href: "/predications" }}>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERMONS.map((s) => <SermonCard key={s.id} sermon={s} />)}
        </div>
      </Section>
      <div className="grid gap-12 lg:grid-cols-2">
        <Section eyebrow="01 / Agenda" title="Nos programmes">
          <div className="space-y-3">
            {PROGRAMS.map((p) => <ListRow key={p.id} icon={CalendarDays} title={p.title} meta={p.meta} href="/programmes" />)}
          </div>
        </Section>
        <Section eyebrow="02 / Actualités" title="Annonces">
          <div className="space-y-3">
            {ANNOUNCEMENTS.slice(0, 2).map((a) => <ListRow key={a.id} icon={Bell} title={a.title} meta={a.meta} href="/annonces" />)}
          </div>
        </Section>
      </div>
      <Section eyebrow="Ressources de l’église" title="Nos documents">
        <div className="grid gap-3 md:grid-cols-2">
          {DOCUMENTS.map((d) => <ListRow key={d.id} icon={FileText} title={d.title} meta={d.meta} href="/documents" trailing="download" />)}
        </div>
      </Section>
      <FindChurch />
    </Container>
  );
}
