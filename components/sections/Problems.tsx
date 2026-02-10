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

/** Íconos inline (sin dependencias) */
function IconSales(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M4 16l5-5 4 4 7-7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20 9V4h-5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconCalendar(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M7 2v3M17 2v3"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M3.5 9h17"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M6.5 5h11A3 3 0 0120.5 8v11a3 3 0 01-3 3h-11a3 3 0 01-3-3V8a3 3 0 013-3z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M8 13h3M8 17h7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconBox(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M3.5 7.5L12 3l8.5 4.5L12 12 3.5 7.5z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M3.5 7.5V17a3 3 0 001.6 2.66L12 23l6.9-3.34A3 3 0 0020.5 17V7.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M12 12v11"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconChart(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M4 19V5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M4 19h16"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M8 16v-5M12 16v-8M16 16v-3"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconBolt(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M13 2L4 14h7l-1 8 10-14h-7l0-6z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconShield(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M12 2l8 4v7c0 5-3.4 9.4-8 10-4.6-.6-8-5-8-10V6l8-4z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M9 12l2 2 4-5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const problems = [
  {
    title: "Ventas desordenadas",
    desc: "Se pierden clientes por falta de seguimiento, cotizaciones sin control y procesos improvisados.",
    Icon: IconSales,
  },
  {
    title: "Reservas sin control",
    desc: "Doble reserva, agendas dispersas y clientes que no confirman; el día se vuelve caos.",
    Icon: IconCalendar,
  },
  {
    title: "Inventario “a ojo”",
    desc: "Quiebre de stock, compras tarde y pérdidas por no saber qué entra, sale y queda.",
    Icon: IconBox,
  },
  {
    title: "Gestión sin datos",
    desc: "Decisiones por intuición: sin reportes claros, sin indicadores y sin control real.",
    Icon: IconChart,
  },
  {
    title: "Operación lenta",
    desc: "Mucho tiempo en tareas repetitivas: registros, hojas de cálculo, mensajes y correos.",
    Icon: IconBolt,
  },
  {
    title: "Falta de trazabilidad",
    desc: "No se sabe quién hizo qué, cuándo y por qué. Eso cuesta dinero y confianza.",
    Icon: IconShield,
  },
];

export default function Problems() {
  return (
    <section id="problemas" className="relative overflow-hidden bg-bg">
      {/* Soft background accents */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full blur-3xl opacity-[0.12]"
          style={{ background: "rgb(var(--accent))" }}
        />
        <div
          className="absolute -bottom-56 -left-40 h-[520px] w-[520px] rounded-full blur-3xl opacity-[0.10]"
          style={{ background: "rgb(var(--brand-2))" }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-18 md:py-20">
        <motion.div {...useFadeUp(0)}>
          <p className="text-xs font-semibold tracking-wide text-muted">
            PROBLEMAS COMUNES
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-text md:text-4xl">
            Si tu operación depende de “mensajes y hojas”, estás perdiendo tiempo y ventas.
          </h2>
          <p className="mt-3 max-w-3xl text-muted md:text-lg">
            En LATAM, muchos negocios crecen rápido… y el desorden crece más rápido aún.
            Nosotros lo ordenamos con sistemas simples de usar y diseñados para tu realidad.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {problems.map((p, i) => (
            <motion.div
              key={p.title}
              {...useFadeUp(0.06 + i * 0.04)}
              whileHover={{ y: -6, scale: 1.01 }}
              transition={{ duration: 0.25, ease }}
              className="group relative rounded-2xl border border-border bg-white p-5 shadow-[0_10px_30px_rgba(2,6,23,0.06)] hover:shadow-[0_18px_55px_rgba(2,6,23,0.12)]"
            >
              {/* Glow on hover */}
              <div
                className="pointer-events-none absolute -inset-1 rounded-2xl opacity-0 blur-2xl transition group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(60% 60% at 30% 20%, rgba(6,182,212,0.18), transparent 70%)",
                }}
              />

              <div className="relative flex items-start gap-3">
                {/* Icon tile */}
                <span className="mt-1 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-surface border border-border transition group-hover:border-[rgba(6,182,212,0.35)]">
                  <p.Icon className="h-5 w-5 text-text transition group-hover:text-[rgb(var(--brand))]" />
                </span>

                <div>
                  <h3 className="text-base font-semibold text-text">{p.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{p.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA card premium */}
        <motion.div
          {...useFadeUp(0.2)}
          className="relative mt-10 overflow-hidden rounded-2xl border border-border bg-white p-6 shadow-[0_20px_60px_rgba(2,6,23,0.08)] md:p-7"
        >
          {/* gradient background + shine */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.9]"
            style={{
              background:
                "linear-gradient(120deg, rgba(6,182,212,0.10), rgba(255,255,255,1) 35%, rgba(30,58,138,0.08))",
            }}
          />
          <motion.div
            className="pointer-events-none absolute -left-1/3 top-0 h-full w-1/2 rotate-12 opacity-35"
            initial={{ x: 0 }}
            animate={{ x: 900 }}
            transition={{ duration: 3.8, ease, repeat: Infinity, repeatDelay: 1.2 }}
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(255,255,255,0.55), transparent)",
            }}
          />

          <div className="relative flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-semibold text-text">
                ¿Quieres ver cómo se ordena tu negocio en 7 días?
              </p>
              <p className="mt-1 text-sm text-muted">
                Te mostramos una demo y un plan por etapas (sin compromiso).
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="https://wa.me/51903389999?text=Hola%20AsencX%2C%20quiero%20una%20demo%20y%20cotizaci%C3%B3n."
                className="inline-flex items-center justify-center rounded-xl border border-border bg-white px-5 py-2.5 text-sm font-semibold text-text transition hover:bg-surface"
              >
                Cotizar por WhatsApp
              </a>

              <a
                href="#contacto"
                className="inline-flex items-center justify-center rounded-xl bg-black px-5 py-2.5 text-sm font-bold text-white shadow-[0_14px_35px_rgba(0,0,0,0.22)] transition hover:-translate-y-0.5 hover:bg-[#111] focus:outline-none focus:ring-2 focus:ring-black/30"
              >
                Solicitar demo
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
