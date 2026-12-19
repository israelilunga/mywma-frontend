import { FindChurch } from "@/components/features/FindChurch";
import { Container } from "@/components/ui/Container";
import { PageIntro } from "@/components/ui/PageIntro";

export const metadata = { title: "Nous trouver" };

export default function FindUsPage() {
  return (
    <Container>
      <PageIntro eyebrow="PLANS" title="Plans" description="Préparez votre première ou prochaine visite." />
      <FindChurch />
    </Container>
  );
}
