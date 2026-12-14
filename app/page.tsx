/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from "react";
import { cacheLife } from "next/cache";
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

const servicios = [
  {
    n: "01",
    titulo: "App móvil a medida",
    texto:
      "Una app hecha para tu negocio: para tus clientes, para tu equipo o para los dos. Pensada desde lo que hoy te quita tiempo.",
    chips: ["iOS y Android", "Diseño de producto", "Publicación en tiendas"],
  },
  {
    n: "02",
    titulo: "Sitio web y tienda en línea",
    texto:
      "Tu página y tu tienda, para que te encuentren y te compren. Rápidas, claras y fáciles de actualizar por ti.",
    chips: ["Sitio institucional", "Tienda en línea", "Pagos y envíos"],
  },
  {
    n: "03",
    titulo: "Sistema interno y automatización",
    texto:
      "Los procesos de tu negocio ordenados en un solo lugar, en vez de repartidos entre hojas de cálculo y WhatsApp.",
    chips: ["Inventario y ventas", "Reportes", "Integraciones"],
  },
];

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

        {/* ---------- PROYECTOS (marcador) ---------- */}
        <section className="seccion" id="proyectos">
          <header className="seccion__cab seccion__cab--centro">
            <Etiqueta>Proyectos</Etiqueta>
            <h2 className="seccion__titulo">Lo que hemos construido</h2>
          </header>

          <ul className="proyectos">
            {[1, 2, 3].map((i) => (
              <li key={i} className="proyecto">
                <span className="proyecto__lienzo">captura del proyecto</span>
                <h3 className="proyecto__titulo">Nombre del proyecto {i}</h3>
                <p className="proyecto__texto">
                  Qué necesitaba el cliente y qué se construyó.
                </p>
              </li>
            ))}
          </ul>
          <p className="aviso aviso--centro">
            Marcador de posición: aquí van tus proyectos reales con su captura.
          </p>
        </section>

        {/* ---------- NOSOTROS ---------- */}
        <section className="seccion" id="nosotros">
          <header className="seccion__cab">
            <Etiqueta>Nosotros</Etiqueta>
            <h2 className="seccion__titulo">
              Un estudio chico que entiende negocios chicos
            </h2>
          </header>

          <div className="nosotros">
            <article className="panel panel--oscuro nosotros__principal">
              <div className="panel__aura" aria-hidden="true" />
              <p className="panel__lugar">
                <span className="punto" aria-hidden="true" />
                Basados en Oaxaca, México
              </p>
              <p className="nosotros__frase">
                La mayoría de las pymes no necesitan más aplicaciones. Necesitan
                que las que ya usan dejen de estar desconectadas.
              </p>
              <button className="btn btn--verde" type="button">
                {CTA_NAV}
                <Flecha />
              </button>
            </article>

            <div className="nosotros__lado">
              <article className="panel panel--claro dato">
                <h3 className="dato__titulo">Trato directo</h3>
                <p className="dato__texto">
                  Hablas con quien construye, no con un intermediario. Lo que te
                  cotizamos es lo que se entrega, al precio que acordamos.
                </p>
              </article>
              <article className="panel panel--claro">
                <p className="cita">
                  Espacio para un testimonio real de un cliente, con su nombre y
                  su negocio.
                </p>
                <p className="cita__autor">
                  <span className="cita__avatar" aria-hidden="true" />
                  Nombre del cliente · Su negocio
                </p>
                <p className="aviso aviso--chico">Marcador de posición</p>
              </article>
            </div>
          </div>
        </section>

        {/* ---------- SERVICIOS ---------- */}
        <section className="seccion" id="servicios">
          <header className="seccion__cab">
            <Etiqueta>Servicios</Etiqueta>
            <h2 className="seccion__titulo">Tres formas de resolverlo</h2>
            <p className="seccion__bajada">
              No vendemos paquetes cerrados. Empezamos por el problema y de ahí
              sale lo que hay que construir.
            </p>
          </header>

          <ul className="servicios">
            {servicios.map((s) => (
              <li key={s.n}>
                <article className="panel panel--oscuro servicio">
                  <span className="servicio__n" aria-hidden="true">
                    {s.n}
                  </span>
                  <h3 className="servicio__titulo">{s.titulo}</h3>
                  <p className="servicio__texto">{s.texto}</p>
                  <ul className="chips">
                    {s.chips.map((c) => (
                      <li key={c} className="chip">
                        {c}
                      </li>
                    ))}
                  </ul>
                </article>
              </li>
            ))}
          </ul>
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
