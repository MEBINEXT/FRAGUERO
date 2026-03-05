import { useState } from "react";
import ScrollReveal from "./ScrollReveal";

interface MenuSubCategory {
  subtitle: string;
  items: string[];
}

interface MenuCategory {
  title: string;
  subcategories: MenuSubCategory[];
}

const menuData: MenuCategory[] = [
  {
    title: "Tostadas & Pan",
    subcategories: [
      {
        subtitle: "Básicas",
        items: ["Aceite", "Tomate", "Mantequilla", "Mixta (aceite y tomate)", "Mantequilla y mermelada"],
      },
      {
        subtitle: "Especiales",
        items: [
          "Jamón york y queso",
          "Atún con tomate",
          "Jamón serrano",
          "Sobrasada con miel",
          "Aguacate con tomate cherry",
          "Salmón ahumado",
        ],
      },
      {
        subtitle: "Tipos de Pan",
        items: ["Bollo rústico", "Integral", "Mollete", "Sin gluten"],
      },
    ],
  },
  {
    title: "Para Picar",
    subcategories: [
      {
        subtitle: "Las de Siempre",
        items: [
          "Lomo a la plancha",
          "Pinchos morunos",
          "Croquetas caseras",
          "Calamares a la romana",
          "Pulpo a la gallega",
          "Patatas bravas",
          "Jamón ibérico",
          "Queso curado con membrillo",
        ],
      },
      {
        subtitle: "Las del Fragüero",
        items: [
          "Salmorejo cordobés",
          "Ensaladilla rusa",
          "Carrillada en salsa",
          "Solomillo al Pedro Ximénez",
          "Gambas al ajillo",
          "Revuelto de ajetes con gambas",
          "Secreto ibérico con reducción de miel",
        ],
      },
    ],
  },
  {
    title: "Bebidas",
    subcategories: [
      {
        subtitle: "Cervezas",
        items: [
          "Caña / Tubo",
          "Alhambra Reserva 1925",
          "Alhambra Roja",
          "Estrella Galicia",
          "Cerveza sin gluten",
        ],
      },
      {
        subtitle: "Vinos",
        items: [
          "Tinto de la casa (copa / botella)",
          "Blanco de la casa (copa / botella)",
          "Rosado (copa / botella)",
          "Ribera del Duero",
          "Rioja Crianza",
        ],
      },
      {
        subtitle: "Cavas y Champagne",
        items: [
          "Cava Brut Nature",
          "Cava Rosado",
          "Moët & Chandon",
        ],
      },
    ],
  },
];

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <section id="carta" className="py-28 md:py-40 bg-card">
      <div className="container mx-auto px-6 max-w-4xl">
        <ScrollReveal>
          <p className="font-mono-accent text-xs tracking-[0.3em] uppercase text-primary mb-6 text-center">
            La Carta
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight mb-16 text-center">
            Nuestra <em className="font-normal">carta</em>
          </h2>
        </ScrollReveal>

        {/* Tabs */}
        <ScrollReveal>
          <div className="flex justify-center gap-6 md:gap-10 mb-14 border-b border-primary/30">
            {menuData.map((cat, i) => (
              <button
                key={cat.title}
                onClick={() => setActiveCategory(i)}
                className={`font-body text-xs md:text-sm tracking-[0.15em] uppercase pb-4 transition-all duration-300 ${
                  activeCategory === i
                    ? "text-primary border-b-2 border-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Content */}
        <div className="space-y-12">
          {menuData[activeCategory].subcategories.map((sub, si) => (
            <ScrollReveal key={sub.subtitle} delay={si * 0.08}>
              <div>
                <h3 className="font-display text-xl md:text-2xl text-foreground mb-6">
                  {sub.subtitle}
                </h3>
                <div className="space-y-0">
                  {sub.items.map((item) => (
                    <div
                      key={item}
                      className="group py-3 border-b border-border/60 flex items-center transition-colors duration-200 hover:border-primary/40"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-primary/0 group-hover:bg-primary transition-all duration-200 mr-4 shrink-0" />
                      <span className="font-body text-sm md:text-base text-body group-hover:text-foreground transition-colors duration-200">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Allergens notice */}
        <ScrollReveal delay={0.2}>
          <div className="mt-16 pt-8 border-t border-primary/30 text-center">
            <p className="font-body text-xs text-muted-foreground">
              Disponemos de información sobre alérgenos. Consúltenos.
            </p>
            <p className="font-mono-accent text-sm text-primary mt-3">
              Llevátelo a casa: 950 38 67 60
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Menu;
