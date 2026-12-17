import test from "node:test";
import assert from "node:assert/strict";
import { buscarRegla, calcularComisiones } from "./calculo.js";

const vendedores = [
  { id: 1, nombre: "Perico P" },
  { id: 2, nombre: "Zoila B" },
  { id: 3, nombre: "Aquiles C" },
  { id: 4, nombre: "Johny M" },
];

const reglas = [
  { id: 1, porcentaje: 0.06, monto_minimo: 600 },
  { id: 2, porcentaje: 0.08, monto_minimo: 500 },
  { id: 3, porcentaje: 0.1, monto_minimo: 800 },
  { id: 4, porcentaje: 0.15, monto_minimo: 1000 },
];

test("ejemplo del profesor: del 2 al 26 de junio de 2025", () => {
  const ventas = [
    { vendedor_id: 2, monto: 200 },
    { vendedor_id: 1, monto: 300 },
    { vendedor_id: 3, monto: 900 },
    { vendedor_id: 1, monto: 500 },
    { vendedor_id: 4, monto: 300 },
  ];

  const comisiones = calcularComisiones(vendedores, ventas, reglas).map((v) => v.comision);

  assert.deepEqual(comisiones, [80, 0, 90, 0]);
});

test("la regla cambia justo en cada monto mínimo", () => {
  const porcentaje = (total) => buscarRegla(total, reglas)?.porcentaje ?? 0;

  assert.equal(porcentaje(499.99), 0);
  assert.equal(porcentaje(500), 0.08);
  assert.equal(porcentaje(600), 0.06);
  assert.equal(porcentaje(800), 0.1);
  assert.equal(porcentaje(1000), 0.15);
});

test("sin ventas, la comisión es 0 para todos", () => {
  const comisiones = calcularComisiones(vendedores, [], reglas).map((v) => v.comision);

  assert.deepEqual(comisiones, [0, 0, 0, 0]);
});
