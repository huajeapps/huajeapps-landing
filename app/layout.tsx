import type { Metadata } from "next";
import { Big_Shoulders, Hanken_Grotesk, Kalam } from "next/font/google";
import "./globals.css";

const display = Big_Shoulders({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["700", "800"],
});

const body = Hanken_Grotesk({
  variable: "--font-body",
  subsets: ["latin"],
});

const hand = Kalam({
  variable: "--font-hand",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "HuajeApps | Software a la medida para tu negocio",
  description:
    "HuajeApps es un estudio de software. Hacemos apps móviles, sitios web y tiendas en línea, y sistemas internos a la medida de tu negocio.",
};

// Direction contract. Emitted as a real HTML comment so it survives the build.
const DIRECTION_CONTRACT = `<!--
THESIS: The page is a nota de remisión being filled in for the visitor's own business. It refuses the agency hero plus three icon cards.
OWN-WORLD: White bond original with yellow and pink carbon copies; print-ink navy rules, red numbering-machine folio and rubber stamp, ballpoint-blue handwriting (Kalam); Big Shoulders caps, Hanken Grotesk body.
STORY: A PyME owner reads one document: what HuajeApps builds (app, sitio y tienda, sistema), priced "a cotizar", and closes it by registering.
FIRST VIEWPORT: Printed membrete (wordmark left, NOTA DE REMISIÓN and red folio right), handwritten Cliente line, huge condensed caps H1, services as table rows, red stamp CTA at the foot of the first sheet.
FORM: Talonario de remisiones, candidate 1 of 7 (IMPECCABLE PICK), seed key 1fd56c42.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
-->`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${display.variable} ${body.variable} ${hand.variable}`}
    >
      <body>
        <div hidden dangerouslySetInnerHTML={{ __html: DIRECTION_CONTRACT }} />
        {children}
      </body>
    </html>
  );
}
