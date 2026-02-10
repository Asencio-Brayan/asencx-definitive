import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  // ✅ Edita aquí tus links reales
  const links = {
    x: "https://x.com/",
    instagram: "https://instagram.com/",
    youtube: "https://youtube.com/",
    linkedin: "https://linkedin.com/",
    email: "mailto:info@asencx.com",
    whatsapp:
      "https://wa.me/51903389999?text=Hola%20AsencX%2C%20quiero%20una%20demo%20y%20cotizaci%C3%B3n.",
  };

  return (
    <footer className="bg-[#0B1220] text-white">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Left */}
          <div>
            <p className="text-5xl font-bold tracking-tight leading-[1.05] md:text-6xl">
              Sistemas de software
              <br />
              para negocios reales
            </p>

            <p className="mt-6 max-w-xl text-white/75 text-lg leading-relaxed">
              AsencX implementa soluciones para ventas, reservas, inventario y
              gestión. Diseñadas para crecer por etapas, con soporte cercano y
              enfoque en resultados.
            </p>
          </div>

          {/* Right */}
          <div className="lg:pl-8">
            <p className="text-white/70 text-sm">
              Envíanos un correo electrónico:
            </p>

            <p className="mt-2 text-3xl font-bold md:text-4xl">
              asencx.dev.@gmail.com
            </p>

            <p className="mt-8 text-white/70 text-sm">
              También puedes encontrarnos aquí:
            </p>

            {/* ✅ Solo los 6 iconos */}
            <div className="mt-4 flex flex-wrap gap-4">
              <SocialIcon href={links.x} label="X">
                <IconX />
              </SocialIcon>

              <SocialIcon href={links.instagram} label="Instagram">
                <IconInstagram />
              </SocialIcon>

              <SocialIcon href={links.youtube} label="YouTube">
                <IconYouTube />
              </SocialIcon>

              <SocialIcon href={links.linkedin} label="LinkedIn">
                <IconLinkedIn />
              </SocialIcon>

              <SocialIcon href={links.email} label="Correo">
                <IconMail />
              </SocialIcon>

              <SocialIcon href={links.whatsapp} label="WhatsApp">
                <IconWhatsApp />
              </SocialIcon>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-14 h-px w-full bg-white/15" />

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 font-bold">
              A
            </span>
            <div className="leading-tight">
              <p className="font-semibold">AsencX</p>
              <p className="text-xs text-white/60">Software Empresarial</p>
            </div>
          </div>

          {/* Copyright */}
          <p className="text-sm text-white/70">
            © {year} AsencX. Todos los derechos reservados.
          </p>

          {/* Links */}
          <div className="flex flex-wrap gap-6 text-sm text-white/70">
            <a href="/privacy" className="hover:text-white transition">
              Política de Privacidad
            </a>
            <a href="/terms" className="hover:text-white transition">
              Términos
            </a>
            <a href="#contacto" className="hover:text-white transition">
              Contacto
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  const isHttp = href.startsWith("http");

  return (
    <a
      href={href}
      target={isHttp ? "_blank" : undefined}
      rel={isHttp ? "noreferrer" : undefined}
      aria-label={label}
      title={label}
      className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/5 text-white/90 hover:bg-white/10 hover:border-white/25 transition"
    >
      <span className="h-5 w-5">{children}</span>
    </a>
  );
}

function IconX() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.9 2H22l-6.8 7.8L23 22h-6.8l-5.3-7-6.1 7H2l7.4-8.5L1 2h7l4.8 6.4L18.9 2Zm-1.2 18h1.7L7.1 3.9H5.3L17.7 20Z" />
    </svg>
  );
}

function IconInstagram() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9A5.5 5.5 0 0 1 16.5 22h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9A3.5 3.5 0 0 0 20 16.5v-9A3.5 3.5 0 0 0 16.5 4h-9Z" />
      <path d="M12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
      <path d="M17.6 6.4a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z" />
    </svg>
  );
}

function IconYouTube() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M21.6 7.2a3 3 0 0 0-2.1-2.1C17.8 4.6 12 4.6 12 4.6s-5.8 0-7.5.5A3 3 0 0 0 2.4 7.2 31 31 0 0 0 2 12a31 31 0 0 0 .4 4.8 3 3 0 0 0 2.1 2.1c1.7.5 7.5.5 7.5.5s5.8 0 7.5-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 22 12a31 31 0 0 0-.4-4.8ZM10.2 15.3V8.7L15.8 12l-5.6 3.3Z" />
    </svg>
  );
}

function IconLinkedIn() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M4.98 3.5A2.5 2.5 0 1 1 5 8.5a2.5 2.5 0 0 1-.02-5ZM3.5 9h3v11h-3V9Zm7 0h2.9v1.6h.1c.4-.8 1.5-1.8 3.1-1.8 3.3 0 3.9 2.2 3.9 5V20h-3v-5.2c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V20h-3V9Z" />
    </svg>
  );
}

function IconMail() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4-8 5L4 8V6l8 5 8-5v2Z" />
    </svg>
  );
}

function IconWhatsApp() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.5 15.3L2 22l4.9-1.4A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 1 1 12 20Zm4.4-5.2c-.2-.1-1.2-.6-1.4-.7-.2-.1-.3-.1-.5.1-.1.2-.6.7-.7.9-.1.1-.2.2-.4.1-1.2-.5-2.2-1.2-3.1-2.2-.2-.2-.3-.4-.1-.5.1-.1.4-.4.5-.6.1-.1.1-.2.2-.3.1-.1 0-.2 0-.3 0-.1-.5-1.2-.6-1.6-.2-.4-.3-.3-.5-.3h-.4c-.1 0-.3.1-.4.2-.2.2-.6.6-.6 1.5s.6 1.8.7 1.9c.1.1 1.2 1.8 2.9 2.9 1.7 1.1 1.7.7 2 .7.3 0 1-.4 1.1-.8.2-.4.2-.8.1-.9-.1-.1-.2-.1-.4-.2Z" />
    </svg>
  );
}
