import { obtenerCliente } from "@/lib/supabaseClient";

export async function obtenerReglas() {
  const { data, error } = await obtenerCliente()
    .from("reglas")
    .select("porcentaje, monto_minimo");

  if (error) throw error;

  // Supabase devuelve los numeric como texto.
  return data.map((regla) => ({
    porcentaje: Number(regla.porcentaje),
    monto_minimo: Number(regla.monto_minimo),
  }));
}
