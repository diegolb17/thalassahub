import Header from "@/components/Header";
import Footer from "@/components/Footer";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-20 px-4">
        <div className="container max-w-4xl mx-auto">
          <h1 className="text-4xl font-syne font-bold text-azul-puerto mb-8">
            Política de Privacidad
          </h1>
          
          <div className="prose prose-lg max-w-none space-y-6 text-foreground">
            <section>
              <h2 className="text-2xl font-syne font-semibold text-azul-puerto mb-4">
                Responsable del tratamiento
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Identidad:</strong> Thalassa Hub S.L</li>
                <li><strong>Email:</strong> hola@thalassahub.com</li>
                <li><strong>Teléfono:</strong> +34 693055276</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-syne font-semibold text-azul-puerto mb-4">
                Finalidad del tratamiento
              </h2>
              <p>
                Los datos personales que nos proporcione serán tratados con las siguientes finalidades:
              </p>
              <ul className="list-disc pl-6 mt-4 space-y-2">
                <li>Gestionar las solicitudes de contacto y reuniones</li>
                <li>Enviar información comercial sobre nuestros servicios (si ha dado su consentimiento)</li>
                <li>Mantener la relación comercial establecida</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-syne font-semibold text-azul-puerto mb-4">
                Legitimación
              </h2>
              <p>
                El tratamiento de sus datos está legitimado por:
              </p>
              <ul className="list-disc pl-6 mt-4 space-y-2">
                <li>Su consentimiento expreso al aceptar esta política de privacidad</li>
                <li>El interés legítimo de Thalassa Hub S.L en mantener relaciones comerciales</li>
                <li>La ejecución de un contrato o medidas precontractuales</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-syne font-semibold text-azul-puerto mb-4">
                Conservación de datos
              </h2>
              <p>
                Sus datos serán conservados mientras exista una relación comercial con usted y durante los plazos legalmente establecidos para el cumplimiento de obligaciones legales.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-syne font-semibold text-azul-puerto mb-4">
                Derechos del interesado
              </h2>
              <p>
                Tiene derecho a acceder, rectificar y suprimir sus datos, así como otros derechos reconocidos en la normativa vigente. Puede ejercer estos derechos contactando con nosotros en hola@thalassahub.com.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-syne font-semibold text-azul-puerto mb-4">
                Destinatarios
              </h2>
              <p>
                Sus datos no serán cedidos a terceros salvo obligación legal o para la prestación de los servicios contratados.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
