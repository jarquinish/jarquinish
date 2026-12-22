"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { href: "/charlas", label: "Conferencias" },
  { href: "/consultoria-ia", label: "Consultoría" },
  { href: "/talleres", label: "Talleres" },
  { href: "/diagnostico", label: "Diagnóstico gratis" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-paper/95 backdrop-blur">
      <div className="wrap flex items-center justify-between py-4">
        <Link href="/" className="shrink-0" onClick={() => setOpen(false)}>
          <Image
            src="/miguel/ai-jarquin-logo-mark.png"
            alt="AI Jarquín, inicio"
            width={900}
            height={158}
            priority
            className="h-8 w-auto"
          />
        </Link>

        <nav className="hidden items-center gap-7 text-[0.95rem] font-medium md:flex">
          {NAV_LINKS.map((link) => {
            const active = pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`transition hover:text-ink ${active ? "text-gold" : "text-ink/75"}`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/contacto"
            className="rounded-full bg-gold px-5 py-2.5 font-semibold text-paper transition hover:bg-[#cdb183]"
          >
            Contacto
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          className="-mr-2 flex h-11 w-11 items-center justify-center text-ink md:hidden"
        >
          <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" stroke="currentColor" strokeWidth={1.8}>
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav id="menu-movil" className="border-t border-ink/10 bg-paper px-6 py-2 md:hidden">
          <ul className="flex flex-col divide-y divide-ink/10">
            {[...NAV_LINKS, { href: "/contacto", label: "Contacto" }].map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-4 text-lg font-medium text-ink"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
