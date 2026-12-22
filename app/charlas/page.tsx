import type { Metadata } from "next";
import Image from "next/image";
import { charlasFaq, charlasFormatos, conferencias, otrosTemas } from "@/data/services";
import { ServiceLeadForm } from "@/components/ServiceLeadForm";
import { TopicLink } from "@/components/TopicLink";
import { WhatsAppCTA } from "@/components/WhatsAppCTA";
import { PageViewTracker } from "@/components/PageViewTracker";
import { Reveal } from "@/components/motion/Reveal";

const galleryPhotos = [
  {
    src: "/charlas/charla-03-presentando-ia.jpg",
    alt: "Miguel Jarquín en el escenario explicando qué es la inteligencia artificial",
    className: "row-span-2",
    position: "object-[55%_40%]",
  },
  {
    src: "/charlas/charla-01-auditorio.jpg",
    alt: "Público durante una conferencia de Miguel Jarquín",
    className: "",
    position: "object-[50%_60%]",
  },
  {
    src: "/charlas/charla-04-evento-inmobiliario.jpg",
    alt: "Conferencia de Miguel Jarquín en un evento del sector inmobiliario",
    className: "",
    position: "object-center",
  },
  {
    src: "/charlas/charla-07-auditorio-masivo.jpg",
    alt: "Miguel Jarquín, a la derecha, en el escenario de un auditorio lleno",
    className: "col-span-2",
    position: "object-[60%_50%]",
  },
];

export const metadata: Metadata = {
  title: "Conferencias de inteligencia artificial, ventas y marketing",
  description:
    "Conferencias de Miguel Jarquín sobre inteligencia artificial, ventas, marketing y marca personal para empresas, asociaciones, universidades y eventos.",
  alternates: { canonical: "/charlas" },
};

export default function CharlasPage() {
  return (
    <>
      <PageViewTracker event="speaker_page_view" />

      <section className="wrap grid gap-12 py-14 sm:py-20 lg:grid-cols-[1.08fr_1fr] lg:items-center">
        <div>
          <h1 className="title-xl">Para entender lo que viene y saber qué hacer con ello</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/80 sm:text-xl">
            Conferencias sobre inteligencia artificial, ventas y marketing, en lenguaje claro y con
            ejemplos que tu audiencia reconoce.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#contratar" className="btn-primary">
              Consultar mi fecha
            </a>
            <a href="#temas" className="btn-secondary">
              Ver los temas
            </a>
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
          <Image
            src="/charlas/charla-05-presentando.jpg"
            alt="Miguel Jarquín durante una conferencia, micrófono en mano, frente al público"
            fill
            priority
            sizes="(min-width: 1024px) 560px, 100vw"
            className="object-cover"
          />
        </div>
      </section>

      <section id="temas" className="border-t border-ink/10 py-20 sm:py-24">
        <div className="wrap">
          <h2 className="title-lg">Elige el tema de tu evento</h2>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {conferencias.map((c) => (
              <article key={c.tema} className="flex flex-col rounded-xl bg-surface p-7 sm:p-9">
                <h3 className="title-md text-2xl sm:text-3xl">{c.tema}</h3>
                <p className="mt-4 flex-1 text-lg text-ink/80">{c.promesa}</p>
                <p className="mt-6 text-ink/65">Para: {c.para.charAt(0).toLowerCase() + c.para.slice(1)}</p>
                <TopicLink
                  tema={c.tema}
                  className="mt-6 inline-block self-start border-b border-gold pb-1 font-semibold text-gold transition hover:text-ink"
                >
                  Solicitar esta conferencia
                </TopicLink>
              </article>
            ))}
          </div>

          <h3 className="title-md mt-14">También puedo hablar de</h3>
          <ul className="mt-5 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {otrosTemas.map((tema) => (
              <li key={tema} className="border-b border-ink/15">
                <TopicLink tema={tema} className="block py-4 text-ink/80 transition hover:text-gold">
                  {tema}
                </TopicLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pb-20 sm:pb-24">
        <div className="wrap">
          <h2 className="title-lg max-w-2xl">De un salón con tu equipo a un auditorio lleno</h2>
          <p className="mt-5 max-w-2xl text-lg text-ink/75">
            He compartido estos temas en empresas, asociaciones y foros de industria, en 25
            ciudades de México.
          </p>
          <Reveal className="mt-10 grid auto-rows-[11rem] grid-cols-2 gap-3 sm:auto-rows-[15rem] sm:gap-4 lg:grid-cols-3 lg:[&>*:last-child]:col-span-2">
            {galleryPhotos.map((photo) => (
              <div key={photo.src} className={`relative overflow-hidden rounded-xl ${photo.className}`}>
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className={`object-cover ${photo.position}`}
                />
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="bg-carbon py-20 sm:py-24">
        <div className="wrap grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="title-lg">Formatos</h2>
            <dl className="mt-8 divide-y divide-ink/15 border-y border-ink/15">
              {charlasFormatos.map((f) => (
                <div key={f.nombre} className="py-5">
                  <dt className="title-md">{f.nombre}</dt>
                  <dd className="mt-1.5 text-ink/75">{f.detalle}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-ink/75">Todos pueden ser presenciales o virtuales.</p>

            <h2 className="title-md mt-12">Para quién</h2>
            <p className="mt-3 text-ink/75">
              Equipos comerciales y de marketing, corporativos, asociaciones, universidades y
              organizadores de congresos.
            </p>
          </div>

          <div>
            <h2 className="title-lg">Preguntas frecuentes</h2>
            <div className="mt-8 divide-y divide-ink/15 border-y border-ink/15">
              {charlasFaq.map((item) => (
                <details key={item.question} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                    {item.question}
                    <span aria-hidden className="text-2xl leading-6 text-gold transition group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 pr-10 text-ink/75">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contratar" className="py-20 sm:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
          <div>
            <h2 className="title-lg">Cuéntame de tu evento</h2>
            <p className="mt-5 max-w-md text-lg text-ink/75">
              Con la fecha, la ciudad y el tema puedo responderte con disponibilidad y una propuesta.
              Si aún no tienes todo definido, escríbeme igual.
            </p>
            <div className="mt-8">
              <WhatsAppCTA source="charla" />
            </div>
          </div>
          <ServiceLeadForm
            source="charlas_page"
            defaultLeadType="charla"
            lockLeadType
            title=""
            submitLabel="Consultar disponibilidad"
          />
        </div>
      </section>
    </>
  );
}
