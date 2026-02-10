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

/** Íconos inline (sin instalar nada) */
function IconSearch(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M11 19a8 8 0 1 1 0-16 8 8 0 0 1 0 16Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M21 21l-4.3-4.3"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconDoc(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M7 3h7l3 3v15a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M14 3v4h4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M8 12h8M8 16h6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconWrench(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M14.7 6.3a4.5 4.5 0 0 0-6 6l-5 5a2 2 0 0 0 2.8 2.8l5-5a4.5 4.5 0 0 0 6-6Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 9.5l5 5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconHeadset(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M4 12a8 8 0 0 1 16 0"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M4 12v5a2 2 0 0 0 2 2h2v-7H6a2 2 0 0 0-2 2Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M20 12v5a2 2 0 0 1-2 2h-2v-7h2a2 2 0 0 1 2 2Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M10 21h4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

const steps = [
  {
    n: "01",
    title: "Diagnóstico",
    desc: "Entendemos tu operación, puntos de dolor y objetivos. Sin suposiciones.",
    Icon: IconSearch,
  },
  {
    n: "02",
    title: "Propuesta clara",
    desc: "Definimos módulos, etapas y entregables. Todo queda por escrito.",
    Icon: IconDoc,
  },
  {
    n: "03",
    title: "Implementación guiada",
    desc: "Configuramos, probamos y ajustamos. Tu equipo aprende con ejemplos reales.",
    Icon: IconWrench,
  },
  {
    n: "04",
    title: "Acompañamiento",
    desc: "Soporte cercano y mejoras por etapas. Escalas cuando lo necesitas.",
    Icon: IconHeadset,
  },
];

export default function Process() {
  return (
    <section id="proceso" className="relative overflow-hidden bg-bg">
      {/* luces suaves */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute -top-44 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full blur-3xl opacity-[0.10]"
          style={{ background: "rgb(var(--accent))" }}
        />
        <div
          className="absolute -bottom-60 -right-40 h-[520px] w-[520px] rounded-full blur-3xl opacity-[0.10]"
          style={{ background: "rgb(var(--brand-2))" }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-18 md:py-20">
        <motion.div {...fade(0)}>
          <p className="text-xs font-semibold tracking-wide text-muted">
            CÓMO TRABAJAMOS
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-text md:text-4xl">
            Un proceso simple, serio y medible.
          </h2>
          <p className="mt-3 max-w-3xl text-muted md:text-lg">
            Implementamos sin complicarte: claridad, orden y resultados. Esto es
            lo que te garantiza una experiencia profesional.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-4 lg:grid-cols-4">
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              {...fade(0.08 + i * 0.05)}
              whileHover={{ y: -6, scale: 1.01 }}
              transition={{ duration: 0.25, ease }}
              className="group relative rounded-2xl border border-border bg-white p-6 shadow-[0_8px_24px_rgba(2,6,23,0.06)] hover:shadow-[0_18px_55px_rgba(2,6,23,0.12)]"
            >
              {/* glow hover */}
              <div
                className="pointer-events-none absolute -inset-1 rounded-2xl opacity-0 blur-2xl transition group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(60% 60% at 20% 10%, rgba(6,182,212,0.16), transparent 70%)",
                }}
              />

              <div className="relative flex items-center justify-between">
                <span className="text-xs font-semibold text-muted">{s.n}</span>

                {/* cuadrito con icono */}
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface transition group-hover:border-[rgba(6,182,212,0.35)]">
                  <motion.span
                    initial={false}
                    whileHover={{ rotate: -6, scale: 1.06 }}
                    transition={{ duration: 0.2, ease }}
                    className="inline-flex"
                  >
                    <s.Icon className="h-5 w-5 text-text transition group-hover:text-[rgb(var(--brand))]" />
                  </motion.span>
                </span>
              </div>

              <h3 className="relative mt-4 text-base font-semibold text-text">
                {s.title}
              </h3>
              <p className="relative mt-2 text-sm leading-relaxed text-muted">
                {s.desc}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          {...fade(0.18)}
          className="relative mt-10 overflow-hidden rounded-2xl border border-border bg-white p-6 shadow-[0_20px_60px_rgba(2,6,23,0.08)] md:p-7"
        >
          {/* fondo premium + brillo */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.95]"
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

          <div className="relative flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-semibold text-text">
                Te mostramos un plan por etapas (sin compromiso).
              </p>
              <p className="mt-1 text-sm text-muted">
                Empieza por lo más urgente y escala cuando tu negocio lo pida.
              </p>
            </div>

            {/* BOTÓN: negrita */}
            <a
              href="#contacto"
              className="inline-flex items-center justify-center rounded-2xl bg-black px-5 py-3 text-sm font-bold text-white shadow-[0_14px_35px_rgba(0,0,0,0.18)] transition hover:-translate-y-0.5 hover:bg-[#111] focus:outline-none focus:ring-2 focus:ring-black/30"
            >
              Hablar con un asesor
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
