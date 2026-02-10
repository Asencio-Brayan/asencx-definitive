"use client";

import { useMemo, useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import type { Variants } from "framer-motion";

const ease = [0.16, 1, 0.3, 1] as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

type Mode = "hoy" | "semana";

const demoData: Record<
  Mode,
  { ventas: number; reservas: number; stock: number; cajaOk: boolean; insight: string }
> = {
  hoy: {
    ventas: 2450,
    reservas: 18,
    stock: 6,
    cajaOk: true,
    insight: "Reporte claro para decisiones rápidas.",
  },
  semana: {
    ventas: 18940,
    reservas: 126,
    stock: 11,
    cajaOk: true,
    insight: "Comparativas y tendencias para planificar mejor.",
  },
};

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-bg">
      {/* Background lights */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full blur-3xl opacity-[0.16]"
          style={{ background: "rgb(var(--accent))" }}
        />
        <div
          className="absolute -bottom-48 -left-28 h-[520px] w-[520px] rounded-full blur-3xl opacity-[0.10]"
          style={{ background: "rgb(var(--brand-2))" }}
        />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 pt-24 pb-14 md:pt-28 md:pb-20">
        <div className="grid items-center gap-12 md:grid-cols-2">
          {/* Left */}
          <div>
            <motion.div
              initial="hidden"
              animate="show"
              variants={fadeUp}
              transition={{ delay: 0 }}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs text-muted"
            >
              <span className="h-2 w-2 rounded-full bg-accent" />
              Software para negocios reales  
            </motion.div>

            <motion.h1
              initial="hidden"
              animate="show"
              variants={fadeUp}
              transition={{ delay: 0.08 }}
              className="mt-5 text-4xl font-bold tracking-tight text-text md:text-5xl"
            >
              Deja de trabajar en caos y{" "}
              <span className="text-brand">haz crecer tus ventas</span> con un sistema
              a medida para tu negocio.

            </motion.h1>

            <motion.p
              initial="hidden"
              animate="show"
              variants={fadeUp}
              transition={{ delay: 0.16 }}
              className="mt-4 text-base leading-relaxed text-muted md:text-lg"
            >
              En AsencX implementamos sistemas para{" "}
              <span className="font-semibold text-text">
              ventas, reservas, inventario y gestión
              </span>
              . Todo en un solo lugar, simple de usar y diseñado según cómo funciona tu negocio en LATAM.

            </motion.p>

            <motion.div
              initial="hidden"
              animate="show"
              variants={fadeUp}
              transition={{ delay: 0.24 }}
              className="mt-7 flex flex-col gap-3 sm:flex-row"
            >
              <a
                href="#contacto"
                className="inline-flex items-center justify-center rounded-2xl bg-black px-6 py-3 text-sm font-bold text-white shadow-[0_14px_35px_rgba(0,0,0,0.22)] transition hover:-translate-y-0.5 hover:bg-[#111] focus:outline-none focus:ring-2 focus:ring-black/25"
              >
                Solicitar demo
              </a>

              <a
                href="https://wa.me/51903389999?text=Hola%20AsencX%2C%20quiero%20una%20demo%20y%20cotizaci%C3%B3n."
                className="inline-flex items-center justify-center rounded-2xl border border-border bg-card px-6 py-3 text-sm font-semibold text-text transition hover:bg-surface"
              >
                Cotizar por WhatsApp
              </a>
            </motion.div>

            <motion.div
              initial="hidden"
              animate="show"
              variants={fadeUp}
              transition={{ delay: 0.32 }}
              className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3"
            >
              <Stat title="Implementación guiada" desc="Paso a paso" />
              <Stat title="Soporte cercano" desc="Respuestas reales" />
              <Stat title="Escalable" desc="Por módulos" />
            </motion.div>
          </div>

          {/* Right */}
          <DemoPanel />
        </div>
      </div>
    </section>
  );
}

function DemoPanel() {
  const [mode, setMode] = useState<Mode>("hoy");
  const [active, setActive] = useState<"ventas" | "reservas" | "stock" | "caja">(
    "ventas"
  );

  const data = demoData[mode];
  const title = useMemo(() => (mode === "hoy" ? "Hoy" : "Esta semana"), [mode]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease, delay: 0.18 }}
      className="relative"
    >
      <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <p className="text-xs text-muted">Panel / Resumen</p>

              <span className="inline-flex items-center gap-1 rounded-full border border-border bg-surface px-2 py-0.5 text-[11px] text-muted">
                <span className="relative inline-flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent/60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                Live
              </span>
            </div>

            <p className="mt-1 text-lg font-semibold text-text">
              Control en un solo lugar
            </p>
            <p className="mt-1 text-xs text-muted">Vista: {title}</p>
          </div>

          <div className="flex items-center gap-2">
            <SegmentButton active={mode === "hoy"} onClick={() => setMode("hoy")}>
              Hoy
            </SegmentButton>
            <SegmentButton
              active={mode === "semana"}
              onClick={() => setMode("semana")}
            >
              Semana
            </SegmentButton>
          </div>
        </div>

        <div className="mt-6 grid gap-3">
          <MiniRow
            active={active === "ventas"}
            onClick={() => setActive("ventas")}
            label="Ventas"
            right={<Money value={data.ventas} />}
            hint={mode === "hoy" ? "del día" : "de la semana"}
          />
          <MiniRow
            active={active === "reservas"}
            onClick={() => setActive("reservas")}
            label="Reservas"
            right={<Count value={data.reservas} />}
            hint={mode === "hoy" ? "confirmadas" : "totales"}
          />
          <MiniRow
            active={active === "stock"}
            onClick={() => setActive("stock")}
            label="Stock crítico"
            right={
              <span className="text-sm font-bold text-text">
                <Count value={data.stock} />{" "}
                <span className="font-semibold text-muted">productos</span>
              </span>
            }
            hint="por reponer"
          />
          <MiniRow
            active={active === "caja"}
            onClick={() => setActive("caja")}
            label="Caja / Movimientos"
            right={
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <span className="text-sm font-bold text-text">
                  {data.cajaOk ? "OK" : "Revisar"}
                </span>
              </span>
            }
            hint="estado"
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={`${mode}-${active}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.25, ease }}
            className="mt-6 rounded-2xl border border-border bg-surface p-4"
          >
            <p className="text-sm font-semibold text-text">
              “Lo que no se mide, no se mejora.”
            </p>
            <p className="mt-1 text-xs text-muted">{data.insight}</p>

            <div className="mt-3 flex items-center justify-between">
              <span className="text-[11px] text-muted">
                Tip: haz click en una fila para resaltar indicadores.
              </span>

              <a
                href="#contacto"
                className="inline-flex items-center justify-center rounded-xl bg-black px-3 py-2 text-xs font-bold text-white shadow-[0_10px_22px_rgba(0,0,0,0.18)] transition hover:-translate-y-0.5 hover:bg-[#111]"
              >
                Ver demo
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div
        className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full blur-2xl opacity-30"
        style={{ background: "rgb(var(--accent))" }}
      />
    </motion.div>
  );
}

function SegmentButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "rounded-xl px-3 py-2 text-xs font-semibold transition",
        active
          ? "bg-black text-white shadow-[0_10px_22px_rgba(0,0,0,0.18)]"
          : "border border-border bg-card text-text hover:bg-surface",
      ].join(" ")}
    >
      {children}
    </button>
  );
}

function Stat({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-3 shadow-[0_10px_25px_rgba(2,6,23,0.06)]">
      <p className="text-sm font-semibold text-text">{title}</p>
      <p className="mt-1 text-xs text-muted">{desc}</p>
    </div>
  );
}

function MiniRow({
  label,
  hint,
  right,
  active,
  onClick,
}: {
  label: string;
  hint?: string;
  right: React.ReactNode;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.99 }}
      className={[
        "w-full text-left rounded-xl border px-4 py-3 transition",
        active
          ? "border-black bg-card shadow-[0_12px_26px_rgba(0,0,0,0.12)]"
          : "border-border bg-card hover:bg-surface",
      ].join(" ")}
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <span className="text-sm font-semibold text-text">{label}</span>
          {hint ? <span className="ml-2 text-xs text-muted">{hint}</span> : null}
        </div>
        <div>{right}</div>
      </div>
    </motion.button>
  );
}

/** ✅ Animación de número sin .to() */
function Count({ value }: { value: number }) {
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { stiffness: 120, damping: 18, mass: 0.8 });

  useEffect(() => {
    mv.set(value);
  }, [mv, value]);

  const formatted = useTransform(spring, (latest: number) =>
    Math.round(latest).toLocaleString("es-PE")
  );

  return (
    <motion.span className="text-sm font-bold text-text">
      {formatted}
    </motion.span>
  );
}

function Money({ value }: { value: number }) {
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { stiffness: 120, damping: 18, mass: 0.8 });

  useEffect(() => {
    mv.set(value);
  }, [mv, value]);

  const formatted = useTransform(spring, (latest: number) =>
    Math.round(latest).toLocaleString("es-PE")
  );

  return (
    <span className="text-sm font-bold text-text">
      $ <motion.span>{formatted}</motion.span>
    </span>
  );
}
