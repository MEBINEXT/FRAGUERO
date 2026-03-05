import React, { useState, useEffect } from 'react';
import { Cookie } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

export const CookieConsent = () => {
    const [showBanner, setShowBanner] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            const consent = localStorage.getItem('cookies_consent');
            if (!consent) {
                setShowBanner(true);
            }
        }, 2000);

        return () => clearTimeout(timer);
    }, []);

    const handleAccept = () => {
        localStorage.setItem('cookies_consent', 'accepted');
        setShowBanner(false);
    };

    const handleReject = () => {
        localStorage.setItem('cookies_consent', 'rejected');
        setShowBanner(false);
    };

    if (!showBanner) return null;

    return (
        <div className="fixed bottom-4 right-4 md:bottom-8 md:right-8 z-[99999] w-[calc(100%-2rem)] md:w-[400px] bg-background/95 backdrop-blur-md border border-border rounded-2xl p-6 md:p-8 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.15)] animate-in slide-in-from-bottom-12 duration-700 fade-in">
            <div className="flex flex-col gap-5">
                <div className="flex items-center gap-3">
                    <Cookie className="h-6 w-6 text-primary" />
                    <h4 className="font-display text-xl font-medium text-foreground m-0">Cookies</h4>
                </div>

                <p className="text-sm leading-relaxed text-muted-foreground m-0">
                    Uso cookies para que todo funcione bien y para ver cómo usas la web.
                    Al seguir navegando, aceptas su uso. Más detalles en la <Link to="/cookies" className="text-primary hover:opacity-80 transition-opacity underline decoration-primary decoration-1 underline-offset-4">Política de cookies</Link>.
                </p>

                <div className="flex flex-wrap md:flex-nowrap gap-3 mt-2">
                    <Button
                        onClick={handleAccept}
                        className="flex-1 rounded-full bg-primary text-primary-foreground hover:bg-foreground hover:text-background transition-all duration-300 font-semibold tracking-wide uppercase shadow-sm hover:shadow-md hover:-translate-y-[2px]"
                    >
                        Aceptar
                    </Button>
                    <Button
                        variant="outline"
                        onClick={handleReject}
                        className="flex-1 rounded-full border-border text-foreground hover:bg-black/5 hover:border-foreground transition-all duration-300 font-semibold tracking-wide uppercase"
                    >
                        Rechazar
                    </Button>
                </div>
            </div>
        </div>
    );
};
