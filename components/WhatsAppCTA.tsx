"use client";

import { getWhatsappLink, hasWhatsappNumber, type WhatsappSource } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";

type Props = {
  source: WhatsappSource;
  label?: string;
  className?: string;
};

const DEFAULT_LABELS: Record<WhatsappSource, string> = {
  charla: "Hablemos por WhatsApp",
  taller: "Hablemos por WhatsApp",
  ia: "Hablemos por WhatsApp",
  general: "Hablemos por WhatsApp",
};

export function WhatsAppCTA({ source, label, className }: Props) {
  const href = getWhatsappLink(source);

  if (!href || !hasWhatsappNumber()) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent("whatsapp_click", { source })}
      className={
        className ??
        "btn-secondary"
      }
    >
      {label ?? DEFAULT_LABELS[source]}
    </a>
  );
}
