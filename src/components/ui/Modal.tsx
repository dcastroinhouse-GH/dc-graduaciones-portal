import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import gsap from 'gsap';

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
    const overlayRef = React.useRef<HTMLDivElement>(null);
    const contentRef = React.useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';

            const tl = gsap.timeline();
            tl.to(overlayRef.current, {
                opacity: 1,
                backdropFilter: 'blur(20px)',
                duration: 0.4,
                ease: 'power2.out',
                display: 'flex'
            })
                .fromTo(contentRef.current, {
                    y: 40,
                    opacity: 0,
                    scale: 0.95,
                }, {
                    y: 0,
                    opacity: 1,
                    scale: 1,
                    duration: 0.5,
                    ease: 'power3.out'
                }, '-=0.2');

        } else {
            document.body.style.overflow = 'unset';

            const tl = gsap.timeline();
            tl.to(contentRef.current, {
                y: 20,
                opacity: 0,
                scale: 0.95,
                duration: 0.3,
                ease: 'power2.in'
            })
                .to(overlayRef.current, {
                    opacity: 0,
                    backdropFilter: 'blur(0px)',
                    duration: 0.3,
                    ease: 'power2.in',
                    onComplete: () => {
                        if (overlayRef.current) overlayRef.current.style.display = 'none';
                    }
                }, '-=0.1');
        }

        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    return (
        <div
            ref={overlayRef}
            className="fixed inset-0 z-[100] hidden items-center justify-center bg-black/40 px-4 opacity-0"
            onClick={onClose}
        >
            <div
                ref={contentRef}
                className="relative w-full max-w-2xl overflow-hidden rounded-[2rem] border border-white/20 bg-background/90 p-8 shadow-2xl backdrop-blur-xl md:p-12 opacity-0"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    onClick={onClose}
                    className="absolute right-6 top-6 rounded-full p-2 text-text-dark/50 transition-colors hover:bg-black/5 hover:text-text-dark"
                >
                    <X className="h-6 w-6" />
                </button>

                <h2 className="mb-6 text-2xl md:text-3xl font-bold text-primary">{title}</h2>
                <div className="text-text-dark/80 font-medium leading-relaxed">
                    {children}
                </div>
            </div>
        </div>
    );
};
