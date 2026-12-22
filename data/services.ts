export type Conferencia = {
  tema: string;
  promesa: string;
  para: string;
};

/** Conferencias principales. `tema` es también la opción del formulario. */
export const conferencias: Conferencia[] = [
  {
    tema: "Potencia tus ventas con IA",
    promesa:
      "Cómo usar inteligencia artificial para prospectar, dar seguimiento y llegar mejor preparado a cada conversación con un cliente.",
    para: "Equipos comerciales y convenciones de ventas",
  },
  {
    tema: "IA para el sector inmobiliario",
    promesa:
      "De la primera respuesta al prospecto a la presentación de la propiedad: dónde ayuda la IA y dónde sigue haciendo falta una persona.",
    para: "Asociaciones, inmobiliarias y asesores hipotecarios",
  },
  {
    tema: "IA aplicada al marketing",
    promesa: "Contenido, campañas y análisis asistidos por IA sin que la marca termine sonando como todas las demás.",
    para: "Equipos de marketing y comunicación",
  },
  {
    tema: "Marca personal + IA",
    promesa: "Cómo construir una presencia que se reconozca, con la IA como apoyo y no como disfraz.",
    para: "Asesores, líderes y emprendedores",
  },
];

export const otrosTemas = [
  "Marketing y construcción de marca",
  "Marketing basado en datos",
  "El futuro del marketing",
  "Automatización y nuevas formas de trabajar",
  "Experiencia de cliente",
  "Innovación y transformación digital",
];

export const charlasTemas = [...conferencias.map((c) => c.tema), ...otrosTemas];

export const charlasFormatos = [
  { nombre: "Conferencia", detalle: "De 30 a 60 minutos, con o sin sesión de preguntas." },
  { nombre: "Panel o conversación", detalle: "Como invitado en una mesa moderada." },
  { nombre: "Conferencia + taller", detalle: "La idea en el escenario y la práctica con tu equipo." },
];

/** Frases que delatan un proceso que se puede mejorar. Son las mismas del diagnóstico. */
export const consultingSymptoms = [
  "¿Dónde está ese archivo?",
  "Hay que darle seguimiento.",
  "Necesito que alguien haga el reporte.",
  "Tenemos los datos, pero…",
  "Eso depende de una persona.",
  "Siempre lo hemos hecho así.",
];

export const consultingAreas = [
  {
    nombre: "Ventas",
    ejemplos: "Calificación de prospectos, seguimiento automático e integración con tu CRM.",
  },
  {
    nombre: "Marketing",
    ejemplos: "Generación de contenido, investigación y análisis de clientes.",
  },
  {
    nombre: "Atención a clientes",
    ejemplos: "Agentes de IA y chatbots que resuelven lo frecuente y pasan lo importante a una persona.",
  },
  {
    nombre: "Operación",
    ejemplos: "Reportes, procesamiento de documentos y asistentes internos con la información de tu empresa.",
  },
];

export const consultingMethodology = [
  { title: "Diagnóstico", description: "Reviso contigo procesos, dolores y oportunidades." },
  { title: "Priorización", description: "Ordenamos por impacto, complejidad y viabilidad." },
  { title: "Diseño", description: "Defino el flujo de trabajo y elijo las herramientas." },
  { title: "Implementación", description: "Integro las soluciones y automatizaciones." },
  { title: "Adopción", description: "Capacito a tu equipo para que las use." },
  { title: "Medición", description: "Evaluamos el impacto y ajustamos." },
];

export const charlasFaq = [
  {
    question: "¿En qué ciudades o países puedes dar conferencias?",
    answer:
      "Trabajo tanto en formato presencial como virtual. Para eventos presenciales, cuéntame la ciudad y fecha para revisar disponibilidad y logística.",
  },
  {
    question: "¿Adaptas el contenido a mi industria o audiencia?",
    answer:
      "Sí. Cada conferencia se ajusta según la industria, el nivel de la audiencia y el objetivo del evento, manteniendo la esencia del tema elegido.",
  },
  {
    question: "¿Cuánto dura una conferencia?",
    answer:
      "El formato más común es de 30 a 60 minutos, pero puede ajustarse según la agenda del evento.",
  },
  {
    question: "¿Cómo empezamos?",
    answer:
      "Completa el formulario de esta página con los datos de tu evento y te responderé con disponibilidad y propuesta.",
  },
];
