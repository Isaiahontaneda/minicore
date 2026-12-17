import { obtenerVendedores } from "@/models/vendedorModel";
import { obtenerVentasPorFechas } from "@/models/ventaModel";
import { obtenerReglas } from "@/models/reglaModel";
import { calcularComisiones } from "./calculo";

// Permite a la ruta distinguir un error del usuario (400) de una falla interna (500).
export class ErrorValidacion extends Error {}

function esFechaValida(texto) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(texto)) return false;

  // Si el día no existe (2025-02-31), Date lo pasa al mes siguiente
  // y el texto ya no coincide.
  const fecha = new Date(texto + "T00:00:00Z");
  return !isNaN(fecha) && fecha.toISOString().slice(0, 10) === texto;
}

function validarFechas(desde, hasta) {
  if (!desde || !hasta) {
    throw new ErrorValidacion("Debes indicar la fecha de inicio y la fecha fin.");
  }
  if (!esFechaValida(desde) || !esFechaValida(hasta)) {
    throw new ErrorValidacion("Las fechas deben ser reales y tener el formato AAAA-MM-DD.");
  }
  // Con el formato AAAA-MM-DD, comparar como texto equivale a comparar fechas
  // y evita que la zona horaria corra un día.
  if (desde > hasta) {
    throw new ErrorValidacion("La fecha de inicio no puede ser mayor que la fecha fin.");
  }
}

export async function obtenerComisiones(desde, hasta) {
  validarFechas(desde, hasta);

  const [vendedores, ventas, reglas] = await Promise.all([
    obtenerVendedores(),
    obtenerVentasPorFechas(desde, hasta),
    obtenerReglas(),
  ]);

  return calcularComisiones(vendedores, ventas, reglas);
}
