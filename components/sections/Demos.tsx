"use client";

import { motion } from "framer-motion";

const ease = [0.16, 1, 0.3, 1] as const;

function fade(delay = 0) {
  return {
    initial: { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.25 },
    transition: { duration: 0.6, ease, delay },
  };
}

const demos = [
  {
    title: "Restaurantes y cafeterías",
    desc: "Reservas, pedidos, control de caja y reportes rápidos.",
    bullets: ["Agenda y mesas", "Ventas y caja", "Inventario básico"],
  },
  {
    title: "Retail y minimarkets",
    desc: "Ventas ágiles, stock real y control por movimiento.",
    bullets: ["POS / ventas", "Kardex / stock", "Alertas de reposición"],
  },
  {
    title: "Servicios y reservas",
    desc: "Agenda ordenada, confirmaciones y control de atención.",
    bullets: ["Agenda por horarios", "Clientes e historial", "Recordatorios"],
  },
];

export default function Demos() {
  return (
    <section id="demos" className="bg-bg">
      <div className="mx-auto max-w-7xl px-6 py-18 md:py-20">
        <motion.div {...fade(0)}>
          <p className="text-xs font-semibold tracking-wide text-muted">
            DEMOS POR RUBRO
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-text md:text-4xl">
            Ejemplos listos para mostrar resultados.
          </h2>
          <p className="mt-3 max-w-3xl text-muted md:text-lg">
            Si aún no tienes un sistema, empezamos con una demo adaptada a tu
            rubro y la convertimos en tu solución real.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {demos.map((d, i) => (
            <motion.div
              key={d.title}
              {...fade(0.08 + i * 0.05)}
              className="rounded-2xl border border-border bg-white p-6 shadow-[0_8px_24px_rgba(2,6,23,0.06)]"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-base font-semibold text-text">
                    {d.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {d.desc}
                  </p>
                </div>
                <span className="rounded-full border border-border bg-surface px-3 py-1 text-xs text-muted">
                  Demo
                </span>
              </div>

              <ul className="mt-4 space-y-2">
                {d.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-sm text-muted">
                    <span className="mt-1 h-2 w-2 rounded-full bg-accent" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contacto"
                className="mt-6 inline-flex w-full items-center justify-center rounded-2xl bg-brand px-4 py-3 text-sm font-medium text-black shadow-soft hover:bg-brand2 transition"
              >
                Quiero una demo de este rubro
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
