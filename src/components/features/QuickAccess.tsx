import { CalendarDays, FileText, MapPin, Play } from "lucide-react";
import Link from "next/link";
import { Eyebrow } from "../ui/Eyebrow";

const ITEMS = [
  { icon: Play, title: "Live", text: "Les cultes en direct", href: "/live" },
  { icon: CalendarDays, title: "Programmes", text: "Les prochains rendez-vous", href: "/programmes" },
  { icon: FileText, title: "Documents", text: "Les ressources à consulter", href: "/documents" },
  { icon: MapPin, title: "Nous trouver", text: "Préparer votre visite", href: "/nous-trouver" },
];

export function QuickAccess() {
  return (
    <section className="space-y-4">
      <Eyebrow>Accès rapides</Eyebrow>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {ITEMS.map(({ icon: Icon, title, text, href }) => (
          <li key={href}>
            <Link href={href} className="flex items-center gap-3 rounded-lg border border-line bg-white p-4 hover:shadow-sm">
              <span className="flex size-10 items-center justify-center rounded-md bg-brand-50 text-brand-700">
                <Icon className="size-4" aria-hidden />
              </span>
              <span>
                <span className="block text-sm font-semibold">{title}</span>
                <span className="block text-xs text-muted">{text}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
