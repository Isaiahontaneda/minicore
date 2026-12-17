function dinero(valor) {
  return "$" + valor.toFixed(2);
}

function porcentaje(valor) {
  // Se redondea para evitar decimales como 0.07 * 100 = 7.000000000000001.
  return Math.round(valor * 10000) / 100 + " %";
}

export default function TablaComisiones({ resultados }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Vendedor</th>
          <th>Ventas</th>
          <th>Total vendido</th>
          <th>Porcentaje</th>
          <th>Comisión</th>
        </tr>
      </thead>
      <tbody>
        {resultados.map((fila) => (
          <tr key={fila.id}>
            <td>{fila.nombre}</td>
            <td>{fila.cantidadVentas}</td>
            <td>{dinero(fila.total)}</td>
            <td>{porcentaje(fila.porcentaje)}</td>
            <td>{dinero(fila.comision)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
