"use client";

import { motion, useReducedMotion } from "framer-motion";

const ease = [0.16, 1, 0.3, 1] as const;

type Item = {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  tone: "cyan" | "blue" | "indigo" | "emerald" | "violet";
};

const items: Item[] = [
  {
    title: "Restaurantes",
    subtitle: "Reservas • Caja • Reportes",
    tone: "cyan",
    icon: <IconFork />,
  },
  {
    title: "Cafeterías",
    subtitle: "Ventas rápidas • Control",
    tone: "blue",
    icon: <IconCup />,
  },
  {
    title: "Retail",
    subtitle: "POS • Inventario • Alertas",
    tone: "indigo",
    icon: <IconBag />,
  },
  {
    title: "Servicios",
    subtitle: "Agenda • Confirmaciones",
    tone: "violet",
    icon: <IconCalendar />,
  },
  {
    title: "Salud",
    subtitle: "Citas • Historial",
    tone: "emerald",
    icon: <IconPlus />,
  },
  {
    title: "Educación",
    subtitle: "Gestión • Reportes",
    tone: "blue",
    icon: <IconCap />,
  },
  {
    title: "Logística",
    subtitle: "Trazabilidad • Control",
    tone: "indigo",
    icon: <IconTruck />,
  },
];

function toneClasses(tone: Item["tone"]) {
  switch (tone) {
    case "cyan":
      return "from-cyan-400/20 to-sky-400/10 border-cyan-200/40";
    case "blue":
      return "from-blue-400/20 to-cyan-400/10 border-blue-200/40";
    case "indigo":
      return "from-indigo-400/20 to-blue-400/10 border-indigo-200/40";
    case "emerald":
      return "from-emerald-400/20 to-cyan-400/10 border-emerald-200/40";
    case "violet":
      return "from-violet-400/20 to-indigo-400/10 border-violet-200/40";
  }
}

export default function Clients() {
  const reduce = useReducedMotion();

  return (
    <section className="bg-bg">
      <div className="mx-auto max-w-7xl px-6 py-14 md:py-16">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease }}
          className="text-center"
        >
          <p className="text-xs font-semibold tracking-wide text-muted">
            RUBROS ATENDIDOS EN LATAM
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-text md:text-3xl">
            Diseñado para operaciones reales (no plantillas genéricas).
          </h2>
          <p className="mt-3 text-sm text-muted">
            Cada rubro tiene un flujo distinto. Por eso implementamos por etapas y a tu medida.
          </p>
        </motion.div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-white">
          <div className="relative">
            {/* bordes con fade */}
            <div className="pointer-events-none absolute left-0 top-0 h-full w-20 bg-gradient-to-r from-white to-transparent z-10" />
            <div className="pointer-events-none absolute right-0 top-0 h-full w-20 bg-gradient-to-l from-white to-transparent z-10" />

            {/* Carrusel */}
            <motion.div
              className="flex gap-3 px-4 py-5"
              initial={{ x: 0 }}
              animate={reduce ? { x: 0 } : { x: [0, -520] }}
              transition={
                reduce
                  ? { duration: 0 }
                  : {
                      duration: 18,
                      ease: "linear",
                      repeat: Infinity,
                    }
              }
            >
              {[...items, ...items].map((it, idx) => (
                <Card key={`${it.title}-${idx}`} item={it} />
              ))}
            </motion.div>
          </div>
        </div>

        {/* mini CTA */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease, delay: 0.05 }}
          className="mt-8 flex flex-col items-center justify-between gap-3 rounded-2xl border border-border bg-surface px-6 py-5 md:flex-row"
        >
          <p className="text-sm text-muted">
            ¿Tu rubro no está aquí? Igual lo hacemos a medida.
            <span className="text-text font-semibold"> Te mostramos una demo adaptada.</span>
          </p>
          <a
            href="#contacto"
            className="inline-flex items-center justify-center rounded-2xl bg-brand px-5 py-3 text-sm font-medium text-white shadow-soft hover:bg-brand2 transition"
          >
            Solicitar demo
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function Card({ item }: { item: Item }) {
  const ring = toneClasses(item.tone);

  return (
    <a
      href="#contacto"
      className={[
        "group relative shrink-0 w-[260px] rounded-2xl border bg-white p-4",
        "transition will-change-transform hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(2,6,23,0.12)]",
        ring,
      ].join(" ")}
    >
      {/* glow */}
      <div
        className={[
          "pointer-events-none absolute inset-0 rounded-2xl opacity-0 blur-xl transition-opacity group-hover:opacity-100",
          "bg-gradient-to-br",
          ring.replace("border-", "").split(" ").slice(0, 2).join(" "),
        ].join(" ")}
      />

      <div className="relative flex items-start gap-3">
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-border bg-surface text-text">
          <span className="h-5 w-5">{item.icon}</span>
        </div>

        <div className="min-w-0">
          <p className="text-sm font-semibold text-text">{item.title}</p>
          <p className="mt-1 text-xs text-muted">{item.subtitle}</p>
        </div>
      </div>

      <div className="relative mt-4 flex items-center justify-between">
        <span className="text-xs font-semibold text-muted">Ver demo</span>
        <span className="text-xs text-text opacity-60 transition group-hover:opacity-100">
          →
        </span>
      </div>
    </a>
  );
}

/* ---------- ICONOS (SVG) ---------- */

function IconFork() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M7 2h2v9a3 3 0 0 1-3 3H5V2h2v5h0V2Zm11 0h2v7a4 4 0 0 1-2 3.5V22h-2V12.5A4 4 0 0 1 14 9V2h2v7a2 2 0 0 0 2 2V2Z" />
    </svg>
  );
}
function IconCup() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M3 8h12v7a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8Zm12 1h2a3 3 0 1 1 0 6h-2v-2h2a1 1 0 1 0 0-2h-2V9ZM5 4h10v2H5V4Z" />
    </svg>
  );
}
function IconBag() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M7 7V6a5 5 0 0 1 10 0v1h3l-1 15H5L4 7h3Zm2 0h6V6a3 3 0 0 0-6 0v1Z" />
    </svg>
  );
}
function IconCalendar() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M7 2h2v2h6V2h2v2h3v18H4V4h3V2Zm13 6H6v12h14V8Z" />
    </svg>
  );
}
function IconPlus() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M10 3h4v4h4v4h-4v4h-4v-4H6V7h4V3Z" />
    </svg>
  );
}
function IconCap() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2 1 7l11 5 9-4.1V17h2V7L12 2Zm-7 9v5.5C5 18.4 8.1 20 12 20s7-1.6 7-3.5V11l-7 3.2L5 11Z" />
    </svg>
  );
}
function IconTruck() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M3 6h12v10H3V6Zm13 3h3l2 3v4h-2a2 2 0 1 1-4 0h-1V9Zm-9 9a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm10 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z" />
    </svg>
  );
}
