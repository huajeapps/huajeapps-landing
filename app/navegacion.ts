// Datos de la barra de navegación, compartidos entre la barra de escritorio
// (page.tsx, server component) y el menú móvil (nav-movil.tsx, client component).

// El destino del CTA sigue sin definirse (ver PRODUCT.md).
export const CTA_NAV = "Cotiza tu proyecto";

export const navegacion = [
  { texto: "Inicio", ancla: "#inicio" },
  { texto: "Nosotros", ancla: "#nosotros" },
  { texto: "Servicios", ancla: "#servicios" },
  { texto: "Proyectos", ancla: "#proyectos" },
  { texto: "Contacto", ancla: "#contacto" },
];
