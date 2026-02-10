"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const ease = [0.16, 1, 0.3, 1] as const;

const FORM_ACTION = "https://formspree.io/f/mzdazwke"; //LINK DE PAGINA FORMS

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch(FORM_ACTION, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        form.reset();
        setSent(true);
        setTimeout(() => setSent(false), 5000);
      } else {
        alert("No se pudo enviar. Intenta de nuevo.");
      }
    } catch {
      alert("Error de red. Intenta de nuevo.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="contacto" className="bg-bg">
      <div className="mx-auto max-w-7xl px-6 py-18 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease }}
        >
          <p className="text-xs font-semibold tracking-wide text-muted">CONTACTO</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-text md:text-4xl">
            Solicita una demo o cotización
          </h2>
          <p className="mt-3 max-w-3xl text-muted md:text-lg">
            Cuéntanos tu rubro y qué necesitas. Te responderemos con una propuesta clara por etapas.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {/* Info */}
          <div className="rounded-2xl border border-border bg-white p-6 shadow-[0_8px_24px_rgba(2,6,23,0.06)]">
            <h3 className="text-base font-semibold text-text">Respuesta rápida (LATAM)</h3>
            <p className="mt-2 text-sm text-muted leading-relaxed">
              Podemos atender por WhatsApp y agendar una demo. También enviamos propuesta por correo.
            </p>

            <div className="mt-6 grid gap-3">
              <div className="rounded-2xl border border-border bg-surface p-4">
                <p className="text-sm font-semibold text-text">Horarios</p>
                <p className="mt-1 text-sm text-muted">Lunes a Sábado • 9:00 a 19:00</p>
              </div>
              <div className="rounded-2xl border border-border bg-surface p-4">
                <p className="text-sm font-semibold text-text">Canales</p>
                <p className="mt-1 text-sm text-muted">WhatsApp • Email • Videollamada</p>
              </div>
            </div>

            <a
              href="https://wa.me/51903389999?text=Hola%20AsencX%2C%20quiero%20una%20demo%20y%20cotizaci%C3%B3n."
              className="mt-6 inline-flex w-full items-center justify-center rounded-2xl bg-brand px-5 py-3 text-sm font-medium text-black shadow-soft hover:bg-brand2 transition"
            >
              Cotizar por WhatsApp
            </a>
          </div>

          {/* Form real */}
          <form
            action={FORM_ACTION}
            method="POST"
            onSubmit={onSubmit}
            className="rounded-2xl border border-border bg-white p-6 shadow-[0_8px_24px_rgba(2,6,23,0.06)]"
          >
            <div className="grid gap-4">
              <Field name="nombre" label="Nombre" placeholder="Tu nombre" />
              <Field name="empresa" label="Empresa" placeholder="Nombre del negocio" />
              <Field name="telefono" label="WhatsApp / Teléfono" placeholder="+51 999 999 999" />
              <Field name="email" label="Correo" placeholder="tu@correo.com" type="email" />
              <Field
                name="mensaje"
                label="¿Qué necesitas?"
                placeholder="Ventas, reservas, inventario, gestión…"
                textarea
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-6 inline-flex w-full items-center justify-center rounded-2xl bg-brand px-5 py-3 text-sm font-medium text-black  shadow-soft hover:bg-brand2 transition disabled:opacity-60"
            >
              {loading ? "Enviando..." : "Enviar solicitud"}
            </button>

            {sent && (
              <p className="mt-3 text-sm font-medium text-emerald-600">
                ✅ Listo. Te contactaremos pronto.
              </p>
            )}
          </form>
        </div>

        <div id="whatsapp" className="h-1 w-full" />
      </div>
    </section>
  );
}

function Field({
  name,
  label,
  placeholder,
  type = "text",
  textarea,
}: {
  name: string;
  label: string;
  placeholder: string;
  type?: string;
  textarea?: boolean;
}) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-medium text-text">{label}</span>
      {textarea ? (
        <textarea
          name={name}
          placeholder={placeholder}
          rows={4}
          required
          className="rounded-2xl border border-border bg-white px-4 py-3 text-sm text-text outline-none focus:ring-2 focus:ring-accent/30"
        />
      ) : (
        <input
          name={name}
          placeholder={placeholder}
          type={type}
          required
          className="rounded-2xl border border-border bg-white px-4 py-3 text-sm text-text outline-none focus:ring-2 focus:ring-accent/30"
        />
      )}
    </label>
  );
}
