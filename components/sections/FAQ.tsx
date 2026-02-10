"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ease = [0.16, 1, 0.3, 1] as const;

const faqs = [
  {
    q: "¿Cuánto tarda la implementación?",
    a: "Depende del rubro y módulos. Normalmente empezamos con una etapa inicial (ventas / reservas / inventario) y luego escalamos. Primero hacemos diagnóstico y te damos un plan claro por etapas.",
  },
  {
    q: "¿Funciona en cualquier tipo de negocio?",
    a: "Sí. Adaptamos el flujo según tu operación. Lo importante es resolver tus problemas reales: control, orden y visibilidad.",
  },
  {
    q: "¿Necesito cambiar todo mi proceso actual?",
    a: "No. Ajustamos la solución a tu realidad. Implementamos por etapas para que el cambio sea controlado y sin fricción.",
  },
  {
    q: "¿Qué incluye el soporte?",
    a: "Acompañamiento, resolución de incidencias, ajustes y capacitación. Queremos que tu equipo lo use bien desde el inicio.",
  },
  {
    q: "¿Puedo escalar después con más módulos?",
    a: "Sí. Diseñamos pensando en crecimiento: empiezas por lo esencial y agregas módulos cuando lo necesites.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="bg-bg">
      <div className="mx-auto max-w-7xl px-6 py-18 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease }}
        >
          
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-text md:text-4xl">
            Preguntas frecuentes
          </h2>
          <p className="mt-3 max-w-3xl text-muted md:text-lg">
            Resolvemos las dudas más comunes antes de una demo o cotización.
          </p>
        </motion.div>

        <div className="mt-10 space-y-3">
          {faqs.map((f, idx) => {
            const isOpen = open === idx;
            return (
              <div
                key={f.q}
                className="rounded-2xl border border-border bg-white shadow-[0_8px_24px_rgba(2,6,23,0.06)]"
              >
                <button
                  onClick={() => setOpen(isOpen ? null : idx)}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left"
                >
                  <span className="text-sm font-semibold text-text">
                    {f.q}
                  </span>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-surface text-text">
                    {isOpen ? "–" : "+"}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 text-sm leading-relaxed text-muted">
                        {f.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
