"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";

const ease = [0.16, 1, 0.3, 1] as const;

export default function DemoModal({
  open,
  onClose,
  whatsappNumber,
}: {
  open: boolean;
  onClose: () => void;
  whatsappNumber: string; // formato: 519xxxxxxxx
}) {
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  const waLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Hola AsencX, quiero una demo según mi rubro. ¿Me ayudas?"
  )}`;

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Overlay */}
          <motion.button
            aria-label="Cerrar demo"
            className="fixed inset-0 z-[60] bg-black/50"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Panel */}
          <motion.div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.25, ease } }}
            exit={{ opacity: 0, y: 10, transition: { duration: 0.2, ease } }}
          >
            <div className="w-full max-w-4xl overflow-hidden rounded-3xl border border-border bg-white shadow-[0_30px_90px_rgba(0,0,0,0.35)]">
              {/* Top bar */}
              <div className="flex items-center justify-between border-b border-border bg-surface px-5 py-4">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-black text-white font-extrabold">
                    A
                  </span>
                  <div className="leading-tight">
                    <p className="text-sm font-bold text-text">Demo AsencX</p>
                    <p className="text-[11px] text-muted">
                      Vista rápida de cómo se vería tu sistema
                    </p>
                  </div>
                </div>

                <button
                  onClick={onClose}
                  className="rounded-2xl border border-border bg-white px-3 py-2 text-sm font-semibold text-text hover:bg-surface transition"
                >
                  Cerrar
                </button>
              </div>

              {/* Content */}
              <div className="grid gap-6 p-6 lg:grid-cols-[1.1fr_0.9fr]">
                {/* Left: previews */}
                <div>
                  <p className="text-xs font-semibold tracking-wide text-muted">
                    PREVIEW (SIMULADO)
                  </p>
                  <h3 className="mt-2 text-xl font-black text-text">
                    Panel, módulos y reportes en un solo lugar.
                  </h3>
                  <p className="mt-2 text-sm text-muted">
                    Te mostramos una demo según tu rubro: ventas, reservas, inventario y
                    gestión. Sin compromiso.
                  </p>

                  <div className="mt-5 grid gap-3 sm:grid-cols-3">
                    <PreviewCard title="Ventas" desc="Cotizaciones, pipeline, caja" />
                    <PreviewCard title="Reservas" desc="Agenda, confirmación, historial" />
                    <PreviewCard title="Inventario" desc="Stock crítico, entradas/salidas" />
                  </div>

                  <div className="mt-5 rounded-2xl border border-border bg-surface p-4">
                    <p className="text-sm font-bold text-text">
                      ¿Qué incluye la demo?
                    </p>
                    <ul className="mt-3 space-y-2">
                      <Bullet>Diagnóstico rápido de tu operación</Bullet>
                      <Bullet>Propuesta por etapas (módulos)</Bullet>
                      <Bullet>Demo del panel y flujo principal</Bullet>
                      <Bullet>Recomendación según tu rubro</Bullet>
                    </ul>
                  </div>
                </div>

                {/* Right: CTA */}
                <div className="rounded-3xl border border-border bg-white p-5">
                  <p className="text-xs font-semibold tracking-wide text-muted">
                    SIGUIENTE PASO
                  </p>
                  <h4 className="mt-2 text-lg font-black text-text">
                    Pide tu demo y te respondemos hoy.
                  </h4>
                  <p className="mt-2 text-sm text-muted">
                    Elige el canal más rápido. Si prefieres, completa el formulario y te
                    contactamos.
                  </p>

                  <div className="mt-5 grid gap-3">
                    <a
                      href={waLink}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center rounded-2xl bg-black px-5 py-3 text-sm font-extrabold text-white shadow-[0_14px_35px_rgba(0,0,0,0.22)] transition hover:-translate-y-0.5 hover:bg-[#111]"
                    >
                      Hablar por WhatsApp
                    </a>

                    <a
                      href="#contacto"
                      onClick={onClose}
                      className="inline-flex items-center justify-center rounded-2xl border border-border bg-white px-5 py-3 text-sm font-semibold text-text hover:bg-surface transition"
                    >
                      Ir al formulario
                    </a>
                  </div>

                  <div className="mt-5 rounded-2xl border border-border bg-surface p-4">
                    <p className="text-sm font-bold text-text">Respuesta típica</p>
                    <p className="mt-1 text-xs text-muted">
                      1) Te preguntamos tu rubro • 2) Te mostramos demo • 3) Definimos etapas
                      • 4) Implementación guiada.
                    </p>
                  </div>

                  <p className="mt-4 text-[11px] text-muted">
                    Tip: Presiona <span className="font-semibold text-text">ESC</span> para cerrar.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function PreviewCard({ title, desc }: { title: string; desc: string }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-2xl border border-border bg-white p-4 shadow-[0_10px_25px_rgba(2,6,23,0.06)]"
    >
      <div className="flex items-center justify-between">
        <p className="text-sm font-black text-text">{title}</p>
        <span className="h-2.5 w-2.5 rounded-full bg-accent" />
      </div>
      <p className="mt-2 text-xs text-muted">{desc}</p>

      <div className="mt-4 grid gap-2">
        <div className="h-2 w-full rounded bg-surface" />
        <div className="h-2 w-4/5 rounded bg-surface" />
        <div className="h-2 w-3/5 rounded bg-surface" />
      </div>
    </motion.div>
  );
}

function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-2 text-sm text-muted">
      <span className="mt-1 h-2 w-2 rounded-full bg-black" />
      <span>{children}</span>
    </li>
  );
}
