"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { CTA_NAV } from "./navegacion";

/* ---------- fichas del estado 1 (imágenes con fondo transparente) ---------- */

const VIEJAS = [
  { nombre: "Hoja de cálculo", src: "/iconos/hoja-calculo.png" },
  { nombre: "Libreta", src: "/iconos/libreta.png" },
  { nombre: "Calculadora", src: "/iconos/calculadora.png" },
  { nombre: "Archivero", src: "/iconos/archivero.png" },
  { nombre: "Llamadas y mensajes", src: "/iconos/llamadas.png" },
  { nombre: "Software antiguo", src: "/iconos/monitor.png" },
];

const LOGOS = [
  { nombre: "WhatsApp", src: "/logos/whatsapp.png" },
  { nombre: "Meta", src: "/logos/meta.png" },
  { nombre: "Claude", src: "/logos/claude.png" },
  { nombre: "n8n", src: "/logos/n8n.png" },
  { nombre: "AWS", src: "/logos/aws.png" },
  { nombre: "Stripe", src: "/logos/stripe.png" },
  { nombre: "Mercado Libre", src: "/logos/mercado-libre.png" },
];

// Duraciones y retardos distintos para que las fichas no floten al unísono.
const DURACIONES = [6, 7.4, 5.6, 6.8, 7.9, 6.2, 5.9];

// Composición de cada costado: tamaño (rem), rotación (grados) y qué tan
// adentro queda (0 = pegada al borde del contenedor, 1 = pegada al texto).
// Los dos estados usan las mismas posiciones, así que tienen la misma densidad.
const POSICIONES = {
  izq: [
    { t: 5.5, rot: -9, x: 0.1 },
    { t: 6.5, rot: 6, x: 0.7 },
    { t: 5, rot: -4, x: 0.25 },
    { t: 6, rot: 11, x: 0.6 },
  ],
  der: [
    { t: 6, rot: 8, x: 0.15 },
    { t: 5, rot: -11, x: 0.65 },
    { t: 6.5, rot: -5, x: 0.2 },
  ],
};

function estiloFicha(i: number, pos: { t: number; rot: number; x: number }) {
  return {
    ["--i" as string]: i,
    ["--dur" as string]: `${DURACIONES[i % DURACIONES.length]}s`,
    ["--ret" as string]: `${-(i * 1.3) % 6}s`,
    ["--t" as string]: `${pos.t}rem`,
    ["--rot" as string]: `${pos.rot}deg`,
    ["--x" as string]: pos.x,
  } as CSSProperties;
}

function imagenFicha(f: { nombre: string; src: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      key={f.nombre}
      src={f.src}
      alt={f.nombre}
      width={256}
      height={256}
      loading="lazy"
    />
  );
}

function Fichas({
  lado,
  items,
  desde,
  variante,
}: {
  lado: "izq" | "der";
  items: ReactNode[];
  desde: number;
  variante: "vieja" | "logo";
}) {
  return (
    <ul className={`digi__fichas digi__fichas--${lado}`}>
      {items.map((contenido, k) => (
        <li
          key={k}
          className={`digi__ficha digi__ficha--${variante}`}
          style={estiloFicha(desde + k, POSICIONES[lado][k])}
        >
          <span className="digi__ficha-cuerpo">{contenido}</span>
        </li>
      ))}
    </ul>
  );
}

export function TransicionProcesos() {
  const seccion = useRef<HTMLElement>(null);
  const centinela = useRef<HTMLDivElement>(null);
  const [estado, setEstado] = useState<1 | 2>(1);
  const [reducido, setReducido] = useState(false);

  useEffect(() => {
    const el = seccion.current;
    if (!el) return;

    const reducir = window.matchMedia("(prefers-reduced-motion: reduce)");
    const compacto = window.matchMedia("(max-width: 899.98px)");
    let limpiar = () => {};

    const configurar = () => {
      limpiar();
      setReducido(reducir.matches);

      // Sin movimiento: los dos bloques se ven completos, no hay estado.
      if (reducir.matches) return;

      if (compacto.matches) {
        // Móvil: sin sticky. El centinela empieza en el punto de cambio y la
        // raíz es la línea central de la pantalla. Si el borde superior del
        // centinela ya pasó arriba del centro, toca el estado 2; si está
        // abajo, el 1. Funciona igual bajando que subiendo.
        const marca = centinela.current;
        if (!marca) return;
        const observador = new IntersectionObserver(
          ([entrada]) => {
            const centro =
              entrada.rootBounds?.top ?? window.innerHeight / 2;
            setEstado(entrada.boundingClientRect.top < centro ? 2 : 1);
          },
          { rootMargin: "-50% 0px -50% 0px", threshold: 0 },
        );
        observador.observe(marca);
        limpiar = () => observador.disconnect();
        return;
      }

      // Escritorio: el avance de scroll (0 a 1) decide el estado.
      let cuadro = 0;
      const calcular = () => {
        cuadro = 0;
        const arriba = el.getBoundingClientRect().top + window.scrollY;
        const recorrido = el.offsetHeight - window.innerHeight;
        const avance =
          recorrido > 0
            ? Math.min(1, Math.max(0, (window.scrollY - arriba) / recorrido))
            : 0;
        setEstado(avance > 0.45 ? 2 : 1);
      };
      const alScroll = () => {
        if (!cuadro) cuadro = requestAnimationFrame(calcular);
      };
      calcular();
      window.addEventListener("scroll", alScroll, { passive: true });
      window.addEventListener("resize", alScroll);
      limpiar = () => {
        cancelAnimationFrame(cuadro);
        window.removeEventListener("scroll", alScroll);
        window.removeEventListener("resize", alScroll);
      };
    };

    configurar();
    reducir.addEventListener("change", configurar);
    compacto.addEventListener("change", configurar);
    return () => {
      limpiar();
      reducir.removeEventListener("change", configurar);
      compacto.removeEventListener("change", configurar);
    };
  }, []);

  // El bloque oculto no se lee ni se enfoca. Con movimiento reducido se ven los dos.
  const oculto = (n: 1 | 2) => !reducido && estado !== n;

  return (
    <section ref={seccion} className="digi" id="digitalizacion">
      <div ref={centinela} className="digi__centinela" aria-hidden="true" />
      <div className="digi__escenario">
        {/* ---------- Estado 1: procesos tradicionales ---------- */}
        <div
          className="digi__estado digi__estado--1"
          data-activo={estado === 1 ? "" : undefined}
          aria-hidden={oculto(1) ? true : undefined}
          inert={oculto(1)}
        >
          <Fichas
            lado="izq"
            variante="vieja"
            desde={0}
            items={VIEJAS.slice(0, 3).map(imagenFicha)}
          />
          <div className="digi__texto">
            <span className="etiqueta">Procesos tradicionales</span>
            <h2 className="digi__titulo">
              Muchas empresas aún operan con{" "}
              <span className="digi__verde">herramientas</span>{" "}
              <span className="digi__azul">manuales</span>
            </h2>
            <p className="digi__parrafo">
              Hojas de cálculo, libretas, llamadas, archivos físicos y software
              antiguo siguen frenando procesos que hoy podrían simplificarse con
              tecnología a la medida.
            </p>
            <a className="btn btn--azul" href="#contacto">
              Digitaliza tu operación
            </a>
          </div>
          <Fichas
            lado="der"
            variante="vieja"
            desde={3}
            items={VIEJAS.slice(3).map(imagenFicha)}
          />
        </div>

        {/* ---------- Estado 2: soluciones ---------- */}
        <div
          className="digi__estado digi__estado--2"
          data-activo={estado === 2 ? "" : undefined}
          aria-hidden={oculto(2) ? true : undefined}
          inert={oculto(2)}
        >
          <Fichas
            lado="izq"
            variante="logo"
            desde={0}
            items={LOGOS.slice(0, 4).map(imagenFicha)}
          />
          <div className="digi__texto">
            <span className="etiqueta">Lo que usamos hoy</span>
            <h2 className="digi__titulo">
              Y lo conectamos todo con{" "}
              <span className="digi__verde">herramientas</span> que sí hablan{" "}
              <span className="digi__azul">entre sí</span>
            </h2>
            <p className="digi__parrafo">
              Automatizamos flujos, cobramos en línea, vendemos en los canales
              donde ya están tus clientes y alojamos todo en la nube. Una sola
              operación en lugar de siete herramientas sueltas.
            </p>
            <a className="btn btn--azul" href="#contacto">
              {CTA_NAV}
            </a>
          </div>
          <Fichas
            lado="der"
            variante="logo"
            desde={4}
            items={LOGOS.slice(4).map(imagenFicha)}
          />
        </div>
      </div>
    </section>
  );
}
