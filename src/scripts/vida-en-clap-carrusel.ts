/**
 * Carrusel de fotos de cada pilar de "Vida en CLAP" (ver CarruselPilar.astro).
 * A diferencia de `carousel.ts` (solo móvil, scroll-snap) este desliza una pista
 * con `translateX` en todos los tamaños y trae flechas, puntos y contador.
 *
 * Marcado esperado dentro de `root`:
 *   [data-pista] > [data-diapositiva]   (una por foto, en orden)
 *   [data-flecha="prev" | "next"]
 *   [data-punto]                        (uno por foto, en orden)
 *   [data-contador]                     ("1 / N")
 *
 * El avance automático corre cada 4,5 s y se detiene mientras el carrusel está
 * fuera de pantalla, con el mouse encima, al tocarlo, con el foco dentro, con la
 * pestaña oculta o si el usuario pidió menos movimiento (prefers-reduced-motion).
 */
const INTERVALO_MS = 4500;

export function attachCarruselPilar(root: HTMLElement): void {
  const pista = root.querySelector<HTMLElement>("[data-pista]");
  const diapositivas = Array.from(root.querySelectorAll<HTMLElement>("[data-diapositiva]"));
  const puntos = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-punto]"));
  const flechas = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-flecha]"));
  const contador = root.querySelector<HTMLElement>("[data-contador]");

  const total = diapositivas.length;
  if (!pista || total < 2) return;

  const menosMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)");

  let actual = 0;
  let visible = false;
  let pausado = false;
  let temporizador: ReturnType<typeof setInterval> | undefined;

  // Las fotos son `loading="lazy"`: la siguiente se pide antes de mostrarla.
  const precargar = (indice: number) => {
    const img = diapositivas[indice]?.querySelector("img");
    if (img && img.loading === "lazy") img.loading = "eager";
  };

  const programar = () => {
    clearInterval(temporizador);
    if (pausado || !visible || document.hidden || menosMovimiento.matches) return;
    temporizador = setInterval(() => irA(actual + 1), INTERVALO_MS);
  };

  const irA = (indice: number) => {
    actual = ((indice % total) + total) % total;
    pista.style.transform = `translateX(-${actual * 100}%)`;
    diapositivas.forEach((d, i) => d.setAttribute("aria-hidden", String(i !== actual)));
    puntos.forEach((p, i) => p.setAttribute("aria-selected", String(i === actual)));
    if (contador) contador.textContent = `${actual + 1} / ${total}`;
    precargar((actual + 1) % total);
  };

  // Navegación manual: se reinicia el reloj para que la foto no cambie sola
  // justo después del clic.
  const navegar = (indice: number) => {
    irA(indice);
    programar();
  };

  flechas.forEach((flecha) => {
    flecha.addEventListener("click", () => {
      navegar(flecha.dataset.flecha === "next" ? actual + 1 : actual - 1);
    });
  });
  puntos.forEach((punto, i) => punto.addEventListener("click", () => navegar(i)));

  const pausar = (valor: boolean) => {
    pausado = valor;
    programar();
  };
  root.addEventListener("mouseenter", () => pausar(true));
  root.addEventListener("mouseleave", () => pausar(false));
  root.addEventListener("touchstart", () => pausar(true), { passive: true });
  root.addEventListener("touchend", () => pausar(false));
  root.addEventListener("focusin", () => pausar(true));
  root.addEventListener("focusout", () => pausar(false));

  document.addEventListener("visibilitychange", programar);
  menosMovimiento.addEventListener("change", programar);

  new IntersectionObserver(
    ([entrada]) => {
      visible = entrada.isIntersecting;
      if (visible) precargar((actual + 1) % total);
      programar();
    },
    { threshold: 0.2 },
  ).observe(root);
}
