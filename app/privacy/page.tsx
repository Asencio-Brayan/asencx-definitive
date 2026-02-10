export default function PrivacyPage() {
  return (
    <main className="pt-24 pb-16 bg-bg">
      <div className="mx-auto max-w-3xl px-6">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-text">
          Política de Privacidad
        </h1>
        <p className="mt-3 text-muted">
          Última actualización: {new Date().getFullYear()}
        </p>

        <div className="mt-8 space-y-6 text-sm md:text-base text-text leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-semibold">1. ¿Quiénes somos?</h2>
            <p className="text-muted">
              AsencX brinda servicios de software a medida para negocios en LATAM.
              Si tienes dudas sobre esta Política, contáctanos al correo indicado en el apartado de contacto.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold">2. Qué datos recopilamos</h2>
            <p className="text-muted">
              Podemos recopilar datos cuando completas formularios o nos contactas por WhatsApp/correo:
              nombre, correo, teléfono, rubro, mensaje y cualquier información que decidas compartir.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold">3. Para qué usamos tus datos</h2>
            <ul className="list-disc pl-5 text-muted space-y-1">
              <li>Responder solicitudes de demo, cotización o soporte.</li>
              <li>Coordinar reuniones, seguimiento comercial y comunicaciones relacionadas.</li>
              <li>Mejorar nuestros servicios y experiencia del sitio.</li>
              <li>Cumplimiento de obligaciones legales cuando corresponda.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold">4. Base legal y consentimiento</h2>
            <p className="text-muted">
              Al enviarnos tu información aceptas su uso conforme a esta Política. Puedes retirar tu consentimiento
              solicitándolo por los canales oficiales.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold">5. Compartición con terceros</h2>
            <p className="text-muted">
              No vendemos tus datos. Podríamos usar proveedores para operar el sitio o formularios (ej. hosting,
              email, analítica). Estos proveedores solo procesan datos para prestar el servicio.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold">6. Seguridad</h2>
            <p className="text-muted">
              Implementamos medidas razonables de seguridad para proteger tus datos. Aun así, ningún sistema es 100% seguro.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold">7. Tus derechos</h2>
            <p className="text-muted">
              Puedes solicitar acceso, corrección o eliminación de tus datos, así como oponerte a ciertos usos,
              escribiéndonos por los medios de contacto.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold">8. Conservación</h2>
            <p className="text-muted">
              Conservamos tu información el tiempo necesario para atender tu solicitud, fines comerciales razonables o
              cumplimiento legal.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold">9. Cambios a esta Política</h2>
            <p className="text-muted">
              Podremos actualizar esta Política. Publicaremos la versión vigente en esta página.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
