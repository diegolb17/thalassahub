import { Calendar, MapPin } from "lucide-react";

const Events = () => {
  return (
    <section id="eventos" className="py-20 bg-horizonte-helado">
      <div className="container mx-auto px-4">
        <h2 className="font-syne text-3xl md:text-4xl font-bold text-azul-puerto mb-12 text-center">
          Próximos Eventos
        </h2>

        <div className="max-w-2xl mx-auto">
          <div className="glass rounded-2xl p-8 hover:shadow-xl transition-all duration-300">
            <div className="flex items-start gap-6">
              <div className="bg-nuevo-dia text-white rounded-xl p-4 text-center min-w-[80px]">
                <span className="font-syne text-2xl font-bold block">23-26</span>
                <span className="font-source-sans text-sm">MAR</span>
              </div>
              <div>
                <h3 className="font-syne text-xl font-bold text-azul-puerto mb-2">
                  Feria Alimentaria 2026
                </h3>
                <div className="flex items-center gap-2 text-muted-foreground mb-2">
                  <Calendar className="w-4 h-4" />
                  <span className="font-source-sans text-sm">
                    23 - 26 de Marzo, 2026
                  </span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  <span className="font-source-sans text-sm">
                    Barcelona, España
                  </span>
                </div>
                <p className="font-source-sans text-foreground mt-4">
                  Encuéntranos en la feria líder del sector alimentario. Una
                  oportunidad única para conectar con profesionales del sector.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Events;
