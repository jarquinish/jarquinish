import { ServiceCta } from "./ServiceCta";

export function FinalCTA() {
  return (
    <section className="bg-ink py-20 text-paper sm:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:items-end">
        <h2 className="title-lg max-w-3xl">
          Las buenas ideas cambian conversaciones.{" "}
          <span className="text-deep">Las buenas implementaciones cambian negocios.</span>
        </h2>
        <div className="flex flex-col gap-3">
          <ServiceCta
            variant="charla"
            href="/charlas#contratar"
            label="Invítame a tu evento"
            placement="final_cta"
            className="btn bg-paper text-ink hover:bg-deep"
          />
          <ServiceCta
            variant="consultoria"
            href="/consultoria-ia#contacto"
            label="Quiero IA en mi empresa"
            placement="final_cta"
            className="btn border border-paper/40 text-paper hover:border-paper hover:bg-paper/5"
          />
        </div>
      </div>
    </section>
  );
}
