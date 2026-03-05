import { useState } from "react";
import ScrollReveal from "./ScrollReveal";

const Reservations = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Placeholder
    alert("¡Reserva enviada! Te confirmaremos por email.");
  };

  return (
    <section id="reservas" className="py-28 md:py-40 bg-background">
      <div className="container mx-auto px-6 max-w-2xl">
        <ScrollReveal>
          <p className="font-body text-sm tracking-[0.3em] uppercase text-muted-foreground mb-6 text-center">
            Reservas
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground leading-tight mb-4 text-center">
            Tu mesa te espera
          </h2>
          <p className="font-body text-base text-muted-foreground text-center mb-16 max-w-md mx-auto">
            Reserva con antelación para asegurar la mejor experiencia. Para grupos de más de 8 personas, contáctanos directamente.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <InputField label="Nombre" name="name" type="text" value={formData.name} onChange={handleChange} required />
              <InputField label="Email" name="email" type="email" value={formData.email} onChange={handleChange} required />
              <InputField label="Teléfono" name="phone" type="tel" value={formData.phone} onChange={handleChange} required />
              <InputField label="Comensales" name="guests" type="number" value={formData.guests} onChange={handleChange} required min="1" max="12" />
              <InputField label="Fecha" name="date" type="date" value={formData.date} onChange={handleChange} required />
              <div>
                <label className="font-body text-xs tracking-[0.15em] uppercase text-muted-foreground block mb-3">
                  Horario
                </label>
                <select
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                  className="w-full bg-transparent border-b border-border pb-2 font-body text-foreground focus:border-foreground focus:outline-none transition-colors duration-300 appearance-none cursor-pointer"
                >
                  <option value="">Seleccionar</option>
                  <option value="13:30">13:30</option>
                  <option value="14:00">14:00</option>
                  <option value="14:30">14:30</option>
                  <option value="21:00">21:00</option>
                  <option value="21:30">21:30</option>
                  <option value="22:00">22:00</option>
                </select>
              </div>
            </div>

            <div>
              <label className="font-body text-xs tracking-[0.15em] uppercase text-muted-foreground block mb-3">
                Mensaje (opcional)
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={3}
                className="w-full bg-transparent border-b border-border pb-2 font-body text-foreground focus:border-foreground focus:outline-none transition-colors duration-300 resize-none"
                placeholder="Alergias, celebraciones, preferencias..."
              />
            </div>

            <div className="text-center pt-4">
              <button
                type="submit"
                className="group relative font-body text-sm tracking-[0.2em] uppercase border border-foreground px-12 py-4 text-foreground overflow-hidden transition-colors duration-300 hover:text-background"
              >
                <span className="absolute inset-0 bg-foreground transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out" />
                <span className="relative z-10">Confirmar Reserva</span>
              </button>
            </div>
          </form>
        </ScrollReveal>
      </div>
    </section>
  );
};

interface InputFieldProps {
  label: string;
  name: string;
  type: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  min?: string;
  max?: string;
}

const InputField = ({ label, name, type, value, onChange, required, min, max }: InputFieldProps) => (
  <div>
    <label className="font-body text-xs tracking-[0.15em] uppercase text-muted-foreground block mb-3">
      {label}
    </label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      required={required}
      min={min}
      max={max}
      className="w-full bg-transparent border-b border-border pb-2 font-body text-foreground focus:border-foreground focus:outline-none transition-colors duration-300"
    />
  </div>
);

export default Reservations;
