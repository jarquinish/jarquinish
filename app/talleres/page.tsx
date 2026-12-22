import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { talleres } from "@/data/talleres";
import { ServiceLeadForm } from "@/components/ServiceLeadForm";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";

export const metadata: Metadata = {
  title: "Talleres de inteligencia artificial para equipos",
  description:
    "Talleres prácticos de inteligencia artificial, marketing y automatización para equipos comerciales, marketing, inmobiliarios y asesores financieros.",
  alternates: { canonical: "/talleres" },
};

export default function TalleresPage() {
  return (
    <>
      <section className="wrap grid gap-12 py-14 sm:py-20 lg:grid-cols-[1.08fr_1fr] lg:items-center">
        <div>
          <h1 className="title-xl">Menos teoría. Más hacer.</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/80 sm:text-xl">
            Talleres prácticos para que tu equipo salga usando la IA en su propio trabajo, no solo
            sabiendo de ella.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#cotizar" className="btn-primary">
              Cotizar un taller
            </a>
            <a href="#lista" className="btn-secondary">
              Ver los talleres
            </a>
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
          <Image
            src="/charlas/charla-04-evento-inmobiliario.jpg"
            alt="Asesores inmobiliarios en una sesión de Miguel Jarquín"
            fill
            priority
            sizes="(min-width: 1024px) 560px, 100vw"
            className="object-cover"
          />
        </div>
      </section>

      <section id="lista" className="border-t border-ink/10 py-20 sm:py-24">
        <div className="wrap">
          <h2 className="title-lg">Elige por equipo o por reto</h2>
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {talleres.map((taller) => (
              <Link
                key={taller.slug}
                href={`/talleres/${taller.slug}`}
                className="group flex h-full flex-col rounded-xl bg-surface p-7 transition hover:bg-[#243038]"
              >
                <h3 className="title-md transition group-hover:text-gold">{taller.nombre}</h3>
                <p className="mt-3 flex-1 text-ink/80">{taller.objetivo}</p>
                <p className="mt-6 text-sm text-ink/65">
                  {taller.duracion}. {taller.modalidad}.
                  <br />
                  {taller.audiencia}.
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap pb-20 sm:pb-24">
        <Image
          src="/miguel/ia-jarquin-mexico.jpg"
          alt="Mapa de México con las 25 ciudades donde Miguel Jarquín ha impartido talleres y conferencias"
          width={1536}
          height={1024}
          sizes="(min-width: 1152px) 1104px, 100vw"
          className="h-auto w-full rounded-xl"
        />
      </section>

      <section id="cotizar" className="bg-carbon py-20 sm:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
          <div>
            <h2 className="title-lg">Cotiza un taller</h2>
            <p className="mt-5 max-w-md text-lg text-ink/75">
              El contenido y la duración se ajustan a tu equipo y a lo que necesitas lograr.
            </p>
            <div className="mt-8">
              <WhatsAppCTA source="taller" />
            </div>
          </div>
          <ServiceLeadForm
            source="talleres_page"
            defaultLeadType="taller"
            lockLeadType
            title=""
            submitLabel="Pedir cotización"
          />
        </div>
      </section>
    </>
  );
}
