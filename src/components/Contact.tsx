import { useState } from "react";
import { Mail, Phone } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";

const Contact = () => {
  const [acceptedPrivacy, setAcceptedPrivacy] = useState(false);

  return (
    <section id="contacto" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="font-syne text-3xl md:text-4xl font-bold text-azul-puerto mb-12 text-center">
          Contacto
        </h2>

        <div className="max-w-2xl mx-auto">
          <div className="glass rounded-2xl p-8 md:p-12 text-center">
            <p className="font-source-sans text-lg text-muted-foreground mb-8">
              ¿Listo para impulsar tu negocio en la industria alimentaria?
              Agenda una reunión inicial sin compromiso.
            </p>

            {/* Contact Info */}
            <div className="flex flex-col sm:flex-row justify-center gap-6 mb-8">
              <a
                href="mailto:hola@thalassahub.com"
                className="flex items-center justify-center gap-2 text-azul-puerto hover:opacity-80 transition-opacity"
              >
                <Mail className="w-5 h-5" />
                <span className="font-source-sans">hola@thalassahub.com</span>
              </a>
              <a
                href="tel:+34693055276"
                className="flex items-center justify-center gap-2 text-azul-puerto hover:opacity-80 transition-opacity"
              >
                <Phone className="w-5 h-5" />
                <span className="font-source-sans">+34 693055276</span>
              </a>
            </div>

            {/* Privacy Checkbox */}
            <div className="flex items-center justify-center gap-3 mb-8">
              <Checkbox
                id="privacy"
                checked={acceptedPrivacy}
                onCheckedChange={(checked) =>
                  setAcceptedPrivacy(checked as boolean)
                }
                className="border-azul-puerto data-[state=checked]:bg-azul-puerto"
              />
              <label
                htmlFor="privacy"
                className="font-source-sans text-sm text-muted-foreground cursor-pointer"
              >
                He leído y acepto la{" "}
                <a
                  href="/politica-privacidad"
                  className="text-azul-puerto underline hover:opacity-80"
                >
                  Política de privacidad
                </a>
              </label>
            </div>

            {/* Calendly Button */}
            <a
              href={acceptedPrivacy ? "https://calendly.com/susana-serna-thalassahub/30min" : "#"}
              target={acceptedPrivacy ? "_blank" : undefined}
              rel={acceptedPrivacy ? "noopener noreferrer" : undefined}
              onClick={(e) => {
                if (!acceptedPrivacy) {
                  e.preventDefault();
                }
              }}
              className={`inline-block font-source-sans font-semibold px-8 py-4 rounded-lg transition-all duration-300 transform ${
                acceptedPrivacy
                  ? "bg-azul-puerto hover:bg-azul-puerto/90 text-white hover:scale-105 cursor-pointer"
                  : "bg-muted text-muted-foreground cursor-not-allowed"
              }`}
            >
              AGENDAR REUNIÓN INICIAL
            </a>

            {!acceptedPrivacy && (
              <p className="font-source-sans text-xs text-muted-foreground mt-4">
                Debes aceptar la política de privacidad para continuar
              </p>
            )}

            {/* LinkedIn */}
            <div className="mt-8 pt-8 border-t border-border">
              <a
                href="https://www.linkedin.com/company/thalassahub/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-azul-puerto hover:opacity-80 transition-opacity"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
                <span className="font-source-sans">Síguenos en LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
