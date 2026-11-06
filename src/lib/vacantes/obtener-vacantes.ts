/**
 * Fuente única de vacantes para las páginas SSR de /vacantes.
 *
 * Lee la hoja de Google Sheets con una caché en memoria del proceso:
 *  - dentro del TTL no se vuelve a pedir nada a Google;
 *  - si la hoja falla, se sigue sirviendo la última lectura buena
 *    (stale-while-error);
 *  - si falla y nunca hubo una lectura buena (arranque en frío), la lista queda
 *    vacía y la lectura se marca `degradada`. No hay ofertas de respaldo: un
 *    respaldo anunciaría vacantes que quizá ya no existen;
 *  - tras un fallo se espera un rato corto antes de reintentar, para no
 *    golpear a Google en cada request mientras está caído.
 * Las peticiones simultáneas con la caché vencida comparten una sola lectura.
 */
import { leerVacantesDeHoja, resolverConfigHoja } from "./hoja";
import type { Vacante } from "./types";

const TTL_OK_MS = 5 * 60 * 1000;
const TTL_ERROR_MS = 30 * 1000;

export interface LecturaVacantes {
  vacantes: Vacante[];
  /** `true` solo cuando la hoja falló y no hay ninguna lectura previa que
   * servir: la lista vacía significa "no se pudo leer", no "no hay vacantes". */
  degradada: boolean;
}

let cache: { lectura: LecturaVacantes; expira: number } | null = null;
let ultimaBuena: Vacante[] | null = null;
let enCurso: Promise<LecturaVacantes> | null = null;

async function refrescar(): Promise<LecturaVacantes> {
  try {
    const config = resolverConfigHoja();
    if (!config) throw new Error("VACANTES_SHEET_ID inválido");
    const vacantes = await leerVacantesDeHoja(config);
    ultimaBuena = vacantes;
    const lectura = { vacantes, degradada: false };
    cache = { lectura, expira: Date.now() + TTL_OK_MS };
    return lectura;
  } catch (error) {
    console.error("[vacantes] No se pudo leer la hoja; se usa la última lectura buena.", error);
    const lectura = { vacantes: ultimaBuena ?? [], degradada: ultimaBuena === null };
    cache = { lectura, expira: Date.now() + TTL_ERROR_MS };
    return lectura;
  }
}

/** `Cache-Control` de las páginas de vacantes. Las respuestas que no son un
 * éxito de verdad (lectura degradada por un fallo de la hoja, o una vacante
 * inexistente) no deben quedarse en un CDN los 5 minutos de siempre. */
export function cacheControl(sinCache: boolean): string {
  return sinCache ? "no-store" : "public, max-age=60, s-maxage=300, stale-while-revalidate=600";
}

export async function getVacantes(): Promise<LecturaVacantes> {
  if (cache && cache.expira > Date.now()) return cache.lectura;
  enCurso ??= refrescar().finally(() => {
    enCurso = null;
  });
  return enCurso;
}

export async function getVacante(
  id: string,
): Promise<{ vacante: Vacante | undefined; degradada: boolean }> {
  const { vacantes, degradada } = await getVacantes();
  return { vacante: vacantes.find((vacante) => vacante.id === id), degradada };
}
