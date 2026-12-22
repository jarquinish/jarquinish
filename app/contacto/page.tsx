import type { Metadata } from "next";
import { ServiceLeadForm } from "@/components/ServiceLeadForm";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { SocialLinks } from "@/components/SocialLinks";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Cuéntame sobre tu conferencia, taller o proyecto de inteligencia artificial.",
  alternates: { canonical: "/contacto" },
};

export default function ContactoPage() {
  return (
    <section className="wrap grid gap-12 py-14 sm:py-20 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
      <div>
        <h1 className="title-xl">Hablemos</h1>
        <p className="mt-6 max-w-md text-lg text-ink/80">
          Cuéntame qué necesitas y te respondo con disponibilidad y siguientes pasos.
        </p>
        <div className="mt-8">
          <WhatsAppCTA source="general" />
        </div>
        <div className="mt-10 space-y-2 border-t border-ink/15 pt-8 text-ink/75">
          <p>También puedes escribirme o llamarme:</p>
          <p>
            <a href={`mailto:${profile.contact.email}`} className="font-semibold text-ink hover:text-gold">
              {profile.contact.email}
            </a>
          </p>
          <p>
            <a
              href={`tel:+52${profile.contact.phone.replace(/\D/g, "")}`}
              className="font-semibold text-ink hover:text-gold"
            >
              {profile.contact.phone}
            </a>
          </p>
          <p>{profile.contact.location}</p>
          <SocialLinks className="flex items-center gap-5 pt-3 text-ink/75" iconClassName="h-6 w-6" />
        </div>
      </div>
      <ServiceLeadForm source="contacto_page" title="" />
    </section>
  );
}
