import type { ReactNode } from "react";

// El CTA es solo un botón: su destino sigue sin definirse (ver PRODUCT.md).
const CTA = "Registrarme";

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

function Marca({ className }: { className?: string }) {
  return (
    <span className={`marca ${className ?? ""}`}>
      <svg
        className="marca__signo"
        viewBox="0 0 32 32"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M11 5 C6.5 7.5 6.5 24.5 11 27"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M21 5 C25.5 7.5 25.5 24.5 21 27"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M16 11.5 c2.9 0 4.6 2.3 4.6 5.1 0 3.1-2 5.4-4.6 5.4 s-4.6-2.3-4.6-5.4 c0-2.8 1.7-5.1 4.6-5.1 Z"
          fill="currentColor"
          opacity="0.9"
        />
        <path
          d="M16 11.5 V8.2"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
      <span className="marca__texto">
        Huaje<b>Apps</b>
      </span>
    </span>
  );
}

function Etiqueta({ children }: { children: ReactNode }) {
  return <span className="etiqueta">{children}</span>;
}

export default function Home() {
  return (
    <>
      <a className="saltar" href="#contenido">
        Saltar al contenido
      </a>

      <header className="nav-zona">
        <nav className="nav" aria-label="Principal">
          <a className="nav__marca" href="#inicio">
            <Marca />
          </a>
          <ul className="nav__links">
            <li>
              <a href="#servicios">Servicios</a>
            </li>
            <li>
              <a href="#proceso">Proceso</a>
            </li>
            <li>
              <a href="#nosotros">Nosotros</a>
            </li>
            <li>
              <a href="#preguntas">Preguntas</a>
            </li>
          </ul>
          <button className="btn btn--oscuro nav__cta" type="button">
            {CTA}
          </button>
        </nav>
      </header>

      <main id="contenido">
        {/* ---------- HERO ---------- */}
        <section className="hero" id="inicio">
          <div className="hero__aura" aria-hidden="true">
            <span className="aura aura--1" />
            <span className="aura aura--2" />
            <span className="aura aura--3" />
          </div>

          <div className="hero__texto">
            <Etiqueta>Estudio de software en Oaxaca</Etiqueta>
            <h1 className="hero__titulo">
              Software a la medida para que tu negocio{" "}
              <em>trabaje mejor</em>
            </h1>
            <p className="hero__bajada">
              Apps, sitios, tiendas en línea y sistemas internos. Partimos de lo
              que hoy te quita tiempo y lo convertimos en algo que tu equipo usa
              todos los días.
            </p>
            <div className="hero__acciones">
              <button className="btn btn--acento" type="button">
                {CTA}
              </button>
              <a className="btn btn--linea" href="#servicios">
                Ver servicios
              </a>
            </div>
          </div>

          <p className="hero__pie">
            <span className="punto" aria-hidden="true" />
            Respondemos en menos de 24 horas hábiles
          </p>
        </section>

        {/* ---------- CLIENTES (marcador) ---------- */}
        <section className="clientes" aria-labelledby="clientes-t">
          <h2 id="clientes-t" className="clientes__intro">
            Negocios que ya trabajan con nosotros
          </h2>
          <ul className="clientes__fila">
            {[1, 2, 3, 4, 5].map((i) => (
              <li key={i} className="clientes__hueco">
                logo de cliente
              </li>
            ))}
          </ul>
          <p className="aviso">
            Marcador de posición: aquí van los logos de clientes reales cuando
            los definas.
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
              <button className="btn btn--acento" type="button">
                {CTA}
              </button>
            </article>

            <div className="nosotros__lado">
              <article className="panel panel--claro dato">
                <h3 className="dato__titulo">Trato directo</h3>
                <p className="dato__texto">
                  Hablas con quien construye, no con un intermediario. Lo que
                  te cotizamos es lo que se entrega, al precio que acordamos.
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
            <h2 className="seccion__titulo">
              Tres formas de resolverlo
            </h2>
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
        <section className="cierre" aria-labelledby="cierre-t">
          <div className="cierre__aura" aria-hidden="true" />
          <h2 id="cierre-t" className="cierre__titulo">
            Cuéntanos qué te está quitando tiempo
          </h2>
          <p className="cierre__bajada">
            La primera conversación no cuesta nada y de ahí sale una propuesta
            concreta.
          </p>
          <button className="btn btn--acento btn--grande" type="button">
            {CTA}
          </button>
        </section>
      </main>

      <footer className="pie">
        <div className="pie__fila">
          <a className="pie__marca" href="#inicio">
            <Marca />
          </a>
          <p className="pie__giro">
            Estudio de software · Oaxaca, México
          </p>
        </div>
        <p className="pie__legal">
          © {new Date().getFullYear()} HuajeApps. Todos los derechos reservados.
        </p>
      </footer>
    </>
  );
}
