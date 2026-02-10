"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const ease = [0.16, 1, 0.3, 1] as const;

type DemoKey = "ventas" | "reservas" | "inventario" | "gestion";

const demos: Record<
  DemoKey,
  {
    label: string;
    tagline: string;
    bullets: string[];
    kpis: { label: string; value: string; hint: string }[];
    rows: { label: string; value: string }[];
    note: { title: string; desc: string };
  }
> = {
  ventas: {
    label: "Ventas",
    tagline: "Cotiza, da seguimiento y cierra con control.",
    bullets: ["Pipeline de clientes", "Cotizaciones y estados", "Ventas del día y caja"],
    kpis: [
      { label: "Ventas hoy", value: "$ 2,450", hint: "actualizado en tiempo real" },
      { label: "Cotizaciones", value: "18", hint: "en seguimiento" },
      { label: "Tickets", value: "42", hint: "procesados" },
    ],
    rows: [
      { label: "Cotización #1842 — Pendiente", value: "Enviado" },
      { label: "Cliente: Ferretería San Luis", value: "Llamar hoy" },
      { label: "Caja / Movimientos", value: "OK" },
      { label: "Resumen de ventas", value: "Ver reporte" },
    ],
    note: { title: "Menos improvisación.", desc: "Tu equipo sigue un proceso. Tú ves resultados." },
  },
  reservas: {
    label: "Reservas",
    tagline: "Agenda ordenada, confirmaciones y menos no-shows.",
    bullets: ["Horarios y capacidad", "Confirmaciones automáticas", "Historial del cliente"],
    kpis: [
      { label: "Reservas", value: "26", hint: "para hoy" },
      { label: "Confirmadas", value: "19", hint: "por WhatsApp" },
      { label: "No-shows", value: "2", hint: "controlado" },
    ],
    rows: [
      { label: "12:30 — Mesa 4", value: "Confirmada" },
      { label: "14:00 — Corte + Barba", value: "Pendiente" },
      { label: "16:00 — Sala 2", value: "Confirmada" },
      { label: "Lista de espera", value: "3 clientes" },
    ],
    note: { title: "Todo en un solo lugar.", desc: "Sin doble reserva. Sin caos." },
  },
  inventario: {
    label: "Inventario",
    tagline: "Entradas / salidas, alertas y compras a tiempo.",
    bullets: ["Stock crítico", "Kardex y movimientos", "Compras sugeridas"],
    kpis: [
      { label: "Productos", value: "312", hint: "registrados" },
      { label: "Stock crítico", value: "6", hint: "alertas activas" },
      { label: "Compras", value: "4", hint: "sugeridas" },
    ],
    rows: [
      { label: "Arroz 5kg", value: "Crítico" },
      { label: "Botellas 500ml", value: "OK" },
      { label: "Aceite 1L", value: "Bajo" },
      { label: "Kardex", value: "Ver movimientos" },
    ],
    note: { title: "Evita quiebres.", desc: "Compras con datos, no “a ojo”." },
  },
  gestion: {
    label: "Gestión",
    tagline: "Indicadores claros para decidir rápido.",
    bullets: ["Reportes y KPIs", "Roles y permisos", "Trazabilidad"],
    kpis: [
      { label: "Margen", value: "28%", hint: "promedio" },
      { label: "Tiempo ahorrado", value: "35%", hint: "en operación" },
      { label: "Incidencias", value: "0", hint: "sin pérdidas" },
    ],
    rows: [
      { label: "Reporte semanal", value: "Listo" },
      { label: "Usuarios activos", value: "7" },
      { label: "Permisos", value: "Controlados" },
      { label: "Auditoría", value: "Trazable" },
    ],
    note: { title: "Control real.", desc: "Sabes quién hizo qué y cuándo." },
  },
};

function cn(...classes: Array<string | false | undefined | null>) {
  return classes.filter(Boolean).join(" ");
}

function DotIcon() {
  return (
    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-white">
      <span className="h-2.5 w-2.5 rounded-full bg-black" />
    </span>
  );
}

export default function DemoShowcase() {
  const keys = useMemo(() => Object.keys(demos) as DemoKey[], []);
  const [active, setActive] = useState<DemoKey>("ventas");

  const data = demos[active];

  return (
    <section id="demos" className="relative overflow-hidden bg-bg">
      {/* soft bg */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full blur-3xl opacity-20"
          style={{ background: "rgb(var(--accent))" }}
        />
        <div
          className="absolute -bottom-52 -left-40 h-[560px] w-[560px] rounded-full blur-3xl opacity-10"
          style={{ background: "rgb(var(--brand-2))" }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-18 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease }}
        >
          <p className="text-xs font-semibold tracking-wide text-muted">DEMO / PREVIEW</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-text md:text-4xl">
            Mira cómo se vería tu sistema con datos reales.
          </h2>
          <p className="mt-3 max-w-3xl text-muted md:text-lg">
            No es “solo software”. Es control, orden y resultados visibles. Te dejamos un preview para que
            entiendas el valor en segundos.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {/* Left: tabs + text */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease, delay: 0.06 }}
            className="rounded-3xl border border-border bg-white p-6 shadow-[0_10px_30px_rgba(2,6,23,0.06)]"
          >
            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap gap-2">
                {keys.map((k) => (
                  <button
                    key={k}
                    onClick={() => setActive(k)}
                    className={cn(
                      "rounded-2xl border px-4 py-2 text-sm font-semibold transition",
                      active === k
                        ? "border-black bg-black text-white shadow-[0_14px_35px_rgba(0,0,0,0.18)]"
                        : "border-border bg-white text-text hover:bg-surface"
                    )}
                  >
                    {demos[k].label}
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease }}
                  className="pt-1"
                >
                  <div className="flex items-start gap-3">
                    <DotIcon />
                    <div>
                      <p className="text-base font-bold text-text">{data.tagline}</p>
                      <ul className="mt-3 space-y-2">
                        {data.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2 text-sm text-muted">
                            <span className="mt-1 h-2 w-2 rounded-full bg-accent" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5 grid gap-3 sm:grid-cols-3">
                        {data.kpis.map((kpi) => (
                          <div
                            key={kpi.label}
                            className="rounded-2xl border border-border bg-surface p-4"
                          >
                            <p className="text-xs font-semibold text-muted">{kpi.label}</p>
                            <p className="mt-1 text-lg font-black text-text">{kpi.value}</p>
                            <p className="mt-1 text-[11px] text-muted">{kpi.hint}</p>
                          </div>
                        ))}
                      </div>

                      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                        <a
                          href="#contacto"
                          className="inline-flex items-center justify-center rounded-2xl bg-black px-6 py-3 text-sm font-extrabold text-white shadow-[0_14px_35px_rgba(0,0,0,0.22)] transition hover:-translate-y-0.5 hover:bg-[#111]"
                        >
                          Solicitar demo
                        </a>
                        <a
                          href="https://wa.me/51903389999?text=Hola%20AsencX%2C%20quiero%20una%20demo%20y%20cotizaci%C3%B3n."
                          className="inline-flex items-center justify-center rounded-2xl border border-border bg-white px-6 py-3 text-sm font-semibold text-text transition hover:bg-surface"
                        >
                          Cotizar por WhatsApp
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Right: mockup */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease, delay: 0.12 }}
            className="relative"
          >
            {/* floating sheen */}
            <motion.div
              aria-hidden
              className="pointer-events-none absolute -right-8 -top-10 h-28 w-28 rounded-full blur-2xl opacity-25"
              style={{ background: "rgb(var(--accent))" }}
              animate={{ y: [0, 8, 0], opacity: [0.22, 0.3, 0.22] }}
              transition={{ duration: 4.2, repeat: Infinity, ease }}
            />

            <div className="rounded-3xl border border-border bg-white shadow-[0_14px_40px_rgba(2,6,23,0.10)] overflow-hidden">
              {/* top bar */}
              <div className="flex items-center justify-between border-b border-border bg-surface px-5 py-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-black/25" />
                  <span className="h-2.5 w-2.5 rounded-full bg-black/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-black/10" />
                </div>
                <span className="text-xs font-semibold text-muted">Panel / Demo</span>
              </div>

              <div className="p-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.35, ease }}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs text-muted">Sección</p>
                        <p className="mt-1 text-lg font-bold text-text">{data.label}</p>
                      </div>
                      <span className="rounded-full border border-border bg-white px-3 py-1 text-xs font-semibold text-text">
                        Vista previa
                      </span>
                    </div>

                    <div className="mt-5 grid gap-3">
                      {data.rows.map((r) => (
                        <motion.div
                          key={r.label}
                          whileHover={{ y: -2 }}
                          transition={{ duration: 0.2, ease }}
                          className="flex items-center justify-between rounded-2xl border border-border bg-white px-4 py-3"
                        >
                          <span className="text-sm text-muted">{r.label}</span>
                          <span className="text-sm font-bold text-text">{r.value}</span>
                        </motion.div>
                      ))}
                    </div>

                    <div className="mt-5 rounded-2xl border border-border bg-surface p-4">
                      <p className="text-sm font-bold text-text">{data.note.title}</p>
                      <p className="mt-1 text-xs text-muted">{data.note.desc}</p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* “laptop” base */}
            <div className="mt-5 flex justify-center">
              <div className="h-3 w-[82%] rounded-b-3xl border border-border bg-surface shadow-[0_10px_25px_rgba(2,6,23,0.08)]" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
