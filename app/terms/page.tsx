export default function TermsPage() {
  return (
    <main className="pt-24 pb-16 bg-bg">
      <div className="mx-auto max-w-3xl px-6">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-text">
          Términos y Condiciones
        </h1>
        <p className="mt-3 text-muted">
          Última actualización: {new Date().getFullYear()}
        </p>

        <div className="mt-8 space-y-6 text-sm md:text-base text-text leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-semibold">1. Aceptación</h2>
            <p className="text-muted">
              Al acceder a este sitio y/o solicitar una demo o cotización, aceptas estos Términos.
              Si no estás de acuerdo, por favor no uses el sitio.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold">2. Servicios</h2>
            <p className="text-muted">
              AsencX brinda software a medida y servicios relacionados (implementación, soporte, mejoras).
              Cualquier entrega, precio o alcance se define mediante propuesta/contrato específico.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold">3. Uso permitido</h2>
            <ul className="list-disc pl-5 text-muted space-y-1">
              <li>No usar el sitio con fines ilegales o maliciosos.</li>
              <li>No intentar vulnerar seguridad, scraping agresivo o ataques.</li>
              <li>No suplantar identidad ni enviar información falsa.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold">4. Propiedad intelectual</h2>
            <p className="text-muted">
              El contenido del sitio (marca, diseño, textos) es propiedad de AsencX o sus licenciantes.
              Los proyectos desarrollados para clientes se rigen por el contrato/propuesta firmada.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold">5. Enlaces y terceros</h2>
            <p className="text-muted">
              Podemos incluir enlaces a terceros (ej. WhatsApp, formularios). No controlamos su contenido ni políticas.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold">6. Garantías y responsabilidad</h2>
            <p className="text-muted">
              El sitio se ofrece “tal cual”. No garantizamos disponibilidad ininterrumpida.
              En ningún caso seremos responsables por daños indirectos derivados del uso del sitio.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold">7. Cambios</h2>
            <p className="text-muted">
              Podemos modificar estos Términos. La versión vigente se publica en esta página.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold">8. Contacto</h2>
            <p className="text-muted">
              Para consultas, escríbenos mediante el formulario de contacto o por WhatsApp.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
