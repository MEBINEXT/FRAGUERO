import ScrollReveal from "./ScrollReveal";
import foodImg from "@/assets/hero-food.png";

const About = () => {
  return (
    <section id="nosotros" className="py-28 md:py-40 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">
          <div>
            <ScrollReveal>
              <p className="font-mono-accent text-xs tracking-[0.3em] uppercase text-primary mb-6">
                Nuestra Esencia
              </p>
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight mb-8">
                Donde el café
                <br />
                <em className="font-normal text-primary">se encuentra con la tapa</em>
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.15}>
              <p className="font-body text-base leading-relaxed text-body max-w-lg mb-6">
                En Fragüero combinamos la mejor tradición de bar de toda la vida con productos frescos y recetas caseras. Desde nuestras tostadas del desayuno hasta las tapas de la tarde, cada bocado es auténtico.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.25}>
              <p className="font-body text-base leading-relaxed text-body max-w-lg">
                Un rincón de Campohermoso donde desayunar tranquilo, compartir unas cañas con amigos y disfrutar de la buena mesa almeriense.
              </p>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.1}>
            <div className="overflow-hidden">
              <img
                src={foodImg}
                alt="Tostada fresca con zumo de naranja natural en FRAGUERO"
                className="w-full h-[28rem] md:h-[34rem] object-cover hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default About;
