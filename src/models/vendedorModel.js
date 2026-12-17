import { obtenerCliente } from "@/lib/supabaseClient";

export async function obtenerVendedores() {
  const { data, error } = await obtenerCliente()
    .from("vendedor")
    .select("id, nombre")
    .order("id");

  if (error) throw error;

  return data;
}
