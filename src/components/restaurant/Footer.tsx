import { MapPin, Phone, Mail, Instagram, Facebook } from "lucide-react";
import { Link } from "react-router-dom";
import ScrollReveal from "./ScrollReveal";

const Footer = () => {
  return (
    <footer className="py-20 bg-card border-t border-border">
      <div className="container mx-auto px-6">
        <ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
            <div>
              <h3 className="font-display text-2xl text-foreground mb-2">FRAGÜERO</h3>
              <p className="font-mono-accent text-xs text-primary tracking-[0.2em] mb-4">café & tapas</p>
              <p className="font-body text-sm text-body leading-relaxed">
                Tostadas, tapas y buen café en el corazón de Campohermoso, Almería.
              </p>
            </div>

            <div>
              <h4 className="font-body text-xs tracking-[0.2em] uppercase mb-6 text-muted-foreground">
                Contacto
              </h4>
              <div className="font-body text-sm text-body space-y-4">
                <p className="flex items-center gap-3"><Phone className="w-4 h-4 text-primary" /> 950 38 67 60</p>
                <p className="flex items-center gap-3"><Mail className="w-4 h-4 text-primary" /> fraguelsrockcafe@gmail.com</p>
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <p>
                    Carr. Iryda, 32<br />
                    04110 Campohermoso, Almería
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-body text-xs tracking-[0.2em] uppercase mb-6 text-muted-foreground">
                Síguenos
              </h4>
              <div className="font-body text-sm space-y-4">
                <a
                  href="https://www.instagram.com/fraguerocafetapas"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-body hover:text-primary transition-colors duration-300"
                >
                  <Instagram className="w-5 h-5" /> Instagram
                </a>
                <a
                  href="https://www.facebook.com/fraguerocafetapas"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-body hover:text-primary transition-colors duration-300"
                >
                  <Facebook className="w-5 h-5" /> Facebook
                </a>
              </div>
            </div>
          </div>
        </ScrollReveal>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-body text-xs text-muted-foreground text-center md:text-left">
            Plataforma desarrollada por{" "}
            <a
              href="https://mebinext.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground hover:text-primary transition-colors duration-300 font-medium"
            >
              MEBI NEXT
            </a>{" "}
            2026 © FRAGÜERO. Todos los derechos reservados.
          </p>
          <div className="flex flex-wrap gap-4 text-xs font-body text-muted-foreground justify-center md:justify-end">
            <Link to="/terminos" className="hover:text-primary transition-colors duration-300">Términos y Condiciones</Link>
            <Link to="/privacidad" className="hover:text-primary transition-colors duration-300">Política de Privacidad</Link>
            <Link to="/cookies" className="hover:text-primary transition-colors duration-300">Política de Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
