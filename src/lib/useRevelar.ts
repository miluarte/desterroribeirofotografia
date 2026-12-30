import { useEffect } from "react";

/** Mostra os elementos com data-revelar quando eles entram na tela. */
export function useRevelar() {
  useEffect(() => {
    const elementos = document.querySelectorAll<HTMLElement>("[data-revelar]");

    if (!("IntersectionObserver" in window)) {
      elementos.forEach((el) => (el.dataset.visivel = ""));
      return;
    }

    const observador = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          if (!entrada.isIntersecting) continue;
          (entrada.target as HTMLElement).dataset.visivel = "";
          observador.unobserve(entrada.target);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );

    elementos.forEach((el) => observador.observe(el));
    return () => observador.disconnect();
  }, []);
}
