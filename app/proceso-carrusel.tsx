"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { KeyboardEvent, ReactNode } from "react";

export type PasoProceso = {
  n: string;
  titulo: string;
  texto: string;
  pildora: string;
  icono: ReactNode;
};

function Flecha({ direccion }: { direccion: "izquierda" | "derecha" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {direccion === "izquierda" ? (
        <path d="M19 12H5m6-6-6 6 6 6" />
      ) : (
        <path d="M5 12h14m-6-6 6 6-6 6" />
      )}
    </svg>
  );
}

// Carrusel horizontal con scroll-snap: el swipe táctil es nativo. Los botones
// y las flechas del teclado solo mueven el scroll de una tarjeta a la vez.
export function ProcesoCarrusel({
  etiqueta,
  pasos,
}: {
  etiqueta: ReactNode;
  pasos: PasoProceso[];
}) {
  const pista = useRef<HTMLDivElement>(null);
  const [alInicio, setAlInicio] = useState(true);
  const [alFinal, setAlFinal] = useState(false);

  const actualizar = useCallback(() => {
    const el = pista.current;
    if (!el) return;
    setAlInicio(el.scrollLeft <= 1);
    setAlFinal(el.scrollLeft + el.clientWidth >= el.scrollWidth - 1);
  }, []);

  useEffect(() => {
    const el = pista.current;
    if (!el) return;
    actualizar();
    const observador = new ResizeObserver(actualizar);
    observador.observe(el);
    return () => observador.disconnect();
  }, [actualizar]);

  function mover(sentido: -1 | 1) {
    const el = pista.current;
    const tarjeta = el?.querySelector<HTMLElement>(".paso");
    if (!el || !tarjeta) return;
    const hueco = parseFloat(getComputedStyle(el).columnGap) || 0;
    el.scrollBy({
      left: sentido * (tarjeta.offsetWidth + hueco),
      behavior: "smooth",
    });
  }

  function alTeclear(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      mover(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      mover(1);
    }
  }

  return (
    <div className="proceso">
      <div className="proceso__cab">
        {etiqueta}
        <h2 className="seccion__titulo proceso__titulo">
          <span className="proceso__linea">De la idea a</span>{" "}
          <span className="proceso__linea">tu negocio funcionando</span>
        </h2>
        <div className="proceso__botones">
          <button
            type="button"
            className="proceso__boton"
            aria-label="Paso anterior"
            aria-disabled={alInicio}
            onClick={() => !alInicio && mover(-1)}
          >
            <Flecha direccion="izquierda" />
          </button>
          <button
            type="button"
            className="proceso__boton"
            aria-label="Paso siguiente"
            aria-disabled={alFinal}
            onClick={() => !alFinal && mover(1)}
          >
            <Flecha direccion="derecha" />
          </button>
        </div>
      </div>

      <div
        ref={pista}
        className="proceso__pista"
        role="region"
        aria-label="Los cuatro pasos de nuestro proceso de trabajo"
        tabIndex={0}
        onScroll={actualizar}
        onKeyDown={alTeclear}
      >
        {pasos.map((p) => (
          <article key={p.n} className="paso">
            <span className="paso__icono" aria-hidden="true">
              {p.icono}
            </span>
            <h3 className="paso__titulo">{p.titulo}</h3>
            <p className="paso__texto">{p.texto}</p>
            <div className="paso__pie">
              <span className="paso__pildora">{p.pildora}</span>
              <span className="paso__numero" aria-hidden="true">
                {p.n}
                <span className="paso__total">/04</span>
              </span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
