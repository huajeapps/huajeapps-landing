"use client";

import { useState } from "react";

// PROVISIONAL: the destination of "registrarse" is still an open product decision
// (see PRODUCT.md). Nothing is sent or stored until that is defined.
export function RegistroForm() {
  const [enviado, setEnviado] = useState(false);

  return (
    <form
      className="registro__form"
      onSubmit={(e) => {
        e.preventDefault();
        setEnviado(true);
      }}
    >
      <label className="campo">
        <span className="campo__nombre">Nombre de tu negocio</span>
        <input
          className="campo__input"
          name="negocio"
          type="text"
          autoComplete="organization"
          required
        />
      </label>
      <label className="campo">
        <span className="campo__nombre">Correo</span>
        <input
          className="campo__input"
          name="correo"
          type="email"
          autoComplete="email"
          required
        />
      </label>
      <button className="sello" type="submit">
        Registrarme
      </button>
      <p className="registro__estado" role="status">
        {enviado
          ? "El registro todavía está en preparación y no guardamos tus datos. Vuelve pronto."
          : ""}
      </p>
    </form>
  );
}
