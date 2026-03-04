import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '../ui/Button';
import { cn } from '@/lib/utils';
import { GraduationCap } from 'lucide-react';

export const Header = () => {
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const isDashboard = location.pathname.includes('/dashboard');

    // Mock user data for UI mapping
    const user = sessionStorage.getItem('studentId') ? {
        name: "Estudiante",
        id: sessionStorage.getItem('studentId')
    } : null;

    return (
        <header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 flex h-20 items-center justify-center px-4 transition-all duration-500",
                scrolled ? "py-2" : "py-6"
            )}
        >
            <div
                className={cn(
                    "flex w-full max-w-7xl items-center justify-between rounded-full border border-white/10 px-6 py-3 transition-colors duration-500",
                    scrolled ? "bg-background/80 backdrop-blur-md shadow-glass" : "bg-transparent"
                )}
            >
                <Link to="/" className="flex items-center gap-2 text-primary">
                    <GraduationCap className={cn("h-8 w-8 text-secondary", scrolled ? "" : (isDashboard ? "" : "text-white"))} />
                    <span className={cn("font-bold text-xl", scrolled ? "text-primary" : (isDashboard ? "text-primary" : "text-white"))}>
                        DC Graduaciones
                    </span>
                </Link>

                <nav className="flex items-center gap-4">
                    {user ? (
                        <div className="flex items-center gap-4">
                            <span className={cn("text-sm font-medium", scrolled ? "text-text-dark" : "text-white")}>
                                {user.name} ({user.id})
                            </span>
                            <Button
                                variant="outline"
                                size="sm"
                                className={cn(scrolled ? "" : "border-white/20 text-white hover:bg-white hover:text-primary")}
                                onClick={() => {
                                    sessionStorage.removeItem('studentId');
                                    window.location.href = '/';
                                }}
                            >
                                Cerrar Sesión
                            </Button>
                        </div>
                    ) : (
                        <Link to="/login">
                            <Button variant="secondary" size="sm">
                                Portal Estudiante
                            </Button>
                        </Link>
                    )}
                </nav>
            </div>
        </header>
    );
};
