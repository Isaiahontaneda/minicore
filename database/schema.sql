-- 1. TABLAS
create table vendedor (
  id integer primary key,
  nombre text not null
);

create table ventas (
  id integer generated always as identity primary key,
  fecha_venta date not null,
  vendedor_id integer not null references vendedor(id),
  monto numeric(10,2) not null check (monto >= 0)
);

create table reglas (
  id integer primary key,
  porcentaje numeric(5,4) not null check (porcentaje between 0 and 1),
  monto_minimo numeric(10,2) not null unique
);

-- 2. DATOS DEL EJERCICIO
insert into vendedor (id, nombre) values
  (1, 'Perico P'),
  (2, 'Zoila B'),
  (3, 'Aquiles C'),
  (4, 'Johny M');

insert into ventas (fecha_venta, vendedor_id, monto) values
  ('2025-05-21', 1, 400),
  ('2025-05-29', 2, 600),
  ('2025-06-03', 2, 200),
  ('2025-06-09', 1, 300),
  ('2025-06-11', 3, 900),
  ('2025-06-24', 1, 500),
  ('2025-06-26', 4, 300),
  ('2025-06-30', 4, 600);

insert into reglas (id, porcentaje, monto_minimo) values
  (1, 0.06, 600),
  (2, 0.08, 500),
  (3, 0.10, 800),
  (4, 0.15, 1000);

-- 3. SEGURIDAD: la aplicación solo puede leer
alter table vendedor enable row level security;
alter table ventas enable row level security;
alter table reglas enable row level security;

grant select on vendedor, ventas, reglas to anon;

create policy "solo lectura" on vendedor for select to anon using (true);
create policy "solo lectura" on ventas for select to anon using (true);
create policy "solo lectura" on reglas for select to anon using (true);
