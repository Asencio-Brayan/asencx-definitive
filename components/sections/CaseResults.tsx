"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const ease = [0.16, 1, 0.3, 1] as const;

type CaseKey = "restaurante" | "retail" | "servicios" | "salud";

type Quote = {
  name: string;
  role: string;
  org: string;     // tipo de negocio
  place: string;   // ciudad, país
  text: string;
};

const cases: Record<
  CaseKey,
  {
    tag: string;
    title: string;
    desc: string;
    kpis: { label: string; value: string; hint: string }[];
    bullets: string[];
    quote: Quote;
    tip: string;
  }
> = {
  restaurante: {
    tag: "Restaurantes / Cafeterías",
    title: "Reservas + ventas ordenadas",
    desc: "Agenda controlada, confirmaciones y reportes diarios para decidir rápido.",
    kpis: [
      { label: "No-shows", value: "-40%", hint: "con confirmaciones" },
      { label: "Ventas", value: "+18%", hint: "mejor seguimiento" },
      { label: "Tiempo", value: "-6h/sem", hint: "menos tareas manuales" },
    ],
    bullets: [
      "Reservas por horario y capacidad",
      "Confirmación por WhatsApp",
      "Caja + ventas del día",
      "Historial de clientes",
    ],
    quote: {
      name: "Carla R.",
      role: "Dueña",
      org: "Restaurante familiar",
      place: "Lima, Perú",
      text: "Ahora todo está ordenado. Antes se nos mezclaban reservas y perdíamos ventas.",
    },
    tip: "Si trabajas con turnos, automatizamos confirmaciones para bajar ausencias y mejorar rotación.",
  },

  retail: {
    tag: "Tiendas / Retail",
    title: "Inventario con control real",
    desc: "Entradas/salidas, alertas de stock y compras sugeridas para evitar quiebres.",
    kpis: [
      { label: "Quiebres", value: "-35%", hint: "con alertas" },
      { label: "Pérdidas", value: "-22%", hint: "menos errores" },
      { label: "Rotación", value: "+15%", hint: "reposiciones mejores" },
    ],
    bullets: [
      "Stock crítico y reposición",
      "Kardex de movimientos",
      "Compras sugeridas",
      "Reportes por producto",
    ],
    quote: {
      name: "Andrés M.",
      role: "Administrador",
      org: "Tienda retail",
      place: "Bogotá, Colombia",
      text: "Dejamos de comprar a ojo. Ahora sabemos qué entra, qué sale y qué se necesita cada semana.",
    },
    tip: "Activamos alertas por productos clave y sugerencias de compra según rotación/ventas.",
  },

  servicios: {
    tag: "Servicios (salones, talleres, etc.)",
    title: "Agenda + clientes + pagos",
    desc: "Reservas, historial y control operativo sin depender de mensajes sueltos.",
    kpis: [
      { label: "Confirmaciones", value: "+30%", hint: "menos ausencias" },
      { label: "Reagenda", value: "-25%", hint: "mejor orden" },
      { label: "Atención", value: "+20%", hint: "más capacidad" },
    ],
    bullets: [
      "Agenda por profesional",
      "Historial por cliente",
      "Recordatorios automáticos",
      "Reportes por servicio",
    ],
    quote: {
      name: "Fernanda L.",
      role: "Gerente",
      org: "Salón / servicios",
      place: "CDMX, México",
      text: "La agenda dejó de ser un caos. Ahora atendemos más y con menos errores en el día a día.",
    },
    tip: "Podemos automatizar recordatorios y reprogramación para reducir cancelaciones.",
  },

  salud: {
    tag: "Clínicas / Consultorios",
    title: "Citas y trazabilidad",
    desc: "Control de citas, historial y permisos para operar con orden y confianza.",
    kpis: [
      { label: "Orden", value: "+45%", hint: "menos caos" },
      { label: "Tiempo", value: "-30%", hint: "menos manual" },
      { label: "Control", value: "100%", hint: "trazable" },
    ],
    bullets: [
      "Citas por médico y sala",
      "Historial del paciente",
      "Permisos y trazabilidad",
      "Reportes y control",
    ],
    quote: {
      name: "Daniel P.",
      role: "Administrador",
      org: "Clínica / consultorio",
      place: "Santiago, Chile",
      text: "Tener trazabilidad cambió todo. Ahora sabemos qué pasa, cuándo y quién lo hizo.",
    },
    tip: "Ideal si necesitas roles/permisos y registro de acciones para auditoría interna.",
  },
};

function cn(...cls: Array<string | false | undefined | null>) {
  return cls.filter(Boolean).join(" ");
}

function IconArrow(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path d="M5 12h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M13 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Avatar({ name }: { name: string }) {
  const initials = name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");

  return (
    <div className="h-12 w-12 shrink-0 rounded-2xl border border-border bg-white grid place-items-center shadow-[0_10px_25px_rgba(2,6,23,0.08)]">
      <span className="text-sm font-black text-text">{initials}</span>
    </div>
  );
}

export default function CaseResults() {
  const keys = useMemo(() => Object.keys(cases) as CaseKey[], []);
  const [active, setActive] = useState<CaseKey>("restaurante");
  const data = cases[active];

  return (
    <section id="casos" className="relative overflow-hidden bg-bg">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute -top-52 left-1/2 h-[560px] w-[560px] -translate-x-1/2 rounded-full blur-3xl opacity-[0.10]"
          style={{ background: "rgb(var(--accent))" }}
        />
        <div
          className="absolute -bottom-60 -left-44 h-[560px] w-[560px] rounded-full blur-3xl opacity-[0.08]"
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
          <p className="text-xs font-semibold tracking-wide text-muted">
            CASOS / RESULTADOS
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-text md:text-4xl">
            Resultados por rubro en LATAM.
          </h2>
          <p className="mt-3 max-w-3xl text-muted md:text-lg">
            Casos reales cambian todo. Por ahora dejamos ejemplos “tipo” por rubro y país, listos para
            reemplazar cuando tengas tus primeros clientes.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {/* Left: selector + datos */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease, delay: 0.06 }}
            className="rounded-3xl border border-border bg-white p-6 shadow-[0_10px_30px_rgba(2,6,23,0.06)]"
          >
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
                  {cases[k].tag.split(" / ")[0]}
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
                className="mt-5"
              >
                <span className="inline-flex items-center rounded-full border border-border bg-surface px-3 py-1 text-xs font-semibold text-muted">
                  {data.tag}
                </span>

                <h3 className="mt-3 text-xl font-bold text-text">{data.title}</h3>
                <p className="mt-2 text-sm text-muted">{data.desc}</p>

                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  {data.kpis.map((kpi) => (
                    <motion.div
                      key={kpi.label}
                      whileHover={{ y: -4 }}
                      transition={{ duration: 0.2, ease }}
                      className="rounded-2xl border border-border bg-surface p-4"
                    >
                      <p className="text-xs font-semibold text-muted">{kpi.label}</p>
                      <p className="mt-1 text-lg font-black text-text">{kpi.value}</p>
                      <p className="mt-1 text-[11px] text-muted">{kpi.hint}</p>
                    </motion.div>
                  ))}
                </div>

                <ul className="mt-5 space-y-2">
                  {data.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm text-muted">
                      <span className="mt-1 h-2 w-2 rounded-full bg-accent" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a
                    href="#contacto"
                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-black px-6 py-3 text-sm font-extrabold text-white shadow-[0_14px_35px_rgba(0,0,0,0.22)] transition hover:-translate-y-0.5 hover:bg-[#111]"
                  >
                    Solicitar demo
                    <IconArrow className="h-4 w-4" />
                  </a>

                  <a
                    href="https://wa.me/51903389999?text=Hola%20AsencX%2C%20quiero%20una%20demo%20y%20cotizaci%C3%B3n."
                    className="inline-flex items-center justify-center rounded-2xl border border-border bg-white px-6 py-3 text-sm font-semibold text-text transition hover:bg-surface"
                  >
                    Cotizar por WhatsApp
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Right: testimonio */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease, delay: 0.12 }}
            className="relative overflow-hidden rounded-3xl border border-border bg-white shadow-[0_14px_40px_rgba(2,6,23,0.10)]"
          >
            {/* brillo */}
            <motion.div
              className="pointer-events-none absolute -left-1/3 top-0 h-full w-1/2 rotate-12 opacity-30"
              initial={{ x: 0 }}
              animate={{ x: 900 }}
              transition={{ duration: 4.0, ease, repeat: Infinity, repeatDelay: 1.1 }}
              style={{
                background:
                  "linear-gradient(90deg, transparent, rgba(255,255,255,0.55), transparent)",
              }}
            />

            <div className="relative p-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease }}
                >
                  <p className="text-xs font-semibold text-muted">TESTIMONIO (LATAM)</p>

                  <h3 className="mt-2 text-2xl font-black text-text">
                    “{data.quote.text}”
                  </h3>

                  <div className="mt-5 rounded-2xl border border-border bg-surface p-5">
                    <div className="flex items-center gap-4">
                      <Avatar name={data.quote.name} />
                      <div>
                        <p className="text-sm font-black text-text">{data.quote.name}</p>
                        <p className="mt-0.5 text-xs text-muted">
                          {data.quote.role} · {data.quote.org}
                        </p>
                        <p className="mt-1 text-xs font-semibold text-text">
                          {data.quote.place}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    <MiniCard title="Lo que se ordena" desc="ventas / reservas / inventario" />
                    <MiniCard title="Lo que mejora" desc="menos errores, más ventas" />
                  </div>

                  <div className="mt-6 rounded-2xl border border-border bg-white p-4">
                    <p className="text-sm font-black text-text">Tip</p>
                    <p className="mt-1 text-xs text-muted">{data.tip}</p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function MiniCard({ title, desc }: { title: string; desc: string }) {
  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2, ease }}
      className="rounded-2xl border border-border bg-white p-4"
    >
      <p className="text-sm font-black text-text">{title}</p>
      <p className="mt-1 text-xs text-muted">{desc}</p>
    </motion.div>
  );
}
