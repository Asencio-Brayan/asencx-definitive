"use client";

import { motion } from "framer-motion";

const ease = [0.16, 1, 0.3, 1] as const;

function useFadeUp(delay = 0) {
  return {
    initial: { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.25 },
    transition: { duration: 0.6, ease, delay },
  };
}

const solutions = [
  {
    title: "Sistema de Ventas",
    points: ["Cotizaciones y seguimiento", "Clientes y pipeline", "Reportes claros"],
  },
  {
    title: "Reservas y Agenda",
    points: ["Control por horarios", "Confirmaciones", "Historial de clientes"],
  },
  {
    title: "Inventario y Compras",
    points: ["Entradas / salidas", "Alertas de stock", "Kardex y control"],
  },
  {
    title: "Gestión y Operación",
    points: ["Roles y permisos", "Trazabilidad", "Centralización"],
  },
  {
    title: "Reportes y Indicadores",
    points: ["Ventas, caja y productos", "Rendimiento del negocio", "Decisiones con datos"],
  },
  {
    title: "Implementación a Medida",
    points: ["Por módulos", "Capacitación", "Acompañamiento real"],
  },
];

export default function Solutions() {
  return (
    <section id="soluciones" className="bg-bg">
      <div className="mx-auto max-w-7xl px-6 py-18 md:py-20">
        <motion.div {...useFadeUp(0)}>
          <p className="text-xs font-semibold tracking-wide text-muted">
            SOLUCIONES
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-text md:text-4xl">
            Sistemas que se adaptan a tu negocio, no al revés.
          </h2>
          <p className="mt-3 max-w-3xl text-muted md:text-lg">
            El objetivo no es “tener software”, sino mejorar resultados: más
            control, menos pérdida y más ventas.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {solutions.map((s, i) => (
            <motion.div
              key={s.title}
              {...useFadeUp(0.06 + i * 0.04)}
              className="rounded-2xl border border-border bg-white p-6 shadow-[0_8px_24px_rgba(2,6,23,0.06)]"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold text-text">{s.title}</h3>
                <span className="rounded-full border border-border bg-surface px-3 py-1 text-xs text-muted">
                  Módulo
                </span>
              </div>

              <ul className="mt-4 space-y-2">
                {s.points.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-sm text-muted">
                    <span className="mt-1 h-2 w-2 rounded-full bg-accent" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>

              {/* BOTÓN NEGRO */}
              <a
                href="#contacto"
                className="mt-6 inline-flex w-full items-center justify-center rounded-2xl bg-black px-4 py-3 text-sm font-bold text-white shadow-[0_14px_35px_rgba(0,0,0,0.18)] transition hover:-translate-y-0.5 hover:bg-[#111] focus:outline-none focus:ring-2 focus:ring-black/30"
              >
                Ver demo de {s.title}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
