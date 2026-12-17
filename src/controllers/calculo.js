// Busca la regla con el monto mínimo más alto que el total alcanza.
export function buscarRegla(total, reglas) {
  let elegida = null;

  for (const regla of reglas) {
    const alcanza = total >= regla.monto_minimo;
    const esMayor = elegida === null || regla.monto_minimo > elegida.monto_minimo;

    if (alcanza && esMayor) {
      elegida = regla;
    }
  }

  return elegida;
}

// Suma las ventas de cada vendedor y aplica la regla al total.
// Recibe las ventas ya filtradas por fecha.
export function calcularComisiones(vendedores, ventas, reglas) {
  return vendedores.map((vendedor) => {
    const susVentas = ventas.filter((venta) => venta.vendedor_id === vendedor.id);

    let total = 0;
    for (const venta of susVentas) {
      total += venta.monto;
    }

    const regla = buscarRegla(total, reglas);
    const porcentaje = regla ? regla.porcentaje : 0;

    return {
      id: vendedor.id,
      nombre: vendedor.nombre,
      cantidadVentas: susVentas.length,
      total: Math.round(total * 100) / 100,
      porcentaje: porcentaje,
      comision: Math.round(total * porcentaje * 100) / 100,
    };
  });
}
