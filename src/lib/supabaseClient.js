import { createClient } from "@supabase/supabase-js";

// Sin el prefijo NEXT_PUBLIC_, las claves solo existen en el servidor.
// El cliente se crea al usarlo, no al importar el archivo, para que
// "npm run build" funcione aunque las variables no estén definidas.
export function obtenerCliente() {
  return createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);
}
