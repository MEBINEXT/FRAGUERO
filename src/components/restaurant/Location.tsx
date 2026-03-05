import { MapPin, Clock, Phone, Mail } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const Location = () => {
  const mapSrc = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3192.5!2d-2.1637!3d36.7875!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd707d6c8c2e3f4f%3A0x0!2sCarr.%20Iryda%2C%2032%2C%2004110%20Campohermoso%2C%20Almer%C3%ADa!5e0!3m2!1ses!2ses!4v1700000000000!5m2!1ses!2ses";

  return (
    <section id="ubicacion" className="py-28 md:py-40 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div>
            <ScrollReveal>
              <p className="font-mono-accent text-xs tracking-[0.3em] uppercase text-primary mb-6">
                Dónde Estamos
              </p>
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight mb-10">
                Encuéntranos en
                <br />
                <em className="font-normal text-primary">Campohermoso</em>
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.15}>
              <div className="space-y-8">
                <div>
                  <h3 className="flex items-center gap-2 font-display text-xl text-foreground mb-3"><MapPin className="text-primary w-5 h-5" /> Dirección</h3>
                  <p className="font-body text-body leading-relaxed pl-7">
                    Carr. Iryda, 32<br />
                    04110 Campohermoso, Almería
                  </p>
                </div>
                <div>
                  <h3 className="flex items-center gap-2 font-display text-xl text-foreground mb-3"><Clock className="text-primary w-5 h-5" /> Horario</h3>
                  <p className="font-body text-body leading-relaxed pl-7">
                    Lunes a Domingo<br />
                    Mañanas y tardes
                  </p>
                </div>
                <div>
                  <h3 className="flex items-center gap-2 font-display text-xl text-foreground mb-3"><Phone className="text-primary w-5 h-5" /> Contacto</h3>
                  <p className="font-body text-body leading-relaxed pl-7 space-y-1">
                    <span className="flex items-center gap-2"><Phone className="w-4 h-4 opacity-70" /> 950 38 67 60</span>
                    <span className="flex items-center gap-2"><Mail className="w-4 h-4 opacity-70" /> fraguelsrockcafe@gmail.com</span>
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.1}>
            <div className="overflow-hidden h-[400px] md:h-[500px]">
              <iframe
                src={mapSrc}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación de FRAGUERO café & tapas en Campohermoso, Almería"
                className="map-dark w-full h-full"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default Location;
