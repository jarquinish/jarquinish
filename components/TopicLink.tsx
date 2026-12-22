"use client";

import { trackEvent } from "@/lib/analytics";

export const TOPIC_EVENT = "elegir-tema";

/** Lleva al formulario con el tema de la conferencia ya elegido. */
export function TopicLink({ tema, children, className }: { tema: string; children: React.ReactNode; className?: string }) {
  return (
    <a
      href="#contratar"
      className={className}
      onClick={() => {
        window.dispatchEvent(new CustomEvent(TOPIC_EVENT, { detail: tema }));
        trackEvent("cta_charla_click", { placement: "tema" });
      }}
    >
      {children}
    </a>
  );
}
