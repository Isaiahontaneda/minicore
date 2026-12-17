"use client";

import { useState } from "react";
import TablaComisiones from "./components/TablaComisiones";

export default function Pagina() {
  const [desde, setDesde] = useState("2025-06-02");
  const [hasta, setHasta] = useState("2025-06-26");
  const [resultados, setResultados] = useState(null);
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  async function calcular(evento) {
    evento.preventDefault();
    setCargando(true);
    setError("");
    setResultados(null);

    try {
      const respuesta = await fetch(`/api/comisiones?desde=${desde}&hasta=${hasta}`);
      const datos = await respuesta.json();

      if (respuesta.ok) {
        setResultados(datos);
      } else {
        setError(datos.error);
      }
    } catch {
      setError("No hay conexión con el servidor. Intenta de nuevo.");
    } finally {
      setCargando(false);
    }
  }

  return (
    <main>
      <h1>Cálculo de comisiones</h1>

      <form onSubmit={calcular}>
        <label>
          Fecha de inicio
          <input type="date" value={desde} onChange={(e) => setDesde(e.target.value)} />
        </label>

        <label>
          Fecha fin
          <input type="date" value={hasta} onChange={(e) => setHasta(e.target.value)} />
        </label>

        <button type="submit" disabled={cargando}>
          {cargando ? "Calculando..." : "Calcular"}
        </button>
      </form>

      {error && <p className="error">{error}</p>}
      {resultados && <TablaComisiones resultados={resultados} />}
    </main>
  );
}
