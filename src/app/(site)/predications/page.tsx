import { SermonGrid } from "@/components/features/SermonGrid";
import { Container } from "@/components/ui/Container";
import { PageIntro } from "@/components/ui/PageIntro";
import { SERMONS } from "@/lib/content";

export const metadata = { title: "Prédications" };

export default function SermonsPage() {
  return (
    <Container>
      <PageIntro eyebrow="PRÉDICATIONS" title="Prédications" description="Retrouvez les enseignements et les temps forts." />
      <SermonGrid sermons={SERMONS} />
    </Container>
  );
}
