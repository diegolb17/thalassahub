import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-azul-puerto text-primary-foreground">
      {/* Footer Image */}
      <div className="w-full">
        <img
          src="/PIE.png"
          alt="Thalassa Hub Footer"
          className="w-full h-auto object-cover"
        />
      </div>

      {/* Legal Info */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div>
            <h3 className="font-syne text-xl font-bold mb-4">Thalassa Hub</h3>
            <p className="font-source-sans text-sm text-primary-foreground/80 leading-relaxed">
              <strong>Objeto del sitio web:</strong> El presente sitio web tiene
              como finalidad informar sobre los servicios de Thalassa Hub S.L,
              especializada en consultoría para empresas de la Industria
              Alimentaria, y facilitar el contacto y reserva de reuniones
              profesionales.
            </p>
          </div>
          <div>
            <p className="font-source-sans text-sm text-primary-foreground/80 leading-relaxed mb-4">
              <strong>Propiedad intelectual:</strong> Todos los contenidos de
              esta web (textos, imágenes, logotipos, diseños, códigos) son
              propiedad de Thalassa Hub S.L o de terceros que han autorizado su
              uso. Queda prohibida su reproducción, distribución o
              transformación sin autorización expresa.
            </p>
            <p className="font-source-sans text-sm text-primary-foreground/80 leading-relaxed">
              <strong>Responsabilidad:</strong> Thalassa Hub S.L no se
              responsabiliza de errores, mal uso de la información o contenido
              de terceros accesible desde enlaces externos.
            </p>
          </div>
        </div>

        {/* Legal Links */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 border-t border-primary-foreground/20">
          <div className="flex gap-6 mb-4 sm:mb-0">
            <Link
              to="/aviso-legal"
              className="font-source-sans text-sm hover:underline"
            >
              Aviso legal
            </Link>
            <Link
              to="/politica-privacidad"
              className="font-source-sans text-sm hover:underline"
            >
              Política de privacidad
            </Link>
          </div>
          <p className="font-source-sans text-sm text-primary-foreground/80">
            © {new Date().getFullYear()} Thalassa Hub S.L. Todos los derechos
            reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
