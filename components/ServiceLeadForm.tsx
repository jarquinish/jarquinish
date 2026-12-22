"use client";

import { useEffect, useMemo, useState, type ChangeEvent, type FormEvent } from "react";
import type { LeadRequirements, LeadType } from "@/lib/leads";
import { trackEvent } from "@/lib/analytics";
import { captureUtmContext } from "@/lib/utm";
import { charlasTemas } from "@/data/services";
import { TOPIC_EVENT } from "./TopicLink";

type LeadTypeOption = {
  value: LeadType;
  label: string;
};

const LEAD_TYPE_OPTIONS: LeadTypeOption[] = [
  { value: "charla", label: "Conferencia" },
  { value: "taller", label: "Taller" },
  { value: "consultoria", label: "Consultoría de IA" },
  { value: "marketing", label: "Proyecto de marketing o marca" },
  { value: "otro", label: "Otro" },
];

type Props = {
  source: string;
  defaultLeadType?: LeadType;
  campaign?: string;
  lockLeadType?: boolean;
  title?: string;
  submitLabel?: string;
};

export function ServiceLeadForm({
  source,
  defaultLeadType,
  campaign,
  lockLeadType = false,
  title = "Solicita información",
  submitLabel = "Enviar",
}: Props) {
  const [leadType, setLeadType] = useState<LeadType | "">(defaultLeadType ?? "");
  const [hasStarted, setHasStarted] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [tema, setTema] = useState("");

  // El tema puede llegar elegido desde la portada (?tema=) o desde la misma página.
  useEffect(() => {
    const choose = (value: string | null) => {
      if (value && charlasTemas.includes(value)) setTema(value);
    };
    choose(new URLSearchParams(window.location.search).get("tema"));
    const onChoose = (event: Event) => choose((event as CustomEvent<string>).detail);
    window.addEventListener(TOPIC_EVENT, onChoose);
    return () => window.removeEventListener(TOPIC_EVENT, onChoose);
  }, []);

  const requirementFields = useMemo(() => getRequirementFields(leadType), [leadType]);

  function markStarted() {
    if (!hasStarted) {
      setHasStarted(true);
      trackEvent("form_start", { source });
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!leadType) return;

    setStatus("submitting");
    setErrorMessage(null);

    const form = new FormData(event.currentTarget);
    const requirements: LeadRequirements = {};
    for (const field of requirementFields) {
      const value = form.get(field.name);
      if (value) requirements[field.name] = String(value);
    }

    const payload = {
      leadType,
      source,
      campaign,
      contact: {
        nombre: String(form.get("nombre") ?? ""),
        empresa: String(form.get("empresa") ?? "") || undefined,
        email: String(form.get("email") ?? ""),
        whatsapp: String(form.get("whatsapp") ?? "") || undefined,
      },
      requirements,
      utm: captureUtmContext(),
    };

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error("No se pudo enviar la información");

      setStatus("success");
      trackEvent("form_complete", { source, lead_type: leadType });
    } catch (error) {
      setStatus("error");
      setErrorMessage(error instanceof Error ? error.message : "Ocurrió un error inesperado");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-ink/10 bg-surface p-8 text-center">
        <p className="text-lg font-medium text-ink">
          Gracias. Revisaré tu información y te responderé lo antes posible.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} onFocus={markStarted} className="space-y-6">
      {title && <h3 className="text-xl font-semibold text-ink">{title}</h3>}

      {!lockLeadType && (
        <Field label="¿Qué necesitas?" required>
          <select
            name="leadType"
            required
            value={leadType}
            onChange={(e: ChangeEvent<HTMLSelectElement>) => setLeadType(e.target.value as LeadType)}
            className={inputClass}
          >
            <option value="" disabled>
              Selecciona una opción
            </option>
            {LEAD_TYPE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </Field>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Nombre" required>
          <input name="nombre" required autoComplete="name" className={inputClass} />
        </Field>
        <Field label="Correo" required>
          <input type="email" name="email" required autoComplete="email" className={inputClass} />
        </Field>
        <Field label="WhatsApp">
          <input type="tel" name="whatsapp" autoComplete="tel" className={inputClass} />
        </Field>
        <Field label="Empresa u organización">
          <input name="empresa" autoComplete="organization" className={inputClass} />
        </Field>
      </div>

      {requirementFields.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2">
          {requirementFields.map((field) => (
            <Field key={field.name} label={field.label} className={field.fullWidth ? "sm:col-span-2" : undefined}>
              {field.type === "select" ? (
                <select
                  name={field.name}
                  className={inputClass}
                  {...(field.name === "temaInteres"
                    ? { value: tema, onChange: (e: ChangeEvent<HTMLSelectElement>) => setTema(e.target.value) }
                    : { defaultValue: "" })}
                >
                  <option value="" disabled>
                    Selecciona una opción
                  </option>
                  {field.options?.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              ) : field.type === "textarea" ? (
                <textarea name={field.name} rows={3} className={inputClass} />
              ) : (
                <input type={field.type ?? "text"} name={field.name} className={inputClass} />
              )}
            </Field>
          ))}
        </div>
      )}

      <label className="flex items-start gap-3 text-sm text-ink/75">
        <input type="checkbox" name="acceptaPrivacidad" required className="mt-0.5 h-5 w-5 shrink-0 accent-gold" />
        <span>
          Acepto el{" "}
          <a href="/aviso-de-privacidad" target="_blank" className="underline">
            aviso de privacidad
          </a>{" "}
          y el uso de mis datos para dar seguimiento a esta solicitud.
        </span>
      </label>

      {status === "error" && (
        <p className="text-sm text-red-400">{errorMessage ?? "No se pudo enviar el formulario. Intenta de nuevo."}</p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {status === "submitting" ? "Enviando..." : submitLabel}
      </button>
    </form>
  );
}

const inputClass =
  "min-h-[3rem] w-full rounded-lg border border-ink/45 bg-surface px-4 py-3 text-base text-ink transition focus:border-gold";

function Field({
  label,
  required,
  children,
  className,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={`block text-base ${className ?? ""}`}>
      <span className="mb-1.5 block font-medium text-ink/90">
        {label}
        {required && <span className="text-accent"> *</span>}
      </span>
      {children}
    </label>
  );
}

type RequirementField = {
  name: string;
  label: string;
  type?: "text" | "date" | "number" | "select" | "textarea";
  options?: string[];
  fullWidth?: boolean;
};

function getRequirementFields(leadType: LeadType | ""): RequirementField[] {
  switch (leadType) {
    case "charla":
      return [
        { name: "temaInteres", label: "Tema", type: "select", options: [...charlasTemas, "Otro tema"] },
        { name: "fechaEvento", label: "Fecha del evento", type: "date" },
        { name: "ciudadEvento", label: "Ciudad" },
        { name: "asistentes", label: "Asistentes (aproximado)", type: "number" },
        { name: "mensaje", label: "¿Qué quieres lograr con el evento?", type: "textarea", fullWidth: true },
      ];
    case "taller":
      return [
        { name: "participantes", label: "Número de participantes", type: "number" },
        {
          name: "modalidad",
          label: "Modalidad",
          type: "select",
          options: ["Presencial", "Virtual", "Aún no sé"],
        },
        { name: "objetivo", label: "¿Qué debe saber hacer tu equipo al terminar?", type: "textarea", fullWidth: true },
      ];
    case "consultoria":
      return [
        { name: "problema", label: "¿Qué proceso quieres mejorar?", type: "textarea", fullWidth: true },
        { name: "equipo", label: "Tamaño del equipo" },
        { name: "tecnologiasActuales", label: "Herramientas que usan hoy" },
      ];
    default:
      return [{ name: "mensaje", label: "Mensaje", type: "textarea", fullWidth: true }];
  }
}
