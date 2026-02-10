"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";

const ease = [0.16, 1, 0.3, 1] as const;

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

export default function BeforeAfter() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [pct, setPct] = useState(56); // posición inicial del slider

  // Calcula porcentaje basado en X dentro del contenedor
  const setFromClientX = (clientX: number) => {
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = clientX - rect.left;
    const next = (x / rect.width) * 100;
    setPct(clamp(next, 8, 92));
  };

  const onPointerDown = (e: React.PointerEvent) => {
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    setFromClientX(e.clientX);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if ((e.buttons ?? 0) === 0) return;
    setFromClientX(e.clientX);
  };

  // Teclado (accesible)
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") setPct((p) => clamp(p - 2, 8, 92));
    if (e.key === "ArrowRight") setPct((p) => clamp(p + 2, 8, 92));
  };

  const leftLabel = useMemo(() => "Antes (Caos)", []);
  const rightLabel = useMemo(() => "Después (Control)", []);

  return (
    <section id="antes-despues" className="relative overflow-hidden bg-bg">
      {/* soft bg */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute -top-44 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full blur-3xl opacity-[0.10]"
          style={{ background: "rgb(var(--accent))" }}
        />
        <div
          className="absolute -bottom-60 -right-40 h-[560px] w-[560px] rounded-full blur-3xl opacity-[0.08]"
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
            ANTES VS DESPUÉS
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-text md:text-4xl">
            Arrastra y mira el cambio: de “mensajes y hojas” a control real.
          </h2>
          <p className="mt-3 max-w-3xl text-muted md:text-lg">
            No necesitas imaginarlo. Este es el tipo de orden que logramos cuando tu
            operación deja de depender de WhatsApp + Excel.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2 lg:items-start">
          {/* Texto/beneficios */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease, delay: 0.06 }}
            className="rounded-3xl border border-border bg-white p-6 shadow-[0_10px_30px_rgba(2,6,23,0.06)]"
          >
            <div className="grid gap-4">
              <Block
                title="Antes"
                items={[
                  "Ventas sin seguimiento y oportunidades perdidas.",
                  "Reservas duplicadas y agendas dispersas.",
                  "Inventario a ojo, quiebres y compras tarde.",
                  "Decisiones por intuición, sin indicadores.",
                ]}
              />
              <div className="h-px bg-border" />
              <Block
                title="Después"
                items={[
                  "Proceso claro: cotizas, sigues y cierras.",
                  "Agenda ordenada con confirmaciones.",
                  "Alertas de stock y control de movimientos.",
                  "Reportes para decidir rápido y crecer.",
                ]}
              />

              <div className="mt-2 flex flex-col gap-3 sm:flex-row">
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
          </motion.div>

          {/* Slider interactivo */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease, delay: 0.12 }}
            className="rounded-3xl border border-border bg-white shadow-[0_14px_40px_rgba(2,6,23,0.10)] overflow-hidden"
          >
            <div className="border-b border-border bg-surface px-5 py-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-muted">
                  Slider interactivo
                </span>
                <span className="text-xs text-muted">
                  Arrastra el control • También funciona con ← →
                </span>
              </div>
            </div>

            <div className="p-6">
              <div
                ref={wrapRef}
                className="relative overflow-hidden rounded-2xl border border-border bg-white"
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onKeyDown={onKeyDown}
                tabIndex={0}
                role="slider"
                aria-label="Comparador antes y después"
                aria-valuemin={8}
                aria-valuemax={92}
                aria-valuenow={Math.round(pct)}
              >
                {/* Right (Después) base */}
                <AfterState />

                {/* Left overlay recortado */}
                <div
                  className="absolute inset-0"
                  style={{
                    clipPath: `inset(0 ${100 - pct}% 0 0)`,
                  }}
                >
                  <BeforeState />
                </div>

                {/* Divider + handle */}
                <div
                  className="absolute inset-y-0"
                  style={{ left: `${pct}%` }}
                >
                  <div className="absolute inset-y-0 -ml-px w-[2px] bg-black/80" />

                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                  >
                    <div className="flex items-center gap-2 rounded-full bg-black px-3 py-2 shadow-[0_18px_45px_rgba(0,0,0,0.20)]">
                      <span className="text-[11px] font-bold text-white">
                        ⇄
                      </span>
                      <span className="hidden sm:inline text-[11px] font-bold text-white">
                        Arrastra
                      </span>
                    </div>
                  </motion.div>
                </div>

                {/* Labels */}
                <div className="pointer-events-none absolute left-4 top-4">
                  <span className="rounded-full border border-border bg-white/90 px-3 py-1 text-xs font-semibold text-text">
                    {leftLabel}
                  </span>
                </div>
                <div className="pointer-events-none absolute right-4 top-4">
                  <span className="rounded-full border border-border bg-white/90 px-3 py-1 text-xs font-semibold text-text">
                    {rightLabel}
                  </span>
                </div>
              </div>

            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Block({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <p className="text-sm font-bold text-text">{title}</p>
      <ul className="mt-3 space-y-2">
        {items.map((t) => (
          <li key={t} className="flex items-start gap-2 text-sm text-muted">
            <span className="mt-1 h-2 w-2 rounded-full bg-accent" />
            <span>{t}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** UI “Antes” (caos): tonos grises, alertas, ruido visual */
function BeforeState() {
  return (
    <div className="bg-white p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs text-muted">Operación</p>
          <p className="mt-1 text-lg font-bold text-text">Desorden</p>
        </div>
        <span className="rounded-full border border-border bg-white px-3 py-1 text-xs font-semibold text-text">
          WhatsApp + Excel
        </span>
      </div>

      <div className="mt-5 grid gap-3">
        <Row label="Cotizaciones" value="Sin seguimiento" tone="warn" />
        <Row label="Reservas" value="Doble reserva" tone="warn" />
        <Row label="Inventario" value="Stock incierto" tone="warn" />
        <Row label="Reportes" value="No existen" tone="bad" />
      </div>

      <div className="mt-5 rounded-2xl border border-border bg-surface p-4">
        <p className="text-sm font-bold text-text">Problema</p>
        <p className="mt-1 text-xs text-muted">
          Mucha información suelta → errores, pérdida de tiempo y ventas.
        </p>
      </div>
    </div>
  );
}

/** UI “Después” (control): limpio, status OK, claridad */
function AfterState() {
  return (
    <div className="bg-white p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs text-muted">Panel</p>
          <p className="mt-1 text-lg font-bold text-text">Control</p>
        </div>
        <span className="rounded-full border border-border bg-white px-3 py-1 text-xs font-semibold text-text">
          Sistema AsencX
        </span>
      </div>

      <div className="mt-5 grid gap-3">
        <Row label="Cotizaciones" value="En pipeline" tone="ok" />
        <Row label="Reservas" value="Confirmadas" tone="ok" />
        <Row label="Inventario" value="Alertas activas" tone="ok" />
        <Row label="Reportes" value="Listos" tone="ok" />
      </div>

      <div className="mt-5 rounded-2xl border border-border bg-surface p-4">
        <p className="text-sm font-bold text-text">Resultado</p>
        <p className="mt-1 text-xs text-muted">
          Menos caos → más control, mejores decisiones y crecimiento.
        </p>
      </div>
    </div>
  );
}

function Row({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: "ok" | "warn" | "bad";
}) {
  const dot =
    tone === "ok" ? "bg-emerald-500" : tone === "warn" ? "bg-amber-500" : "bg-rose-500";

  return (
    <div className="flex items-center justify-between rounded-2xl border border-border bg-white px-4 py-3">
      <span className="text-sm text-muted">{label}</span>
      <span className="inline-flex items-center gap-2">
        <span className={`h-2 w-2 rounded-full ${dot}`} />
        <span className="text-sm font-bold text-text">{value}</span>
      </span>
    </div>
  );
}
