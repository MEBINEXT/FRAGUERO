import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const links = [
    { label: "Nosotros", id: "nosotros" },
    { label: "La Carta", id: "carta" },
    { label: "Dónde Estamos", id: "ubicacion" },
  ];

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/90 backdrop-blur-md border-b border-border"
          : "bg-transparent"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="container mx-auto flex items-center justify-between py-5 px-6">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex flex-col items-center"
        >
          <span className="font-display text-xl tracking-[0.2em] font-semibold text-foreground">
            FRAGÜERO
          </span>
          <span className="font-mono-accent text-[10px] tracking-[0.2em] text-primary">
            café & tapas
          </span>
        </button>
        <div className="hidden md:flex items-center gap-10">
          {links.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollTo(link.id)}
              className="font-body text-sm tracking-[0.15em] uppercase text-muted-foreground hover:text-primary transition-colors duration-300"
            >
              {link.label}
            </button>
          ))}
        </div>
        <button
          onClick={() => window.open("tel:+34950386760")}
          className="text-sm tracking-[0.15em] uppercase font-body border border-primary px-5 py-2 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
        >
          Llamar
        </button>
      </div>
    </motion.nav>
  );
};

export default Navbar;
