import Navbar from "@/components/restaurant/Navbar";
import Footer from "@/components/restaurant/Footer";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const Privacy = () => {
    return (
        <main className="min-h-screen bg-background flex flex-col">
            <Navbar />

            <div className="flex-grow pt-32 pb-20 container mx-auto px-6 max-w-4xl">
                <Link
                    to="/"
                    className="inline-flex items-center gap-2 text-primary hover:text-foreground transition-colors mb-8 font-body text-sm uppercase tracking-wider"
                >
                    <ArrowLeft className="w-4 h-4" /> Volver al Inicio
                </Link>

                <h1 className="font-display text-4xl md:text-5xl text-foreground mb-2">Política de Privacidad</h1>
                <p className="text-muted-foreground font-body text-sm mb-12">Última actualización: Febrero 2026</p>

                <div className="space-y-10 font-body text-body leading-relaxed">
                    <section>
                        <h2 className="font-display text-2xl text-foreground mb-4">1. Información General</h2>
                        <p>En FRAGÜERO café & tapas valoramos su privacidad y nos comprometemos a salvaguardar y proteger la información personal que recopilamos con la mayor transparencia y discreción posible.</p>
                    </section>

                    <section>
                        <h2 className="font-display text-2xl text-foreground mb-4">2. Datos Recopilados</h2>
                        <p>Solo obtenemos la información personal que usted decida compartir con nosotros (como el nombre, el teléfono y la dirección de correo electrónico al contactarnos) orientada principalmente a la gestión de correspondencia y atención al cliente.</p>
                    </section>

                    <section>
                        <h2 className="font-display text-2xl text-foreground mb-4">3. Uso de la Información</h2>
                        <p>La información aportada por el usuario es empleada de forma estrictamente profesional con el fin de responder a sus consultas respecto a servicios, y mantener una comunicación fluida en absoluta confidencialidad amparado y regulado bajo las normativas actuales europeas y españolas de protección de datos (RGPD).</p>
                    </section>

                    <section>
                        <h2 className="font-display text-2xl text-foreground mb-4">4. Derechos del Usuario</h2>
                        <p>Usted puede ejercer en cualquier momento, de forma libre, los derechos de acceso, rectificación, cancelación y oposición de los datos proporcionados, comunicándose con nosotros vía teléfono oficial o correo proporcionado en nuestra página de inicio.</p>
                    </section>
                </div>
            </div>

            <Footer />
        </main>
    );
};

export default Privacy;
