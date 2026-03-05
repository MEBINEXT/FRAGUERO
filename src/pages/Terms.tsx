import Navbar from "@/components/restaurant/Navbar";
import Footer from "@/components/restaurant/Footer";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const Terms = () => {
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

                <h1 className="font-display text-4xl md:text-5xl text-foreground mb-2">Términos y Condiciones</h1>
                <p className="text-muted-foreground font-body text-sm mb-12">Última actualización: Febrero 2026</p>

                <div className="space-y-10 font-body text-body leading-relaxed">
                    <section>
                        <h2 className="font-display text-2xl text-foreground mb-4">1. Introducción</h2>
                        <p>Bienvenido a FRAGÜERO café & tapas. Estos términos y condiciones describen las reglas y regulaciones para el uso del sitio web de FRAGÜERO ubicado en esta dirección web.</p>
                    </section>

                    <section>
                        <h2 className="font-display text-2xl text-foreground mb-4">2. Uso del Servicio</h2>
                        <p>Al acceder a este sitio web asumimos que acepta estos términos y condiciones. No continúe usando la plataforma de FRAGÜERO si no acepta todas las cláusulas establecidas en esta información legal.</p>
                    </section>

                    <section>
                        <h2 className="font-display text-2xl text-foreground mb-4">3. Promociones y Contacto</h2>
                        <p>Las solicitudes de información a través de nuestros canales de contacto no suponen una vinculación contractual directa sin la validación pertinente. El usuario se compromete a facilitar información real a la hora de contactarnos para cualquier consulta.</p>
                    </section>

                    <section>
                        <h2 className="font-display text-2xl text-foreground mb-4">4. Modificaciones del Servicio</h2>
                        <p>Cualquier modificación sobre los servicios, ofertas, carta y precios pueden implementarse sin previo aviso por parte de FRAGÜERO. Nos reservamos el derecho de alterar estos términos de servicio de forma periódica.</p>
                    </section>
                </div>
            </div>

            <Footer />
        </main>
    );
};

export default Terms;
