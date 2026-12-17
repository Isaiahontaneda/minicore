import { obtenerCliente } from "@/lib/supabaseClient";

export async function obtenerVentasPorFechas(desde, hasta) {
  const { data, error } = await obtenerCliente()
    .from("ventas")
    .select("vendedor_id, monto")
    .gte("fecha_venta", desde)
    .lte("fecha_venta", hasta);

  if (error) throw error;

  // Supabase devuelve los numeric como texto.
  return data.map((venta) => ({
    vendedor_id: venta.vendedor_id,
    monto: Number(venta.monto),
  }));
}
