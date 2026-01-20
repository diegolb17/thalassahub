import { useState, useEffect } from "react";
import { X } from "lucide-react";

const CookieConsent = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookieConsent");
    if (!consent) {
      // Show after a small delay for better UX
      const timer = setTimeout(() => setIsVisible(true), 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem("cookieConsent", "accepted");
    setIsVisible(false);
  };

  const rejectCookies = () => {
    localStorage.setItem("cookieConsent", "rejected");
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 animate-slide-in">
      <div className="container mx-auto max-w-4xl">
        <div className="glass bg-white/95 rounded-2xl p-6 shadow-2xl border border-border">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="flex-1">
              <h3 className="font-syne text-lg font-bold text-azul-puerto mb-2">
                🍪 Uso de Cookies
              </h3>
              <p className="font-source-sans text-sm text-muted-foreground">
                Utilizamos cookies para mejorar tu experiencia en nuestro sitio
                web. Al continuar navegando, aceptas nuestra{" "}
                <a
                  href="/politica-privacidad"
                  className="text-azul-puerto underline hover:opacity-80"
                >
                  Política de privacidad
                </a>
                .
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={rejectCookies}
                className="font-source-sans text-sm px-4 py-2 rounded-lg border border-border hover:bg-muted transition-colors"
              >
                Rechazar
              </button>
              <button
                onClick={acceptCookies}
                className="font-source-sans text-sm px-6 py-2 rounded-lg bg-azul-puerto text-white hover:bg-azul-puerto/90 transition-colors"
              >
                Aceptar
              </button>
            </div>
            <button
              onClick={rejectCookies}
              className="absolute top-4 right-4 sm:static p-1 hover:opacity-70 transition-opacity"
              aria-label="Cerrar"
            >
              <X className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;
