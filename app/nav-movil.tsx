"use client";

import { useEffect, useRef, useState } from "react";
import { CTA_NAV, navegacion } from "./navegacion";

const ID_PANEL = "nav-panel";

/**
 * Parte interactiva de la barra en pantallas de 900px o menos: botón de
 * hamburguesa y panel desplegable. Se renderiza dentro de <nav className="nav">;
 * por encima de 900px el CSS lo oculta por completo.
 */
export function NavMovil() {
  const [abierto, setAbierto] = useState(false);
  const botonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!abierto) return;

    // Sin scroll detrás del panel. El gutter evita que la página se corra
    // cuando desaparece la barra de scroll en navegadores de escritorio.
    const html = document.documentElement;
    const overflowPrevio = document.body.style.overflow;
    const gutterPrevio = html.style.scrollbarGutter;
    document.body.style.overflow = "hidden";
    html.style.scrollbarGutter = "stable";

    const alPresionarTecla = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setAbierto(false);
        botonRef.current?.focus();
      }
    };
    const alPulsarFuera = (e: PointerEvent) => {
      const destino = e.target as Node;
      if (
        panelRef.current?.contains(destino) ||
        botonRef.current?.contains(destino)
      ) {
        return;
      }
      setAbierto(false);
    };
    // Si la ventana crece pasando de 900px, el panel ya no existe: se cierra
    // para no dejar el scroll bloqueado en la vista de escritorio.
    const consulta = window.matchMedia("(max-width: 900px)");
    const alCambiarAncho = (e: MediaQueryListEvent) => {
      if (!e.matches) setAbierto(false);
    };

    document.addEventListener("keydown", alPresionarTecla);
    document.addEventListener("pointerdown", alPulsarFuera);
    consulta.addEventListener("change", alCambiarAncho);

    return () => {
      document.body.style.overflow = overflowPrevio;
      html.style.scrollbarGutter = gutterPrevio;
      document.removeEventListener("keydown", alPresionarTecla);
      document.removeEventListener("pointerdown", alPulsarFuera);
      consulta.removeEventListener("change", alCambiarAncho);
    };
  }, [abierto]);

  return (
    <>
      <button
        ref={botonRef}
        className="nav__menu"
        type="button"
        aria-expanded={abierto}
        aria-controls={ID_PANEL}
        aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
        onClick={() => setAbierto((v) => !v)}
      >
        <span className="nav__lineas" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </button>

      <div
        id={ID_PANEL}
        ref={panelRef}
        className="nav__panel"
        data-abierto={abierto}
      >
        <ul className="nav__panel-links">
          {navegacion.map((l, i) => (
            <li key={l.ancla}>
              <a
                href={l.ancla}
                className={i === 0 ? "es-actual" : undefined}
                onClick={() => setAbierto(false)}
              >
                {l.texto}
              </a>
            </li>
          ))}
        </ul>
        <button
          className="btn btn--azul nav__panel-cta"
          type="button"
          onClick={() => setAbierto(false)}
        >
          {CTA_NAV}
        </button>
      </div>
    </>
  );
}
