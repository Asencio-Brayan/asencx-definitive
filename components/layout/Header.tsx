"use client";

import DemoModal from "@/components/ui/DemoModal";
import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ease = [0.16, 1, 0.3, 1] as const;

type NavItem = {
  id: string;
  label: string;
};

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  // ✅ Modal demo
  const [demoOpen, setDemoOpen] = useState(false);
  const WHATSAPP = "51903389999";

  const navItems: NavItem[] = useMemo(
    () => [
      { id: "soluciones", label: "Soluciones" },
      { id: "proceso", label: "Proceso" },
      { id: "demos", label: "Demos" },
      { id: "casos", label: "Casos" },
      { id: "contacto", label: "Contacto" },
    ],
    []
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Bloquea el scroll del body cuando el menú móvil está abierto
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Scroll spy (sección activa)
  useEffect(() => {
    const ids = navItems.map((n) => n.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    if (!elements.length) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort(
            (a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0)
          )[0];

        if (visible?.target?.id) setActiveId(visible.target.id);
      },
      {
        root: null,
        rootMargin: "-20% 0px -65% 0px",
        threshold: [0.05, 0.12, 0.2, 0.35],
      }
    );

    elements.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [navItems]);

  const close = () => setOpen(false);

  const goTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;

    close();

    const y = el.getBoundingClientRect().top + window.scrollY - 72;
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  const openDemo = () => {
    close();
    setDemoOpen(true);
  };

  return (
    <>
      <motion.header
        initial={{ y: -8, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease }}
        className={[
          "fixed top-0 left-0 z-50 w-full transition-all duration-300",
          scrolled
            ? "bg-white/80 backdrop-blur-md border-b border-border shadow-[0_6px_30px_rgba(2,6,23,0.06)]"
            : "bg-transparent",
        ].join(" ")}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          {/* Logo */}
          <button
            type="button"
            onClick={() => {
              close();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex items-center gap-2 text-left"
            aria-label="Ir al inicio"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-white font-bold">
              A
            </span>
            <div className="leading-tight">
              <p className="text-sm font-semibold text-text">AsencX</p>
              <p className="text-[11px] text-muted">Software Empresarial</p>
            </div>
          </button>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-2 text-sm md:flex">
            {navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goTo(item.id)}
                  className={[
                    "rounded-2xl px-4 py-2 transition",
                    isActive
                      ? "bg-black text-white font-semibold shadow-[0_10px_25px_rgba(0,0,0,0.15)]"
                      : "text-muted hover:text-text hover:bg-surface",
                  ].join(" ")}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-3">
            {/* Desktop WhatsApp */}
            <a
              href="https://wa.me/51903389999?text=Hola%20AsencX%2C%20quiero%20una%20demo%20y%20cotizaci%C3%B3n."
              className="hidden rounded-2xl border border-border bg-white px-4 py-2 text-sm font-medium text-text transition hover:bg-surface md:inline-flex"
            >
              WhatsApp
            </a>

            {/* ✅ Desktop CTA abre MODAL */}
            <button
              type="button"
              onClick={openDemo}
              className="hidden md:inline-flex items-center justify-center rounded-2xl bg-black px-4 py-2 text-sm font-extrabold text-white shadow-[0_14px_35px_rgba(0,0,0,0.22)] transition hover:-translate-y-0.5 hover:bg-[#111]"
            >
              Solicitar demo
            </button>

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex md:hidden items-center justify-center rounded-2xl border border-border bg-white px-3 py-2 text-text shadow-soft hover:bg-surface transition"
              aria-label="Abrir menú"
              aria-expanded={open}
            >
              <HamburgerIcon open={open} />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile overlay + panel */}
      <AnimatePresence>
        {open && (
          <>
            <motion.button
              aria-label="Cerrar menú"
              className="fixed inset-0 z-40 bg-black/30"
              onClick={close}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            <motion.div
              className="fixed top-16 left-0 right-0 z-50 mx-auto max-w-7xl px-6"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.25, ease } }}
              exit={{ opacity: 0, y: -8, transition: { duration: 0.2, ease } }}
            >
              <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-soft">
                <div className="p-3">
                  <nav className="grid gap-1">
                    {navItems.map((item) => {
                      const isActive = activeId === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => goTo(item.id)}
                          className={[
                            "w-full rounded-xl px-3 py-3 text-left text-sm transition",
                            isActive
                              ? "bg-black text-white font-semibold"
                              : "text-text hover:bg-surface",
                          ].join(" ")}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </nav>

                  <div className="mt-3 grid gap-2">
                    <a
                      href="#whatsapp"
                      onClick={close}
                      className="inline-flex items-center justify-center rounded-2xl border border-border bg-white px-4 py-3 text-sm font-semibold text-text hover:bg-surface transition"
                    >
                      Cotizar por WhatsApp
                    </a>

                    {/* ✅ Mobile CTA abre MODAL */}
                    <button
                      type="button"
                      onClick={openDemo}
                      className="inline-flex items-center justify-center rounded-2xl bg-black px-4 py-3 text-sm font-extrabold text-white shadow-[0_14px_35px_rgba(0,0,0,0.22)] hover:bg-[#111] transition"
                    >
                      Solicitar demo
                    </button>
                  </div>
                </div>

                <div className="border-t border-border bg-surface px-4 py-3 text-xs text-muted">
                  Implementación guiada • Soporte cercano • Escalable
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ✅ Modal Demo */}
      <DemoModal
        open={demoOpen}
        onClose={() => setDemoOpen(false)}
        whatsappNumber={WHATSAPP}
      />
    </>
  );
}

function HamburgerIcon({ open }: { open: boolean }) {
  return (
    <span className="relative block h-5 w-5">
      <span
        className={[
          "absolute left-0 top-1 block h-[3px] w-5 rounded bg-text transition",
          open ? "translate-y-2 rotate-45" : "",
        ].join(" ")}
      />
      <span
        className={[
          "absolute left-0 top-2.5 block h-[3px] w-5 rounded bg-text transition",
          open ? "opacity-0" : "opacity-100",
        ].join(" ")}
      />
      <span
        className={[
          "absolute left-0 top-4 block h-[3px] w-5 rounded bg-text transition",
          open ? "-translate-y-2 -rotate-45" : "",
        ].join(" ")}
      />
    </span>
  );
}
