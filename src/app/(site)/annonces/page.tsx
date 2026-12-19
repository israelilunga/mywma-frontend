import { Bell } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ListRow } from "@/components/ui/ListRow";
import { PageIntro } from "@/components/ui/PageIntro";
import { ANNOUNCEMENTS } from "@/lib/content";

export const metadata = { title: "Annonces" };

export default function Page() {
  return (
    <Container>
      <PageIntro eyebrow="ANNONCES" title="Annonces" description="Les nouvelles de votre communauté, au même endroit." />
      <div className="grid gap-3 md:grid-cols-2">
        {ANNOUNCEMENTS.map((item) => (
          <ListRow key={item.id} icon={Bell} title={item.title} meta={item.meta} href="/annonces" trailing="arrow" />
        ))}
      </div>
    </Container>
  );
}
