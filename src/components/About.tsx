const About = () => {
  return (
    <section id="sobre-nosotros" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-syne text-3xl md:text-4xl font-bold text-azul-puerto mb-8 text-center">
            Sobre Nosotros
          </h2>

          <div className="glass rounded-2xl p-8 md:p-12">
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="w-48 h-48 bg-horizonte-helado rounded-full flex items-center justify-center flex-shrink-0">
                <span className="font-syne text-6xl font-bold text-azul-puerto">
                  SS
                </span>
              </div>
              <div>
                <h3 className="font-syne text-2xl font-bold text-azul-puerto mb-4">
                  Susana Serna
                </h3>
                <p className="font-source-sans text-lg text-foreground mb-4">
                  <strong>CEO & Fundadora</strong> | Ingeniera en Industria Alimentaria
                </p>
                <p className="font-source-sans text-muted-foreground leading-relaxed">
                  Con más de 25 años de trayectoria en certificación internacional
                  y gestión de la cadena de suministro alimentaria, desde la
                  producción primaria hasta HORECA. Su enfoque se basa en el
                  criterio práctico y una sólida red de colaboradores senior del
                  sector.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
