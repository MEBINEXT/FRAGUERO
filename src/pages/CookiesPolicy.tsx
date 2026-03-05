import Navbar from "@/components/restaurant/Navbar";
import Footer from "@/components/restaurant/Footer";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const CookiesPolicy = () => {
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

                <h1 className="font-display text-4xl md:text-5xl text-foreground mb-2">Política de Cookies</h1>
                <p className="text-muted-foreground font-body text-sm mb-12">Última actualización: Febrero 2026</p>

                <div className="space-y-10 font-body text-body leading-relaxed">
                    <section>
                        <h2 className="font-display text-2xl text-foreground mb-4">1. ¿Qué son las cookies?</h2>
                        <p>Las cookies son pequeños archivos de texto que los sitios web almacenan en su dispositivo local u ordenador para registrar y analizar los comportamientos de navegación de forma anónima, adaptando y mejorando su experiencia tecnológica en cada visita.</p>
                    </section>

                    <section>
                        <h2 className="font-display text-2xl text-foreground mb-4">2. Cómo utilizamos las cookies</h2>
                        <p className="mb-4">En esta plataforma web empleada por FRAGÜERO café & tapas, se utilizan cookies exclusivas de carácter técnico y de rendimiento. No albergamos ni solicitamos cookies publicitarias orientadas a intrusión.</p>
                        <p>Empleamos las mínimas esenciales (propias y de subproyectos de estilo, tipografías e hipervínculos) para que las animaciones inmersivas y estructura visual se sirvan a su dispositivo del modo más óptimo, veloz y compatible según la pantalla.</p>
                    </section>

                    <section>
                        <h2 className="font-display text-2xl text-foreground mb-4">3. Bloqueo y Eliminación</h2>
                        <p>Como usuario, es responsable y dueño de su equipo y red, por lo tanto posee las capacidades para poder restringir, bloquear o borrar las cookies de nuestro sitio web en cualquier momento a través del panel de configuración de seguridad o las herramientas avanzadas integradas en su navegador favorito (Chrome, Safari, Edge, etc). Considere que, si elimina o rechaza estas trazas técnicas amigables, su navegación por nuestra web podría ser menos inmersiva.</p>
                    </section>
                </div>
            </div>

            <Footer />
        </main>
    );
};

export default CookiesPolicy;
