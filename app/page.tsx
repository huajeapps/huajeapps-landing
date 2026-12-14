/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from "react";
import { cacheLife } from "next/cache";
import { FotoRotativa } from "./foto-rotativa";
import { Logo } from "./logo";
import { NavMovil } from "./nav-movil";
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
  },
  {
    n: "02",
    titulo: "Definimos el alcance",
    texto:
      "Te decimos qué se puede hacer, en qué orden y cuánto cuesta, antes de escribir una línea de código.",
  },
  {
    n: "03",
    titulo: "Construimos por partes",
    texto:
      "Entregas cada pocas semanas, para que lo veas funcionando y lo corrijamos temprano.",
  },
  {
    n: "04",
    titulo: "Lo dejamos andando",
    texto:
      "Lo ponemos en línea, te enseñamos a usarlo y te acompañamos después de la entrega.",
  },
];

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
        <section className="seccion seccion--banda" id="proceso">
          <header className="seccion__cab">
            <Etiqueta>Proceso</Etiqueta>
            <h2 className="seccion__titulo">Cómo trabajamos</h2>
            <p className="seccion__bajada">
              Cuatro pasos, sin letras chiquitas. Sabes qué sigue en cada
              momento.
            </p>
          </header>

          <ol className="proceso">
            {proceso.map((p) => (
              <li key={p.n} className="paso">
                <span className="paso__n" aria-hidden="true">
                  {p.n}
                </span>
                <h3 className="paso__titulo">{p.titulo}</h3>
                <p className="paso__texto">{p.texto}</p>
              </li>
            ))}
          </ol>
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
          <div className="cierre__aura" aria-hidden="true" />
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
