import { FileText } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ListRow } from "@/components/ui/ListRow";
import { PageIntro } from "@/components/ui/PageIntro";
import { DOCUMENTS } from "@/lib/content";

export const metadata = { title: "Documents" };

export default function Page() {
  return (
    <Container>
      <PageIntro eyebrow="DOCUMENTS" title="Documents" description="Consultez les ressources mises à disposition par l’église." />
      <div className="grid gap-3 md:grid-cols-2">
        {DOCUMENTS.map((item) => (
          <ListRow key={item.id} icon={FileText} title={item.title} meta={item.meta} href="/documents" trailing="download" />
        ))}
      </div>
    </Container>
  );
}
