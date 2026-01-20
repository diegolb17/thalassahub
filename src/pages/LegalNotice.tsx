import Header from "@/components/Header";
import Footer from "@/components/Footer";

const LegalNotice = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-20 px-4">
        <div className="container max-w-4xl mx-auto">
          <h1 className="text-4xl font-syne font-bold text-azul-puerto mb-8">
            Aviso Legal
          </h1>
          
          <div className="prose prose-lg max-w-none space-y-6 text-foreground">
            <section>
              <h2 className="text-2xl font-syne font-semibold text-azul-puerto mb-4">
                Identificación del titular
              </h2>
              <p>
                En cumplimiento del artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y Comercio Electrónico, se informa que el titular de este sitio web es:
              </p>
              <ul className="list-disc pl-6 mt-4 space-y-2">
                <li><strong>Razón Social:</strong> Thalassa Hub S.L</li>
                <li><strong>Email:</strong> hola@thalassahub.com</li>
                <li><strong>Teléfono:</strong> +34 693055276</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-syne font-semibold text-azul-puerto mb-4">
                Objeto del sitio web
              </h2>
              <p>
                El presente sitio web tiene como finalidad informar sobre los servicios de Thalassa Hub S.L, especializada en consultoría para empresas de la Industria Alimentaria, y facilitar el contacto y reserva de reuniones profesionales.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-syne font-semibold text-azul-puerto mb-4">
                Propiedad intelectual
              </h2>
              <p>
                Todos los contenidos de esta web (textos, imágenes, logotipos, diseños, códigos) son propiedad de Thalassa Hub S.L o de terceros que han autorizado su uso. Queda prohibida su reproducción, distribución o transformación sin autorización expresa.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-syne font-semibold text-azul-puerto mb-4">
                Responsabilidad
              </h2>
              <p>
                Thalassa Hub S.L no se responsabiliza de errores, mal uso de la información o contenido de terceros accesible desde enlaces externos.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-syne font-semibold text-azul-puerto mb-4">
                Legislación aplicable
              </h2>
              <p>
                Este aviso legal se rige por la normativa española vigente. Para cualquier controversia que pudiera derivarse del acceso o uso de este sitio web, las partes se someten a los Juzgados y Tribunales del domicilio del usuario.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default LegalNotice;
