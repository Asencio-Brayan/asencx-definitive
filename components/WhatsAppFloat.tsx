"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const PHONE = "51903389999"; // ✅ tu número
const MESSAGE =
  "Hola AsencX, vengo desde la web y quiero una demo + cotización. Mi rubro es: ____";

function buildWhatsAppLink() {
  const text = encodeURIComponent(MESSAGE);
  return `https://wa.me/${PHONE}?text=${text}`;
}

export default function WhatsAppFloat() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 250);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const href = buildWhatsAppLink();

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href={href}
          target="_blank"
          rel="noreferrer"
          initial={{ opacity: 0, y: 16, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.98 }}
          transition={{ duration: 0.25 }}
          className="fixed bottom-5 right-5 z-[60] flex items-center gap-3 rounded-2xl border border-border bg-white px-4 py-3 shadow-[0_14px_40px_rgba(2,6,23,0.18)] hover:shadow-[0_18px_55px_rgba(2,6,23,0.22)] transition"
          aria-label="Hablar por WhatsApp"
          title="Hablar con ventas por WhatsApp"
        >
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#22c55e] text-white shadow-[0_10px_30px_rgba(34,197,94,0.35)]">
            <WhatsAppIcon />
          </span>

          <span className="hidden sm:block leading-tight">
            <span className="block text-sm font-semibold text-text">
              Hablar con Ventas
            </span>
            <span className="block text-xs text-muted">
              Respuesta rápida por WhatsApp
            </span>
          </span>

          <span className="ml-1 hidden sm:inline-flex text-xs font-semibold text-text/70">
            →
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-6 w-6">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4-1.1l-.3-.2-2.8.7.7-2.7-.2-.3A8 8 0 1 1 12 20Zm4.5-5.1c-.2-.1-1.2-.6-1.4-.7-.2-.1-.3-.1-.5.1-.1.2-.6.7-.7.9-.1.1-.2.2-.4.1-1.2-.5-2.2-1.2-3.1-2.2-.2-.2-.3-.4-.1-.5.1-.1.4-.4.5-.6.1-.1.1-.2.2-.3.1-.1 0-.2 0-.3 0-.1-.5-1.2-.6-1.6-.2-.4-.3-.3-.5-.3h-.4c-.1 0-.3.1-.4.2-.2.2-.6.6-.6 1.5s.6 1.8.7 1.9c.1.1 1.2 1.8 2.9 2.9 1.7 1.1 1.7.7 2 .7.3 0 1-.4 1.1-.8.2-.4.2-.8.1-.9-.1-.1-.2-.1-.4-.2Z" />
    </svg>
  );
}
