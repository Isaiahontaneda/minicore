# Minicore: cálculo de comisiones con MVC en Next.js

Aplicación web que filtra las ventas por un rango de fechas y calcula la comisión de cada vendedor. El video explica cómo se estructura y se programa la solución con el patrón MVC en Next.js.

| | |
|---|---|
| Video explicativo | PENDIENTE |
| Aplicación publicada | PENDIENTE |
| Repositorio | https://github.com/Isaiahontaneda/minicore |

<!-- Al agregar la captura, quitar las marcas de comentario de esta línea:
![Resultado del cálculo](capturas/resultado.png)
-->

## Cómo funciona el cálculo

1. Se toman las ventas entre las dos fechas, incluyéndolas.
2. Se suma lo vendido por cada vendedor.
3. Se busca la regla con el monto mínimo más alto que ese total alcanza.
4. Se multiplica el total por el porcentaje de la regla.

| Total desde | Comisión |
|---|---|
| $500 | 8 % |
| $600 | 6 % |
| $800 | 10 % |
| $1000 | 15 % |

Si el total no llega a $500, no hay comisión. Las reglas están en la base de datos, así que cambiar un porcentaje no requiere tocar el código.

### Ejemplo: del 2 al 26 de junio de 2025

| Vendedor | Ventas | Total | Porcentaje | Comisión |
|---|---|---|---|---|
| Perico P | 2 | $800.00 | 10 % | $80.00 |
| Zoila B | 1 | $200.00 | 0 % | $0.00 |
| Aquiles C | 1 | $900.00 | 10 % | $90.00 |
| Johny M | 1 | $300.00 | 0 % | $0.00 |

### Decisiones sobre el enunciado

- La hoja del ejercicio indica 1.15 para la regla de 1000. La tomé como 0.15 (15 %), porque 1.15 pagaría más de lo vendido.
- La regla de 500 paga más que la de 600. La mantuve como aparece en el ejercicio.

## El patrón MVC en el proyecto

| Capa | Carpeta | Qué hace |
|---|---|---|
| Modelo | `src/models/` | Consulta los vendedores, las ventas y las reglas en Supabase |
| Vista | `src/app/page.js` y `src/app/components/` | Muestra el formulario de fechas y la tabla de resultados |
| Controlador | `src/controllers/` | Valida las fechas, pide los datos al modelo y calcula la comisión |

El recorrido de una consulta es: vista → `src/app/api/comisiones/route.js` → controlador → modelo → base de datos, y el resultado vuelve por el mismo camino.

## Base de datos

| Tabla | Campos |
|---|---|
| `vendedor` | id, nombre |
| `ventas` | id, fecha_venta, vendedor_id, monto |
| `reglas` | id, porcentaje, monto_minimo |

`ventas` se relaciona con `vendedor` mediante la llave foránea `vendedor_id`. `reglas` no tiene llave foránea: la regla depende del total vendido en el rango, que se conoce recién al calcular.

## Tecnologías

Next.js, React, Supabase (PostgreSQL) y Vercel.

## Cómo ejecutarlo

1. Clonar el repositorio e instalar las dependencias:

   ```
   git clone https://github.com/Isaiahontaneda/minicore.git
   cd minicore
   npm install
   ```

2. Crear un proyecto en Supabase y ejecutar `database/schema.sql` en el SQL Editor.
3. Copiar `.env.example` como `.env.local` y completar los datos del proyecto.
4. Ejecutar `npm run dev` y abrir http://localhost:3000.

Para correr las pruebas del cálculo: `npm test`.

## Documentación y videos

- Next.js: https://nextjs.org/docs
- React: https://react.dev
- Supabase: https://supabase.com/docs
- Video con el que aprendí: PENDIENTE

## Contacto

Isaiah Ontaneda, Ingeniería de Software, Universidad de las Américas

- isaiah.ontaneda@udla.edu.ec
- PENDIENTE (correo personal)
