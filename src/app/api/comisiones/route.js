import { obtenerComisiones, ErrorValidacion } from "@/controllers/comisionController";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const desde = searchParams.get("desde");
  const hasta = searchParams.get("hasta");

  try {
    const resultados = await obtenerComisiones(desde, hasta);
    return Response.json(resultados);
  } catch (error) {
    if (error instanceof ErrorValidacion) {
      return Response.json({ error: error.message }, { status: 400 });
    }

    // El detalle queda en el servidor; el navegador solo recibe un mensaje general.
    console.error(error);
    return Response.json({ error: "No se pudo calcular. Intenta de nuevo." }, { status: 500 });
  }
}
