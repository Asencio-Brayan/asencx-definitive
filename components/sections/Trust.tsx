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
function IconRoute(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M6 5h6a4 4 0 0 1 0 8H9a3 3 0 1 0 0 6h9"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M5 5h2M18 19h2"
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

function IconBlocks(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M4 7a2 2 0 0 1 2-2h5v6H4V7Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M13 5h5a2 2 0 0 1 2 2v4h-7V5Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M4 13h7v6H6a2 2 0 0 1-2-2v-4Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M13 13h7v4a2 2 0 0 1-2 2h-5v-6Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconTarget(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M12 22a10 10 0 1 1 10-10"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M12 18a6 6 0 1 1 6-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M12 14a2 2 0 1 1 2-2"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M14 10l8-8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

const guarantees = [
  {
    title: "Implementación guiada",
    desc: "No te dejamos solo. Te acompañamos paso a paso con una ruta clara.",
    Icon: IconRoute,
  },
  {
    title: "Soporte real y cercano",
    desc: "Respuestas humanas. Soluciones rápidas. Comunicación por canales directos.",
    Icon: IconHeadset,
  },
  {
    title: "Escalable por etapas",
    desc: "Empieza por lo urgente y crece por módulos sin rehacer todo.",
    Icon: IconBlocks,
  },
  {
    title: "Enfoque en resultados",
    desc: "Menos caos, más control. Lo importante es que mejore tu operación.",
    Icon: IconTarget,
  },
];

export default function Trust() {
  return (
    <section className="relative overflow-hidden bg-bg">
      {/* luces suaves */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute -top-52 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full blur-3xl opacity-[0.10]"
          style={{ background: "rgb(var(--accent))" }}
        />
        <div
          className="absolute -bottom-60 -left-40 h-[520px] w-[520px] rounded-full blur-3xl opacity-[0.08]"
          style={{ background: "rgb(var(--brand-2))" }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-18 md:py-20">
        <motion.div {...fade(0)}>
          <p className="text-xs font-semibold tracking-wide text-muted">
            CONFIANZA Y RESPALDO
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-text md:text-4xl">
            Trabaja con una empresa que responde.
          </h2>
          <p className="mt-3 max-w-3xl text-muted md:text-lg">
            Un sistema no sirve si nadie te acompaña. En AsencX priorizamos
            claridad, soporte y mejoras constantes.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {guarantees.map((g, i) => (
            <motion.div
              key={g.title}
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

              <div className="relative flex items-start gap-3">
                <span className="mt-1 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface transition group-hover:border-[rgba(6,182,212,0.35)]">
                  <motion.span
                    initial={false}
                    animate={{ y: [0, -1.5, 0] }}
                    transition={{ duration: 2.8, ease, repeat: Infinity }}
                    className="inline-flex"
                  >
                    <g.Icon className="h-5 w-5 text-text transition group-hover:text-[rgb(var(--brand))]" />
                  </motion.span>
                </span>

                <div>
                  <h3 className="text-base font-semibold text-text">
                    {g.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {g.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          {...fade(0.16)}
          className="relative mt-10 overflow-hidden rounded-2xl border border-border bg-white p-6 shadow-[0_20px_60px_rgba(2,6,23,0.08)] md:p-7"
        >
          {/* fondo + shine */}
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
                ¿Listo para ver una demo según tu rubro?
              </p>
              <p className="mt-1 text-sm text-muted">
                Te mostramos opciones y un plan por etapas.
              </p>
            </div>

            {/* BOTÓN NEGRO */}
            <a
              href="#contacto"
              className="inline-flex items-center justify-center rounded-2xl bg-black px-5 py-3 text-sm font-bold text-white shadow-[0_14px_35px_rgba(0,0,0,0.18)] transition hover:-translate-y-0.5 hover:bg-[#111] focus:outline-none focus:ring-2 focus:ring-black/30"
            >
              Solicitar demo
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
