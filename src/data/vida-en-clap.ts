import type { ImageMetadata } from "astro";

import espacio1 from "../assets/images/vida-espacio-1.webp";
import espacio2 from "../assets/images/vida-espacio-2.webp";
import espacio3 from "../assets/images/vida-espacio-3.webp";
import espacio4 from "../assets/images/vida-espacio-4.webp";
import espacio5 from "../assets/images/vida-espacio-5.webp";
import espacio6 from "../assets/images/vida-espacio-6.webp";
import espacio7 from "../assets/images/vida-espacio-7.webp";
import comunidad1 from "../assets/images/vida-comunidad-1.webp";
import comunidad2 from "../assets/images/vida-comunidad-2.webp";
import comunidad3 from "../assets/images/vida-comunidad-3.webp";
import comunidad4 from "../assets/images/vida-comunidad-4.webp";
import aprendizaje1 from "../assets/images/vida-aprendizaje-1.webp";
import aprendizaje2 from "../assets/images/vida-aprendizaje-2.webp";
import aprendizaje3 from "../assets/images/vida-aprendizaje-3.webp";
import aprendizaje4 from "../assets/images/vida-aprendizaje-4.webp";
import aprendizaje5 from "../assets/images/vida-aprendizaje-5.webp";
import diversidad1 from "../assets/images/vida-diversidad-1.webp";
import diversidad2 from "../assets/images/vida-diversidad-2.webp";
import diversidad3 from "../assets/images/vida-diversidad-3.webp";
import diversidad4 from "../assets/images/vida-diversidad-4.webp";
import diversidad5 from "../assets/images/vida-diversidad-5.webp";

export interface FotoPilar {
  src: ImageMetadata;
  alt: string;
}

/** Nombre de un ícono de `presupuestos/icons.ts`. */
export type IconoPilar = "Coffee" | "Users" | "GraduationCap" | "Compass";

export interface PilarCultura {
  id: string;
  titulo: string;
  /** Línea corta sobre el título. */
  bajada: string;
  descripcion: string;
  puntos: string[];
  /** Insignia flotante sobre la foto. */
  etiqueta: string;
  icono: IconoPilar;
  fotos: FotoPilar[];
}

export const PILARES: PilarCultura[] = [
  {
    id: "espacio",
    titulo: "Un espacio para colaborar, crear y conectar",
    bajada: "Sede en el corazón de Bucaramanga",
    descripcion:
      "En pleno centro de Bucaramanga, cada equipo tiene su lugar y hay rincones para descansar, conversar y tomarte un café. Aquí las ideas se encuentran y se vuelven proyectos.",
    puntos: [
      "Espacios abiertos y salas de co-creación",
      "Zonas de café y descanso para desconectar",
      "Ubicación estratégica y de fácil acceso",
    ],
    etiqueta: "Sede y Espacios",
    icono: "Coffee",
    fotos: [
      { src: espacio1, alt: "Recepción y espacios de trabajo de CLAP" },
      { src: espacio2, alt: "Sala de trabajo en equipo y sesiones colaborativas en CLAP" },
      { src: espacio3, alt: "Espacio de formación y aula TED Bucaramanga en CLAP" },
      { src: espacio4, alt: "Sala de reuniones Centro Latinoamericano del Propósito" },
      { src: espacio5, alt: "Barra de café y rincón para conversar en la sede CLAP" },
      { src: espacio6, alt: "Sala lounge con sofás y patio interior en la sede CLAP" },
      { src: espacio7, alt: "Mesas de café y descanso para compartir en el Hub CLAP" },
    ],
  },
  {
    id: "comunidad",
    titulo: "Comunidad y espacio de desconexión",
    bajada: "Conexión humana más allá del rol",
    descripcion:
      "Cerramos la semana en nuestro All Hands, un espacio para alinearnos, celebrar logros y conectar como equipo más allá del trabajo.",
    puntos: [
      "All Hands semanal con todo el ecosistema",
      "Reconocimiento de logros e hitos colectivos",
      "Cultura cercana, horizontal y de confianza",
    ],
    etiqueta: "Cultura y Rituales",
    icono: "Users",
    fotos: [
      { src: comunidad1, alt: "Dinámica de integración y All Hands del equipo CLAP en sala de trabajo" },
      { src: comunidad2, alt: "Equipo de CLAP compartiendo en el patio interior de la sede" },
      { src: comunidad3, alt: "Celebración y actividades de integración del equipo CLAP" },
      { src: comunidad4, alt: "Encuentro al aire libre del equipo de CLAP" },
    ],
  },
  {
    id: "aprendizaje",
    titulo: "Aprendizaje que amplifica tu impacto",
    bajada: "Desarrollo continuo y liderazgo",
    descripcion:
      "Programas Especializados para fortalecer tu liderazgo, adquirir herramientas de innovación social y acelerar tu crecimiento profesional en territorio.",
    puntos: [
      "Acceso a Programas Especializados CLAP",
      "Metodología práctica: Explorar, Crear, Actuar y Resolver",
      "Mentoría y desarrollo con expertos regionales",
    ],
    etiqueta: "Crecimiento y Liderazgo",
    icono: "GraduationCap",
    fotos: [
      { src: aprendizaje1, alt: "Sesión colaborativa de análisis, mentoría y trabajo en equipo en CLAP" },
      { src: aprendizaje2, alt: "Graduación y entrega de certificaciones de Programas Especializados CLAP" },
      {
        src: aprendizaje3,
        alt: "Taller formativo de metodologías e innovación social con dinámicas de grupo",
      },
      { src: aprendizaje4, alt: "Clase presencial y formación en territorio con facilitadores expertos" },
      { src: aprendizaje5, alt: "Presentación de proyectos de impacto social en el espacio formativo" },
    ],
  },
  {
    id: "diversidad",
    titulo: "Todas las profesiones, una misma meta",
    bajada: "Interdisciplinariedad con propósito",
    descripcion:
      "Aquí se mezclan miradas y saberes distintos, y de esas diferencias sale lo mejor. Si te falta algo, lo aprendes: aquí cualquiera puede.",
    puntos: [
      "Equipos interdisciplinarios y pensamiento crítico",
      "Acompañamiento cercano para adquirir nuevas habilidades",
      "Curiosidad, autonomía y ganas de aportar soluciones reales",
    ],
    etiqueta: "Talento Interdisciplinario",
    icono: "Compass",
    fotos: [
      { src: diversidad1, alt: "Equipo CLAP: diversidad de profesionales unidos por una meta común" },
      { src: diversidad2, alt: "Equipo CLAP compartiendo en un ambiente cercano y horizontal" },
      { src: diversidad3, alt: "Colaboración y aprendizaje entre diferentes disciplinas en CLAP" },
      { src: diversidad4, alt: "Integración y cercanía del equipo de trabajo en CLAP" },
      { src: diversidad5, alt: "Equipo multidisciplinario analizando proyectos y soluciones conjuntas" },
    ],
  },
];
