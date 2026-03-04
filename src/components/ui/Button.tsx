import React, { useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';
import gsap from 'gsap';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    magnetic?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'primary', size = 'md', magnetic = true, children, ...props }, ref) => {
        const buttonRef = useRef<HTMLButtonElement>(null);
        const textRef = useRef<HTMLSpanElement>(null);

        // Merge provided ref with internal ref
        React.useImperativeHandle(ref, () => buttonRef.current!);

        useEffect(() => {
            if (!magnetic || !buttonRef.current) return;

            const button = buttonRef.current;
            const xTo = gsap.quickTo(button, "x", { duration: 1, ease: "elastic.out(1, 0.3)" });
            const yTo = gsap.quickTo(button, "y", { duration: 1, ease: "elastic.out(1, 0.3)" });

            const handleMouseMove = (e: MouseEvent) => {
                const { clientX, clientY } = e;
                const { height, width, left, top } = button.getBoundingClientRect();
                const x = clientX - (left + width / 2);
                const y = clientY - (top + height / 2);
                xTo(x * 0.3);
                yTo(y * 0.3);
            };

            const handleMouseLeave = () => {
                xTo(0);
                yTo(0);
            };

            button.addEventListener("mousemove", handleMouseMove);
            button.addEventListener("mouseleave", handleMouseLeave);

            return () => {
                button.removeEventListener("mousemove", handleMouseMove);
                button.removeEventListener("mouseleave", handleMouseLeave);
            };
        }, [magnetic]);

        const variants = {
            primary: "bg-primary text-white hover:bg-primary-dark shadow-glow",
            secondary: "bg-secondary text-primary hover:bg-opacity-90",
            outline: "border-2 border-primary text-primary hover:bg-primary hover:text-white",
            ghost: "text-primary hover:bg-primary/10",
        };

        const sizes = {
            sm: "h-9 px-4 text-sm",
            md: "h-12 px-8 text-base",
            lg: "h-14 px-10 text-lg",
        };

        return (
            <button
                ref={buttonRef}
                className={cn(
                    "relative inline-flex items-center justify-center rounded-full font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:pointer-events-none disabled:opacity-50 overflow-hidden group",
                    variants[variant],
                    sizes[size],
                    className
                )}
                {...props}
            >
                <span ref={textRef} className="relative z-10 flex items-center gap-2">
                    {children}
                </span>
                {/* Hover slide effect background */}
                {variant !== 'ghost' && (
                    <div className="absolute inset-0 z-0 translate-y-[100%] rounded-full bg-white/20 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-y-0" />
                )}
            </button>
        );
    }
);

Button.displayName = "Button";
