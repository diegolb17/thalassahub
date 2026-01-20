import { Compass, TrendingUp, GraduationCap } from "lucide-react";

const businessLines = [
  {
    id: "strategy",
    title: "Strategy",
    description:
      "Donde se analiza el negocio completo, y se decide hacia dónde y cómo crecer.",
    icon: Compass,
    color: "brillo-cielo",
    colorClass: "bg-brillo-cielo",
    items: [
      "Estándares privados de seguridad alimentaria",
      "Desarrollo de programas de auditorías de seguridad alimentaria",
      "Compliance y seguridad alimentaria en franquicias",
      "Acompañamiento a entidades de certificación",
    ],
  },
  {
    id: "markets",
    title: "Markets",
    description:
      "Donde conectamos tu negocio con los mercados y clientes adecuados.",
    icon: TrendingUp,
    color: "champagne",
    colorClass: "bg-champagne",
    items: [
      "Dirección comercial",
      "Desarrollo de cuentas",
      "Negociación internacional",
      "Estrategia de mercados",
    ],
  },
  {
    id: "learning",
    title: "Learning",
    description:
      "Donde formamos a los profesionales para que desarrollen criterio y aporten valor real a sus organizaciones.",
    icon: GraduationCap,
    color: "nuevo-dia",
    colorClass: "bg-nuevo-dia",
    items: [
      "Seguridad Alimentaria",
      "Cursos oficiales de BRCGS, IFS, FSSC 22000",
      "Sostenibilidad y medioambiente",
      "Calidad",
      "Cursos a medida",
    ],
  },
];

const BusinessLines = () => {
  return (
    <section id="servicios" className="py-20 bg-horizonte-helado">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-syne text-3xl md:text-4xl font-bold text-azul-puerto mb-4">
            Nuestras líneas de negocio
          </h2>
          <p className="font-source-sans text-lg text-muted-foreground max-w-2xl mx-auto">
            Tres pilares estratégicos para impulsar tu negocio en la industria
            alimentaria
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {businessLines.map((line) => (
            <div
              key={line.id}
              className="glass rounded-2xl p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div
                className={`w-16 h-16 ${line.colorClass} rounded-xl flex items-center justify-center mb-6`}
              >
                <line.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-syne text-2xl font-bold text-azul-puerto mb-4">
                {line.title}
              </h3>
              <p className="font-source-sans text-muted-foreground mb-6">
                {line.description}
              </p>
              <ul className="space-y-3">
                {line.items.map((item, index) => (
                  <li
                    key={index}
                    className="font-source-sans text-sm text-foreground flex items-start"
                  >
                    <span
                      className={`w-2 h-2 ${line.colorClass} rounded-full mt-2 mr-3 flex-shrink-0`}
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BusinessLines;
