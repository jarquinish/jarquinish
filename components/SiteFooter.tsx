import Link from "next/link";
import { SocialLinks } from "./SocialLinks";

const LINKS = [
  { href: "/charlas", label: "Conferencias" },
  { href: "/consultoria-ia", label: "Consultoría" },
  { href: "/talleres", label: "Talleres" },
  { href: "/diagnostico", label: "Diagnóstico gratis" },
  { href: "/contacto", label: "Contacto" },
  { href: "/aviso-de-privacidad", label: "Aviso de privacidad" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-ink/10 py-12 pb-28 text-sm text-ink/70 md:pb-12">
      <div className="wrap flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <p>© {new Date().getFullYear()} Miguel Jarquín</p>
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          {LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-ink">
              {link.label}
            </Link>
          ))}
        </div>
        <SocialLinks className="flex items-center gap-5 text-ink/70" />
      </div>
    </footer>
  );
}
