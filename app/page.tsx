import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FinalCTA } from "@/components/FinalCTA";
import { ServiceCta } from "@/components/ServiceCta";
import { Reveal } from "@/components/motion/Reveal";
import { conferencias, consultingAreas } from "@/data/services";
import {
  brands,
  careerTimeline,
  profile,
  successCases,
  summaryStats,
  teachingInstitutions,
} from "@/data/profile";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      {/* Portada: la foto en el escenario es la prueba, así que manda ella. */}
      <section className="relative overflow-hidden">
        <div className="wrap relative z-10 grid lg:min-h-[41rem] lg:grid-cols-[1.08fr_1fr] lg:items-center">
          <div className="pb-8 pt-14 sm:py-20 lg:pr-10">
            <h1 className="title-xl">
              La IA no es magia.{" "}
              <span className="block text-gold">Es trabajo bien pensado.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/80 sm:text-xl">
              Doy conferencias que tu audiencia puede aplicar al día siguiente y ayudo a empresas a
              llevar la IA a sus ventas, su marketing y su operación.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ServiceCta
                variant="charla"
                href="/charlas#contratar"
                label="Invítame a tu evento"
                placement="hero"
              />
              <ServiceCta
                variant="consultoria"
                href="/consultoria-ia"
                label="Quiero IA en mi empresa"
                placement="hero"
                className="btn-secondary"
              />
            </div>
            <p className="mt-9 text-base text-ink/70">
              <span className="font-semibold text-ink">{profile.name}</span>
              <br />
              {profile.title}
            </p>
          </div>
        </div>
        <div className="relative h-[30rem] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[50%]">
          <Image
            src="/charlas/charla-03-presentando-ia.jpg"
            alt="Miguel Jarquín en el escenario durante una conferencia; en la pantalla se lee: La IA no es magia"
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-[50%_38%]"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-b from-paper via-transparent via-20% to-paper/60 lg:bg-gradient-to-r lg:from-paper lg:via-transparent lg:via-35% lg:to-transparent"
          />
        </div>
      </section>

      {/* Cifras */}
      <section className="border-y border-ink/10">
        <dl className="wrap grid grid-cols-2 gap-x-6 gap-y-8 py-10 lg:grid-cols-4">
          {summaryStats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse">
              <dt className="mt-1 text-base text-ink/70">{stat.label}</dt>
              <dd className="title-lg">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Conferencias */}
      <section className="py-20 sm:py-28">
        <div className="wrap">
          <div className="grid gap-6 lg:grid-cols-[1.08fr_1fr] lg:items-end">
            <h2 className="title-lg max-w-xl">Conferencias que siguen trabajando cuando se apaga el micrófono</h2>
            <p className="max-w-lg text-lg text-ink/75">
              Cada una se adapta a tu industria, al nivel de la audiencia y al objetivo del evento.
            </p>
          </div>

          <ul className="mt-12 border-t border-ink/15">
            {conferencias.map((c) => (
              <li key={c.tema} className="border-b border-ink/15">
                <Link
                  href={`/charlas?tema=${encodeURIComponent(c.tema)}#contratar`}
                  className="group grid gap-2 py-7 transition hover:bg-ink/[0.03] sm:py-8 lg:grid-cols-[1.08fr_1fr] lg:gap-0"
                >
                  <h3 className="title-md transition group-hover:text-gold lg:pr-10">{c.tema}</h3>
                  <div>
                    <p className="max-w-lg text-ink/80">{c.promesa}</p>
                    <p className="mt-2 text-sm text-ink/60">{c.para}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <ServiceCta
              variant="charla"
              href="/charlas"
              label="Ver temas, formatos y fechas"
              placement="home_conferencias"
              className="btn-secondary"
            />
          </div>
        </div>
      </section>

      {/* En escena */}
      <section aria-label="Miguel Jarquín en escena" className="wrap grid gap-3 sm:grid-cols-3 sm:gap-4">
        <Reveal className="relative aspect-[4/3] overflow-hidden rounded-xl sm:col-span-2 sm:aspect-auto sm:min-h-[26rem]">
          <Image
            src="/charlas/charla-07-auditorio-masivo.jpg"
            alt="Miguel Jarquín, a la derecha, con otros participantes en el escenario de un auditorio lleno"
            fill
            sizes="(min-width: 640px) 66vw, 100vw"
            className="object-cover object-[60%_50%]"
          />
        </Reveal>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-1 sm:gap-4">
          <Reveal className="relative aspect-[4/3] overflow-hidden rounded-xl">
            <Image
              src="/charlas/charla-05-presentando.jpg"
              alt="Miguel Jarquín explica el cuadrante de decisión del asesor moderno"
              fill
              sizes="(min-width: 640px) 33vw, 50vw"
              className="object-cover"
            />
          </Reveal>
          <Reveal className="relative aspect-[4/3] overflow-hidden rounded-xl">
            <Image
              src="/charlas/charla-01-auditorio.jpg"
              alt="Público durante una conferencia de Miguel Jarquín"
              fill
              sizes="(min-width: 640px) 33vw, 50vw"
              className="object-cover object-[50%_60%]"
            />
          </Reveal>
        </div>
      </section>

      {/* Consultoría */}
      <section className="py-20 sm:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[1.08fr_1fr]">
          <div className="lg:pr-10">
            <h2 className="title-lg">No necesitas más herramientas. Necesitas saber cuáles implementar.</h2>
            <p className="mt-6 max-w-lg text-lg text-ink/75">
              Empiezo por el problema de negocio, no por la tecnología. Juntos decidimos qué vale la
              pena automatizar, lo implemento y capacito a tu equipo para usarlo.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <ServiceCta
                variant="consultoria"
                href="/consultoria-ia"
                label="Conocer la consultoría"
                placement="home_consultoria"
              />
              <Link href="/diagnostico" className="btn-secondary">
                Hacer el diagnóstico gratis
              </Link>
            </div>
            <p className="mt-4 text-sm text-ink/60">
              El diagnóstico toma de 3 a 5 minutos y muestra tu resultado al terminar.
            </p>
          </div>
          <dl className="divide-y divide-ink/15 border-y border-ink/15">
            {consultingAreas.map((area) => (
              <div key={area.nombre} className="py-6">
                <dt className="title-md">{area.nombre}</dt>
                <dd className="mt-2 text-ink/75">{area.ejemplos}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Sobre Miguel */}
      <section id="sobre-miguel" className="bg-carbon py-20 sm:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
          <div className="relative aspect-[4/5] w-full max-w-md overflow-hidden rounded-xl lg:sticky lg:top-28 lg:self-start">
            <Image
              src="/miguel/miguel-jarquin-avatar.jpg"
              alt="Retrato de Miguel Jarquín"
              fill
              sizes="(min-width: 1024px) 420px, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="title-lg">Hablo de lo que hago todos los días</h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/80">
              Dirijo el marketing y el posicionamiento de SOC Asesores. Antes fundé el Departamento de
              Comunicación Digital de la UNAM, dirigí la comunicación digital de Notimex y trabajé en
              marketing para Nike México. Lo que cuento en el escenario viene de ahí: de equipos,
              campañas y procesos reales.
            </p>

            <h3 className="title-md mt-12">Trayectoria</h3>
            <ol className="mt-5 divide-y divide-ink/10 border-y border-ink/10">
              {[...careerTimeline].reverse().map((step) => (
                <li key={step.period} className="grid gap-1 py-4 sm:grid-cols-[9.5rem_1fr]">
                  <p className="tabular-nums text-ink/60">{step.period}</p>
                  <p>
                    <span className="font-semibold">{step.org}</span>
                    <span className="block text-ink/70">{step.role}</span>
                  </p>
                </li>
              ))}
            </ol>

            <div className="mt-12 grid gap-10 sm:grid-cols-2">
              <div>
                <h3 className="title-md">Formación</h3>
                <ul className="mt-4 space-y-3 text-ink/75">
                  {profile.education.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="title-md">Docencia</h3>
                <ul className="mt-4 space-y-3 text-ink/75">
                  {teachingInstitutions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experiencia */}
      <section id="proyectos" className="py-20 sm:py-28">
        <div className="wrap">
          <h2 className="title-lg max-w-2xl">Proyectos que he liderado</h2>
          <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {successCases.map((item) => (
              <div key={item.name} className="border-t border-ink/25 pt-5">
                <h3 className="title-md">{item.name}</h3>
                <p className="mt-3 text-ink/75">{item.description}</p>
              </div>
            ))}
          </div>

          <h3 className="mt-20 text-base text-ink/60">Marcas y organizaciones con las que he colaborado</h3>
          <p className="mt-4 max-w-5xl text-xl font-medium leading-relaxed text-ink/85 sm:text-2xl sm:leading-relaxed">
            {brands.join(", ")}.
          </p>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
