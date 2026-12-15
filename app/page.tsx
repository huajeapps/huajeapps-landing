/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from "react";
import { cacheLife } from "next/cache";
import { FotoRotativa } from "./foto-rotativa";
import { Logo } from "./logo";
import { NavMovil } from "./nav-movil";
import { ProcesoCarrusel } from "./proceso-carrusel";
import { TransicionProcesos } from "./transicion-procesos";
import { CTA_NAV, navegacion } from "./navegacion";

// Año del copyright. Con Cache Components no se puede leer la fecha al
// prerenderizar; se cachea (el valor solo cambia una vez al año).
async function obtenerAnio() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

// Los CTA son solo botones: su destino sigue sin definirse (ver PRODUCT.md).
const CTA_SECUNDARIO = "Cuéntanos sobre tu empresa o proyecto";

const fichas = [
  {
    clase: "arte__ficha--codigo",
    tono: "verde",
    icono: <path d="m9 17-5-5 5-5M15 7l5 5-5 5" />,
  },
  {
    clase: "arte__ficha--grafica",
    tono: "azul",
    icono: <path d="M5 19V11M12 19V5M19 19v-5" />,
  },
  {
    clase: "arte__ficha--nodos",
    tono: "verde",
    icono: (
      <>
        <circle cx="6" cy="18" r="2.6" />
        <circle cx="18" cy="18" r="2.6" />
        <circle cx="12" cy="6" r="2.6" />
        <path d="M10.6 8.2 7.4 15.8M13.4 8.2l3.2 7.6" />
      </>
    ),
  },
  {
    clase: "arte__ficha--grid",
    tono: "azul",
    icono: (
      <>
        <rect x="4" y="4" width="7" height="7" rx="2" />
        <rect x="13" y="4" width="7" height="7" rx="2" />
        <rect x="4" y="13" width="7" height="7" rx="2" />
        <rect x="13" y="13" width="7" height="7" rx="2" />
      </>
    ),
  },
  {
    clase: "arte__ficha--chat",
    tono: "verde",
    icono: (
      <path d="M20 14.5a2.5 2.5 0 0 1-2.5 2.5H9l-4 3.5v-14A2.5 2.5 0 0 1 7.5 4h10A2.5 2.5 0 0 1 20 6.5Z" />
    ),
  },
];

const capacidades = {
  izquierda: [
    {
      titulo: "Desarrollo a la medida",
      texto:
        "Creamos aplicaciones, sistemas y plataformas web que se adaptan a las necesidades de tu proyecto.",
      icono: <IconoCodigo />,
    },
    {
      titulo: "Automatización con n8n",
      texto:
        "Diseñamos flujos de trabajo inteligentes que conectan tus herramientas, eliminan tareas repetitivas y ahorran tiempo.",
      icono: <IconoNodos />,
    },
    {
      titulo: "Gestión y análisis de datos",
      texto:
        "Organizamos, procesamos y visualizamos tus datos para que tomes mejores decisiones.",
      icono: <IconoDatos />,
    },
  ],
  derecha: [
    {
      titulo: "Diseño de experiencias (UX/UI)",
      texto:
        "Diseñamos interfaces claras, funcionales y accesibles, pensadas en las personas que las usan.",
      icono: <IconoVentana />,
    },
    {
      titulo: "Seguridad y confianza",
      texto:
        "Implementamos buenas prácticas de seguridad, control de accesos y protección de datos en cada solución.",
      icono: <IconoEscudo />,
    },
    {
      titulo: "Integraciones",
      texto:
        "Conectamos tus sistemas y herramientas favoritas (CRMs, ERPs, APIs y más) para que todo funcione en conjunto.",
      icono: <IconoCapas />,
    },
  ],
};

const proceso = [
  {
    n: "01",
    titulo: "Entendemos tu negocio",
    texto:
      "Una conversación para ver cómo trabajas hoy y dónde se te va el tiempo. Sin tecnicismos.",
    pildora: "1 A 3 DÍAS",
    icono: <IconoLupa />,
  },
  {
    n: "02",
    titulo: "Definimos el alcance",
    texto:
      "Te decimos qué se puede hacer, en qué orden y cuánto cuesta, antes de escribir una línea de código.",
    pildora: "3 A 5 DÍAS",
    icono: <IconoDocumento />,
  },
  {
    n: "03",
    titulo: "Construimos por partes",
    texto:
      "Entregas cada pocas semanas, para que lo veas funcionando y lo corrijamos temprano.",
    pildora: "SEGÚN ALCANCE",
    icono: <IconoBloques />,
  },
  {
    n: "04",
    titulo: "Lo dejamos andando",
    texto:
      "Lo ponemos en línea, te enseñamos a usarlo y te acompañamos después de la entrega.",
    pildora: "1 SEMANA",
    icono: <IconoCohete />,
  },
];

// Logos de public/clientes/. El alt sale del nombre del archivo; si alguno no
// es el nombre real del negocio, se corrige aquí.
const clientes = [
  { nombre: "Akualina", src: "/clientes/akualina.png" },
  { nombre: "Casa Lula", src: "/clientes/casa-lula.png" },
  { nombre: "Fera", src: "/clientes/fera.png" },
  { nombre: "AM", src: "/clientes/am.png" },
  { nombre: "Emblema floral", src: "/clientes/emblema-floral.png" },
  { nombre: "Mano musical", src: "/clientes/mano-musical.png" },
];

// Cuántas veces se repite el conjunto en cada mitad de la cinta.
const REPETICIONES_CLIENTES = 2;

const preguntas = [
  {
    p: "¿Cuánto cuesta un proyecto?",
    r: "Depende del alcance. Después de la primera conversación te entregamos una cotización con el precio cerrado y las fechas, para que decidas sin sorpresas.",
  },
  {
    p: "¿Cuánto tarda?",
    r: "Un sitio o una tienda suele tomar de tres a seis semanas. Una app o un sistema interno, de dos a cuatro meses, según lo que necesite.",
  },
  {
    p: "No sé nada de tecnología, ¿eso es un problema?",
    r: "No. La mayoría de nuestros clientes no son técnicos. Nuestro trabajo es traducir lo que tu negocio necesita y explicarte cada decisión en palabras normales.",
  },
  {
    p: "¿Qué pasa después de la entrega?",
    r: "El proyecto queda a tu nombre, con sus accesos y su código. Si quieres que le demos mantenimiento o que lo sigamos creciendo, lo acordamos aparte.",
  },
  {
    p: "¿Trabajan fuera de Oaxaca?",
    r: "Sí. Somos de Oaxaca y aquí atendemos presencial, pero trabajamos a distancia con negocios de cualquier parte.",
  },
];

function Etiqueta({ children }: { children: ReactNode }) {
  return <span className="etiqueta">{children}</span>;
}

function IconoSvg({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function IconoCodigo() {
  return (
    <IconoSvg>
      <path d="m8 7-5 5 5 5" />
      <path d="m16 7 5 5-5 5" />
      <path d="m13.5 5-3 14" />
    </IconoSvg>
  );
}

function IconoNodos() {
  return (
    <IconoSvg>
      <circle cx="6" cy="6" r="2.5" />
      <circle cx="18" cy="12" r="2.5" />
      <circle cx="6" cy="18" r="2.5" />
      <path d="M8.3 7.1 15.7 10.9" />
      <path d="M8.3 16.9 15.7 13.1" />
    </IconoSvg>
  );
}

function IconoDatos() {
  return (
    <IconoSvg>
      <ellipse cx="12" cy="5.5" rx="7" ry="2.8" />
      <path d="M5 5.5v13c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8v-13" />
      <path d="M5 12c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8" />
    </IconoSvg>
  );
}

function IconoVentana() {
  return (
    <IconoSvg>
      <rect x="3" y="4" width="18" height="16" rx="2.5" />
      <path d="M9.5 4v16" />
      <path d="M6 8h.01M6 11h.01" />
    </IconoSvg>
  );
}

function IconoEscudo() {
  return (
    <IconoSvg>
      <path d="M12 3 4.5 6v5.5c0 4.5 3.1 8 7.5 9.5 4.4-1.5 7.5-5 7.5-9.5V6L12 3Z" />
      <path d="m9 12 2.2 2.2L15.5 10" />
    </IconoSvg>
  );
}

function IconoCapas() {
  return (
    <IconoSvg>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12.5 9 5 9-5" />
      <path d="m3 17 9 5 9-5" />
    </IconoSvg>
  );
}

function IconoLupa() {
  return (
    <IconoSvg>
      <circle cx="11" cy="11" r="7" />
      <path d="m20.5 20.5-4.6-4.6" />
    </IconoSvg>
  );
}

function IconoDocumento() {
  return (
    <IconoSvg>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" />
      <path d="M14 3v5h5" />
      <path d="M9 13h6M9 17h6" />
    </IconoSvg>
  );
}

function IconoBloques() {
  return (
    <IconoSvg>
      <rect x="8" y="3.5" width="8" height="6.5" rx="1.4" />
      <rect x="3" y="14" width="8" height="6.5" rx="1.4" />
      <rect x="13" y="14" width="8" height="6.5" rx="1.4" />
    </IconoSvg>
  );
}

function IconoCohete() {
  return (
    <IconoSvg>
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09Z" />
      <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2Z" />
      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
      <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
    </IconoSvg>
  );
}

function IconoLinkedin() {
  return (
    <IconoSvg>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 10.5V16M8 7.6h.01M12 16v-5.5M12 13a2.5 2.5 0 0 1 5 0v3" />
    </IconoSvg>
  );
}

function IconoGithub() {
  return (
    <IconoSvg>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </IconoSvg>
  );
}

// Marcadores: todavía no hay enlaces reales. Cuando los haya, pasan a <a>.
function Redes({ redes }: { redes: ReactNode[] }) {
  return (
    <>
      {redes.map((icono, i) => (
        <span key={i} className="integrante__red" aria-hidden="true">
          {icono}
        </span>
      ))}
    </>
  );
}

function IconoPin() {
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
      <path d="M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11Z" />
      <circle cx="12" cy="10" r="2.6" />
    </svg>
  );
}

function IconoTienda() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 9.5 5.6 4h12.8L20 9.5" />
      <path d="M4 9.5a2.67 2.67 0 0 0 5.33 0 2.67 2.67 0 0 0 5.34 0 2.67 2.67 0 0 0 5.33 0" />
      <path d="M5.5 12.5V20h13v-7.5" />
      <path d="M10 20v-4.5h4V20" />
    </svg>
  );
}

function Flecha() {
  return (
    <svg
      className="flecha"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export default async function Home() {
  const anio = await obtenerAnio();

  return (
    <>
      <a className="saltar" href="#contenido">
        Saltar al contenido
      </a>

      <header className="nav-zona">
        <nav className="nav" aria-label="Principal">
          <a className="nav__marca" href="#inicio" aria-label="HuajeApps, inicio">
            <Logo animado />
          </a>
          <ul className="nav__links">
            {navegacion.map((l, i) => (
              <li key={l.ancla}>
                <a href={l.ancla} className={i === 0 ? "es-actual" : undefined}>
                  {l.texto}
                </a>
              </li>
            ))}
          </ul>
          <button className="btn btn--azul nav__cta" type="button">
            {CTA_NAV}
          </button>
          <NavMovil />
        </nav>
      </header>

      <main id="contenido">
        {/* ---------- HERO ---------- */}
        <section className="hero" id="inicio">
          <div className="hero__fondo" aria-hidden="true">
            <span className="aura aura--1" />
            <span className="aura aura--2" />
            <span className="aura aura--3" />
          </div>

          <div className="hero__centro">
            <span className="sello">
              <img src="/marca/isotipo.svg" alt="" className="sello__signo" />
              <span className="sello__raya" aria-hidden="true" />
              <span className="sello__texto">Desarrollo de software</span>
            </span>

            <div className="hero__titular">
              <h1 className="hero__titulo">
                Facilitamos tus procesos con la mejor tecnología
              </h1>

              <div className="arte" aria-hidden="true">
                <span className="arte__pastilla" />
                {fichas.map((f) => (
                  <span key={f.clase} className={`arte__ficha ${f.clase} es-${f.tono}`}>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      {f.icono}
                    </svg>
                  </span>
                ))}
              </div>
            </div>

            <p className="hero__bajada">
              Creamos aplicaciones y sistemas a medida para simplificar la
              administración de tu empresa.
            </p>

            <div className="hero__acciones">
              <a className="btn btn--verde" href="#servicios">
                Conoce nuestras apps
                <Flecha />
              </a>
              <button className="btn btn--linea" type="button">
                {CTA_SECUNDARIO}
              </button>
            </div>
          </div>
        </section>

        {/* ---------- NOSOTROS ---------- */}
        <section className="seccion" id="nosotros">
          <div className="nosotros">
            <div className="nosotros__fila nosotros__fila--intro">
              <header>
                <Etiqueta>Sobre nosotros</Etiqueta>
                <h2 className="seccion__titulo">
                  Una empresa 100%{" "}
                  <span className="nosotros__acento">oaxaqueña</span>
                </h2>
              </header>
              <p className="nosotros__intro">
                En HuajeApps desarrollamos soluciones digitales a la medida, con
                raíces en Oaxaca y el compromiso de impulsar el crecimiento de
                negocios, academias y proyectos culturales.
              </p>
            </div>

            <div className="nosotros__fila">
              <figure className="foto-tarjeta">
                <FotoRotativa />
                <span className="foto-tarjeta__lugar">
                  <IconoPin />
                  Oaxaca, México
                </span>
              </figure>

              <div className="nosotros__lado">
                <article className="panel panel--claro cifra">
                  <div className="cifra__fila">
                    <span className="cifra__icono" aria-hidden="true">
                      <IconoTienda />
                    </span>
                    <span className="cifra__numero">5+</span>
                    <p className="cifra__dato">
                      Empresas y proyectos han confiado en nosotros.
                    </p>
                  </div>
                  <p className="cifra__texto">
                    Queremos que las empresas de nuestros clientes no se
                    atasquen en ningún proceso, sino que avancen, crezcan y
                    alcancen sus objetivos con tecnología útil y cercana.
                  </p>
                </article>

                <article className="panel panel--claro testimonio">
                  <span className="testimonio__avatar" aria-hidden="true" />
                  <div className="testimonio__cuerpo">
                    <blockquote className="testimonio__cita">
                      Aquí va la opinión de un cliente real sobre su experiencia
                      trabajando con HuajeApps.
                    </blockquote>
                    <p className="testimonio__autor">— Cliente Satisfecho</p>
                    <p className="aviso aviso--chico">Marcador de posición</p>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- PROCESO ---------- */}
        <section className="seccion seccion--proceso" id="proceso">
          <ProcesoCarrusel
            etiqueta={<Etiqueta>Proceso</Etiqueta>}
            pasos={proceso}
          />
        </section>

        {/* ---------- DIGITALIZACIÓN ---------- */}
        <TransicionProcesos />

        {/* ---------- EQUIPO ---------- */}
        <section className="equipo" id="equipo" aria-labelledby="equipo-t">
          <span className="equipo__luz" aria-hidden="true" />

          <header className="equipo__cab">
            <span className="equipo__pildora">Nuestro equipo</span>
            <h2 className="equipo__titulo" id="equipo-t">
              <span className="equipo__linea">Las personas detrás</span>{" "}
              <span className="equipo__linea">de cada proyecto</span>
            </h2>
          </header>

          <ul className="equipo__rejilla">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <li key={n} className="integrante">
                <img
                  className="integrante__foto"
                  src={`/equipo/persona-${((n - 1) % 5) + 1}.png`}
                  alt=""
                  width={800}
                  height={1000}
                  loading="lazy"
                />
                <div className="integrante__pie">
                  <div className="integrante__datos">
                    <p className="integrante__nombre">Nombre del integrante</p>
                    <p className="integrante__rol">Rol en el equipo</p>
                  </div>
                  <div className="integrante__redes">
                    <Redes
                      redes={[
                        <IconoLinkedin key="in" />,
                        <IconoGithub key="gh" />,
                      ]}
                    />
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <p className="aviso equipo__aviso">
            Marcador de posición: fotos, nombres y roles del equipo
          </p>
        </section>

        {/* ---------- CLIENTES ---------- */}
        <section className="seccion clientes" id="clientes">
          <header className="seccion__cab seccion__cab--centro">
            <Etiqueta>Clientes</Etiqueta>
            <h2 className="seccion__titulo">Negocios que ya confiaron en nosotros</h2>
          </header>

          {/* Los corchetes de la marca contienen la cinta de logos. */}
          <div className="clientes__fila">
            <span className="clientes__corchete" aria-hidden="true">
              &lt;
            </span>
            <div className="clientes__ventana">
              {/* La cinta repite el conjunto dos veces (mitades idénticas) y
                  cada mitad lo repite lo suficiente para ser más ancha que la
                  ventana: así translateX(-50%) cierra el ciclo sin salto. */}
              <ul className="clientes__cinta">
                {Array.from({ length: 2 * REPETICIONES_CLIENTES }).flatMap(
                  (_, vuelta) =>
                    clientes.map((c) => (
                      <li
                        key={`${vuelta}-${c.src}`}
                        className="clientes__logo"
                        aria-hidden={vuelta > 0 ? true : undefined}
                      >
                        <img
                          src={c.src}
                          alt={c.nombre}
                          width={320}
                          height={320}
                        />
                      </li>
                    )),
                )}
              </ul>
            </div>
            <span className="clientes__corchete" aria-hidden="true">
              &gt;
            </span>
          </div>
        </section>

        {/* ---------- SERVICIOS ---------- */}
        <section className="seccion" id="servicios">
          <header className="seccion__cab seccion__cab--centro">
            <Etiqueta>Servicios</Etiqueta>
            <h2 className="seccion__titulo">Lo que hacemos</h2>
          </header>

          <div className="hub">
            <ul className="hub__col hub__col--izquierda">
              {capacidades.izquierda.map((c) => (
                <li key={c.titulo} className="hub__item">
                  <article className="panel panel--claro hub__tarjeta">
                    <span className="hub__icono" aria-hidden="true">
                      {c.icono}
                    </span>
                    <h3 className="hub__titulo">{c.titulo}</h3>
                    <p className="hub__texto">{c.texto}</p>
                  </article>
                </li>
              ))}
            </ul>

            <div className="hub__nucleo" aria-hidden="true">
              <img
                className="hub__isotipo"
                src="/marca/isotipo.svg"
                alt=""
                width={512}
                height={512}
              />
            </div>

            <ul className="hub__col hub__col--derecha">
              {capacidades.derecha.map((c) => (
                <li key={c.titulo} className="hub__item">
                  <article className="panel panel--claro hub__tarjeta">
                    <span className="hub__icono" aria-hidden="true">
                      {c.icono}
                    </span>
                    <h3 className="hub__titulo">{c.titulo}</h3>
                    <p className="hub__texto">{c.texto}</p>
                  </article>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- PREGUNTAS ---------- */}
        <section className="seccion" id="preguntas">
          <header className="seccion__cab">
            <Etiqueta>Preguntas</Etiqueta>
            <h2 className="seccion__titulo">Lo que casi siempre nos preguntan</h2>
          </header>

          <div className="faq">
            {preguntas.map((q, i) => (
              <details className="faq__item" key={q.p} name="faq" open={i === 0}>
                <summary className="faq__p">
                  {q.p}
                  <span className="faq__signo" aria-hidden="true" />
                </summary>
                <div className="faq__r">
                  <p>{q.r}</p>
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* ---------- CIERRE ---------- */}
        <section className="cierre" id="contacto" aria-labelledby="cierre-t">
          <h2 id="cierre-t" className="cierre__titulo">
            Cuéntanos qué te está quitando tiempo
          </h2>
          <p className="cierre__bajada">
            La primera conversación no cuesta nada y de ahí sale una propuesta
            concreta.
          </p>
          <button className="btn btn--verde btn--grande" type="button">
            {CTA_NAV}
            <Flecha />
          </button>
        </section>
      </main>

      <footer className="pie">
        <div className="pie__fila">
          <a className="pie__marca" href="#inicio" aria-label="HuajeApps, inicio">
            <Logo />
          </a>
          <p className="pie__giro">Desarrollo de software · Oaxaca, México</p>
        </div>
        <p className="pie__legal">
          © {anio} HuajeApps. Todos los derechos reservados.
        </p>
      </footer>
    </>
  );
}
