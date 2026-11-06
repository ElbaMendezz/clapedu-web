import type { AreaClapOficial } from "../lib/vacantes/types";

export const TALENTO_HUMANO_EMAIL = "talento.humano@clapedu.org";

export const POSTULACION_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSc9bBghbLnc-hYIQTJXTj4V7ZmWB9B3LOxcW2Snd-qYG1eKlQ/viewform";

export const DOCUMENTOS_ESTANDAR: string[] = [
  "Hoja de vida actualizada con soportes académicos y laborales",
  "Soporte de tarjeta profesional vigente (si aplica)",
  "Portafolio profesional (si aplica)",
];

/** Las 7 áreas oficiales de CLAP, en el orden institucional. El filtro las
 * muestra siempre, aunque no tengan vacantes abiertas. */
export const AREAS_CLAP: AreaClapOficial[] = [
  "Administrativo y Financiero",
  "Comunidad",
  "Incidencia",
  "Marca y Comunicaciones",
  "Proyectos",
  "Educación",
  "Cultura Organizacional",
];
