"use client";

import { useEffect, useState } from "react";

// Fotos decorativas de Oaxaca. Dimensiones reales de cada archivo.
const FOTOS = [
  { src: "/fotos/oaxaca-calle.jpg", width: 1200, height: 1800 },
  { src: "/fotos/oaxaca-calenda.jpg", width: 1219, height: 1800 },
  { src: "/fotos/oaxaca-santo-domingo.jpg", width: 1200, height: 1800 },
];

const INTERVALO_MS = 4000;

// Carrusel automático con crossfade. Las fotos van apiladas en absolute, así
// que cambiar de una a otra solo toca opacity y no mueve el layout.
export function FotoRotativa() {
  const [activa, setActiva] = useState(0);

  useEffect(() => {
    const reducir = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducir.matches) return;

    const id = setInterval(() => {
      setActiva((actual) => (actual + 1) % FOTOS.length);
    }, INTERVALO_MS);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      className="foto-rotativa"
      role="img"
      aria-label="Calles y monumentos de la ciudad de Oaxaca, México"
    >
      {FOTOS.map((foto, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={foto.src}
          className="foto-rotativa__img"
          data-activa={i === activa ? "" : undefined}
          src={foto.src}
          alt=""
          width={foto.width}
          height={foto.height}
          loading={i === 0 ? "eager" : "lazy"}
          decoding="async"
        />
      ))}
    </div>
  );
}
