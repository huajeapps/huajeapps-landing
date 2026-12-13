import type { CSSProperties } from "react";
import { RegistroForm } from "./registro-form";

// PROVISIONAL: where "Registrarme" leads is an open product decision (PRODUCT.md).
const CTA = { label: "Registrarme", href: "#registro" };

const servicios = [
  {
    cant: "1",
    concepto: "App móvil a medida",
    detalle: "Una app hecha para tu negocio, para tus clientes o para tu equipo.",
  },
  {
    cant: "1",
    concepto: "Sitio web y tienda en línea",
    detalle: "Tu página y tu tienda para que te encuentren y te compren.",
  },
  {
    cant: "1",
    concepto: "Sistema interno y automatización",
    detalle: "Los procesos de tu negocio, ordenados en un solo sistema.",
  },
];

const fila = (n: number) => ({ "--i": n }) as CSSProperties;

export default function Home() {
  return (
    <main className="mesa">
      <div className="talonario">
        {/* Original blanca */}
        <article className="hoja hoja--original" aria-labelledby="titulo">
          <header className="membrete">
            <div className="marca">
              <span className="marca__nombre">HuajeApps</span>
              <span className="marca__giro">Estudio de software</span>
            </div>
            <div className="folio">
              <span className="folio__tipo">Nota de remisión</span>
              <span className="folio__num">
                N.º <b>0001</b>
              </span>
            </div>
          </header>

          <dl className="datos">
            <div className="dato">
              <dt>Cliente</dt>
              <dd>
                <span className="tinta" style={fila(0)}>
                  tu negocio
                </span>
              </dd>
            </div>
            <div className="dato">
              <dt>Entrega</dt>
              <dd>
                <span className="tinta" style={fila(1)}>
                  hecha a tu medida
                </span>
              </dd>
            </div>
          </dl>

          <h1 id="titulo" className="titular">
            Software a la medida para que tu negocio trabaje mejor
          </h1>
          <p className="entrada">
            HuajeApps es un estudio de software. Esta es tu nota: lo que
            podemos hacer por tu negocio, renglón por renglón.
          </p>

          <table className="renglones">
            <caption className="solo-lectores">
              Servicios de HuajeApps
            </caption>
            <thead>
              <tr>
                <th scope="col">Cant.</th>
                <th scope="col">Concepto</th>
                <th scope="col">Detalle</th>
                <th scope="col" className="renglones__importe">
                  Importe
                </th>
              </tr>
            </thead>
            <tbody>
              {servicios.map((s, i) => (
                <tr key={s.concepto}>
                  <td className="renglones__cant">
                    <span className="tinta" style={fila(i + 2)}>
                      {s.cant}
                    </span>
                  </td>
                  <th scope="row" className="renglones__concepto">
                    {s.concepto}
                  </th>
                  <td className="renglones__detalle">{s.detalle}</td>
                  <td className="renglones__importe">
                    <span className="tinta" style={fila(i + 2)}>
                      a cotizar
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <th scope="row" colSpan={3}>
                  Total
                </th>
                <td className="renglones__importe">
                  <span className="tinta" style={fila(5)}>
                    lo vemos contigo
                  </span>
                </td>
              </tr>
            </tfoot>
          </table>

          <div className="cierre">
            <p className="cierre__firma">
              <span className="cierre__linea" aria-hidden="true" />
              Recibí conforme
            </p>
            <a className="sello" href={CTA.href}>
              {CTA.label}
            </a>
          </div>
        </article>

        {/* 1.ª copia amarilla */}
        <section className="hoja hoja--amarilla" aria-labelledby="trabajos">
          <div className="copia">
            <h2 id="trabajos" className="subtitulo">
              Trabajos entregados
            </h2>
            <span className="copia__tipo">1.ª copia, amarilla</span>
          </div>
          <ul className="pendientes">
            {[1, 2, 3].map((n) => (
              <li key={n} className="pendiente">
                <span className="pendiente__num">{n}</span>
                <span className="pendiente__texto">
                  <span className="tinta">Proyecto por agregar</span>
                  <small>Nombre, qué se hizo y una captura real.</small>
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* 2.ª copia rosa */}
        <section className="hoja hoja--rosa" aria-labelledby="clientes">
          <div className="copia">
            <h2 id="clientes" className="subtitulo">
              Lo que dicen los clientes
            </h2>
            <span className="copia__tipo">2.ª copia, rosa</span>
          </div>
          <blockquote className="pendiente pendiente--cita">
            <span className="tinta">Cita de un cliente real por agregar</span>
            <small>Nombre de la persona, su negocio y su frase textual.</small>
          </blockquote>

          <div className="talon" id="registro">
            <h3 className="talon__titulo">Abre tu nota</h3>
            <p className="talon__texto">
              Déjanos el nombre de tu negocio y tu correo.
            </p>
            <RegistroForm />
          </div>
        </section>
      </div>

      <footer className="imprenta">
        <p>
          Talonario HuajeApps · Del 0001 al 0100 · Original blanca · 1.ª copia
          amarilla · 2.ª copia rosa
        </p>
      </footer>
    </main>
  );
}
