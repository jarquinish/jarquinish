import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { consultingAreas, consultingMethodology, consultingSymptoms } from "@/data/services";
import { ServiceLeadForm } from "@/components/ServiceLeadForm";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { PageViewTracker } from "@/components/PageViewTracker";

export const metadata: Metadata = {
  title: "Consultoría de inteligencia artificial para empresas",
  description:
    "Consultoría para identificar, diseñar e implementar inteligencia artificial en ventas, marketing, atención a clientes y operación.",
  alternates: { canonical: "/consultoria-ia" },
};

export default function ConsultoriaIAPage() {
  return (
    <>
      <PageViewTracker event="consulting_page_view" />

      <section className="wrap grid gap-12 py-14 sm:py-20 lg:grid-cols-[1.35fr_1fr] lg:items-center">
        <div>
          <h1 className="title-xl">IA que resuelve problemas reales</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/80 sm:text-xl">
            Te ayudo a encontrar dónde la IA puede reducir trabajo manual, vender mejor y atender más
            rápido. Y a ponerla a funcionar con tu equipo.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#contacto" className="btn-primary">
              Cuéntame tu caso
            </a>
            <Link href="/diagnostico" className="btn-secondary">
              Hacer el diagnóstico gratis
            </Link>
          </div>
        </div>
        <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-xl">
          <Image
            src="/miguel/miguel-jarquin-trabajando.jpg"
            alt="Miguel Jarquín toma notas en una tableta"
            fill
            priority
            sizes="(min-width: 1024px) 440px, 100vw"
            className="object-cover object-[50%_18%]"
          />
        </div>
      </section>

      <section className="bg-ink py-20 text-paper sm:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
          <div>
            <h2 className="title-lg">¿Escuchas esto en tu empresa?</h2>
            <p className="mt-5 max-w-md text-lg text-paper/75">
              Detrás de cada frase hay un proceso que consume tiempo. Por ahí empezamos.
            </p>
          </div>
          <ul className="divide-y divide-paper/20 border-y border-paper/20">
            {consultingSymptoms.map((frase) => (
              <li key={frase} className="title-md py-5">
                “{frase}”
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="wrap">
          <h2 className="title-lg max-w-2xl">Dónde puede ayudarte la IA</h2>
          <dl className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {consultingAreas.map((area) => (
              <div key={area.nombre} className="border-t border-ink/25 pt-5">
                <dt className="title-md text-2xl">{area.nombre}</dt>
                <dd className="mt-3 max-w-md text-lg text-ink/75">{area.ejemplos}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-carbon py-20 sm:py-28">
        <div className="wrap">
          <div className="grid gap-6 lg:grid-cols-[1.08fr_1fr] lg:items-end">
            <h2 className="title-lg">Del problema al resultado, en seis pasos</h2>
            <p className="max-w-lg text-lg text-ink/75">
              No implemento IA por implementar IA. Cada solución se valida con tu proceso y tus datos
              antes de recomendarla.
            </p>
          </div>
          <ol className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {consultingMethodology.map((step, i) => (
              <li key={step.title} className="grid grid-cols-[2.5rem_1fr]">
                <span className="title-md tabular-nums text-gold">{i + 1}</span>
                <div>
                  <h3 className="title-md">{step.title}</h3>
                  <p className="mt-2 text-ink/75">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="contacto" className="py-20 sm:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
          <div>
            <h2 className="title-lg">Cuéntame qué quieres resolver</h2>
            <p className="mt-5 max-w-md text-lg text-ink/75">
              No tienes que saber de IA ni llegar con la solución. Descríbeme el proceso que más
              tiempo le quita a tu equipo.
            </p>
            <div className="mt-8">
              <WhatsAppCTA source="ia" />
            </div>
          </div>
          <ServiceLeadForm
            source="consultoria_page"
            defaultLeadType="consultoria"
            lockLeadType
            title=""
            submitLabel="Enviar mi caso"
          />
        </div>
      </section>
    </>
  );
}
