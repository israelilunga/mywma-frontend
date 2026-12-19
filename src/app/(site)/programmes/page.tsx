import { CalendarDays } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ListRow } from "@/components/ui/ListRow";
import { PageIntro } from "@/components/ui/PageIntro";
import { PROGRAMS } from "@/lib/content";

export const metadata = { title: "Programmes" };

export default function Page() {
  return (
    <Container>
      <PageIntro eyebrow="PROGRAMMES" title="Programmes" description="Retrouvez les rendez-vous de la communauté." />
      <div className="grid gap-3 md:grid-cols-2">
        {PROGRAMS.map((item) => (
          <ListRow key={item.id} icon={CalendarDays} title={item.title} meta={item.meta} href="/programmes" trailing="arrow" />
        ))}
      </div>
    </Container>
  );
}
