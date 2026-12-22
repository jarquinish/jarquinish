"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/**
 * Barra inferior en móvil. La acción cambia según lo que la persona está
 * viendo y se oculta cuando el formulario ya está en pantalla.
 */
export function MobileCTA() {
  const pathname = usePathname();
  const [formVisible, setFormVisible] = useState(false);
  const [pastHero, setPastHero] = useState(false);

  // La portada ya trae estos botones: la barra aparece al dejarla atrás.
  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const action = pathname.startsWith("/charlas")
    ? { href: "#contratar", label: "Consultar mi fecha" }
    : pathname.startsWith("/consultoria-ia")
      ? { href: "#contacto", label: "Cuéntame tu caso" }
      : pathname.startsWith("/talleres")
        ? { href: "#cotizar", label: "Cotizar un taller" }
        : { href: "/contacto", label: "Hablemos de tu proyecto" };

  const hidden =
    pathname === "/" || pathname.startsWith("/contacto") || pathname.startsWith("/diagnostico");

  useEffect(() => {
    setFormVisible(false);
    const form = document.querySelector("main form");
    if (!form) return;
    const observer = new IntersectionObserver(([entry]) => setFormVisible(entry.isIntersecting));
    observer.observe(form);
    return () => observer.disconnect();
  }, [pathname]);

  if (hidden || formVisible || !pastHero) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-paper/95 p-3 backdrop-blur md:hidden">
      <Link href={action.href} className="btn-primary w-full">
        {action.label}
      </Link>
    </div>
  );
}
