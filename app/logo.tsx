/* eslint-disable @next/next/no-img-element */

/**
 * Wordmark <huaje>apps armado por piezas.
 * Las seis imágenes comparten el mismo lienzo (1316x315), así que se apilan
 * en la misma posición y cada una entra con su propia animación.
 */

const PIEZAS = [
  { src: "/marca/bracket-left.png", clase: "logo__izq", alt: "" },
  { src: "/marca/bracket-right.png", clase: "logo__der", alt: "" },
  { src: "/marca/huaje.png", clase: "logo__huaje", alt: "" },
  { src: "/marca/seed-j.png", clase: "logo__semilla", alt: "" },
  { src: "/marca/apps.png", clase: "logo__apps", alt: "" },
];

export function Logo({
  animado = false,
  className = "",
}: {
  animado?: boolean;
  className?: string;
}) {
  if (!animado) {
    return (
      <img
        src="/marca/logo-color.png"
        alt="HuajeApps"
        width={1316}
        height={315}
        className={`logo ${className}`}
      />
    );
  }

  return (
    <span
      className={`logo logo--armado ${className}`}
      role="img"
      aria-label="HuajeApps"
    >
      {PIEZAS.map((p) => (
        <img key={p.src} src={p.src} alt={p.alt} className={p.clase} aria-hidden="true" />
      ))}
    </span>
  );
}
