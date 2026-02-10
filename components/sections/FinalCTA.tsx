"use client";

import { motion } from "framer-motion";

const ease = [0.16, 1, 0.3, 1] as const;

export default function FinalCTA() {
  return (
    <section className="bg-bg">
      <div className="mx-auto max-w-7xl px-6 py-18 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease }}
          className="relative overflow-hidden rounded-2xl border border-border bg-[#0B1220] p-8 md:p-10 shadow-soft"
        >
          {/* Glow */}
          <div className="pointer-events-none absolute inset-0">
            <div
              className="absolute -top-24 -left-24 h-72 w-72 rounded-full blur-3xl opacity-25"
              style={{ background: "rgb(var(--accent))" }}
            />
            <div
              className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full blur-3xl opacity-20"
              style={{ background: "rgb(255 255 255)" }}
            />
          </div>

          <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <p className="text-white/70 text-xs font-semibold tracking-wide">
                LISTO PARA ESCALAR
              </p>
              <h3 className="mt-2 text-2xl font-bold text-white md:text-3xl">
                Convierte el desorden en control. Y el control en ventas.
              </h3>
              <p className="mt-2 text-white/70">
                Pide una demo por tu rubro y recibe un plan por etapas para
                implementar sin fricción.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="#contacto"
                className="inline-flex items-center justify-center rounded-2xl bg-white px-6 py-3 text-sm font-semibold text-[#0B1220] hover:bg-white/90 transition"
              >
                Solicitar demo
              </a>
              <a
                href="https://wa.me/51903389999?text=Hola%20AsencX%2C%20quiero%20una%20demo%20y%20cotizaci%C3%B3n."
                className="inline-flex items-center justify-center rounded-2xl border border-white/20 bg-transparent px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition"
              >
                Cotizar por WhatsApp
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
