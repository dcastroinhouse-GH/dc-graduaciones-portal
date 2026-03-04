import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Landing() {
    const navigate = useNavigate();
    const formRef = useRef<HTMLFormElement>(null);
    const [formStatus, setFormStatus] = useState<{ type: 'success' | 'error' | null, message: string }>({ type: null, message: '' });

    const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setFormStatus({ type: null, message: '' });

        const formData = new FormData(e.currentTarget);
        const data = Object.fromEntries(formData.entries());
        console.log("Submitting form data:", data);

        try {
            await new Promise(resolve => setTimeout(resolve, 800));

            setFormStatus({
                type: 'success',
                message: '✓ Registro exitoso. Nos pondremos en contacto.'
            });
            formRef.current?.reset();
        } catch (err) {
            setFormStatus({
                type: 'error',
                message: '✗ Ocurrió un error al enviar tus datos.'
            });
        }
    };

    return (
        <div className="min-h-screen text-[#1f2937] overflow-x-hidden" style={{ backgroundColor: '#fdfbf7', fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif" }}>

            <div className="min-h-screen flex items-center justify-center relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)' }}>
                {/* Background animations */}
                <div className="absolute top-[-50%] right-[-20%] w-[800px] h-[800px] rounded-full mix-blend-screen opacity-10 animate-[spin_20s_linear_infinite]" style={{ background: 'radial-gradient(circle, rgba(255,255,255,1) 0%, transparent 70%)' }}></div>
                <div className="absolute bottom-[-30%] left-[-10%] w-[600px] h-[600px] rounded-full mix-blend-screen opacity-15 animate-[spin_15s_linear_infinite_reverse]" style={{ background: 'radial-gradient(circle, rgba(199,163,95,1) 0%, transparent 70%)' }}></div>

                <div className="max-w-[1200px] w-full mx-auto px-5 relative z-10 py-12">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-[60px] items-center text-center lg:text-left">

                        {/* Hero Text */}
                        <div className="text-white">
                            <div className="text-[2rem] font-bold mb-4 flex items-center justify-center lg:justify-start gap-3">
                                <div className="w-[50px] h-[50px] rounded-xl flex items-center justify-center text-[1.5rem] shadow-sm" style={{ background: 'linear-gradient(135deg, #c7a35f 0%, #f59e0b 100%)' }}>
                                    🎓
                                </div>
                                <span>DC Graduaciones</span>
                            </div>

                            <div className="inline-block bg-white/20 backdrop-blur-md px-4 py-2 rounded-full text-[0.9rem] mb-6 border border-white/30">
                                ✨ 25 años de experiencia
                            </div>

                            <h1 className="text-[2.5rem] md:text-[3rem] font-extrabold leading-tight mb-6" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.2)' }}>
                                Portal del Estudiante
                            </h1>

                            <p className="text-[1.1rem] md:text-[1.25rem] mb-8 opacity-95 leading-relaxed max-w-xl mx-auto lg:mx-0">
                                Inicia tu expediente de graduación y únete a nuestra plataforma. Todo tu proceso bajo control en un solo lugar.
                            </p>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-12">
                                <div className="bg-white/10 backdrop-blur-md p-5 rounded-xl border border-white/20 text-center">
                                    <div className="text-[2rem] mb-2">📦</div>
                                    <div className="text-[0.9rem] text-white/95">Rastrea tu paquete</div>
                                </div>
                                <div className="bg-white/10 backdrop-blur-md p-5 rounded-xl border border-white/20 text-center">
                                    <div className="text-[2rem] mb-2">💳</div>
                                    <div className="text-[0.9rem] text-white/95">Pagos seguros</div>
                                </div>
                                <div className="bg-white/10 backdrop-blur-md p-5 rounded-xl border border-white/20 text-center">
                                    <div className="text-[2rem] mb-2">📄</div>
                                    <div className="text-[0.9rem] text-white/95">Documentos digitales</div>
                                </div>
                            </div>

                            {/* CTA Login Directo */}
                            <div className="mt-8 text-center lg:text-left">
                                <button onClick={() => navigate('/login')} className="inline-block px-8 py-3.5 bg-white/10 backdrop-blur-md border border-white/30 hover:bg-white/20 text-white font-semibold rounded-lg transition-all">
                                    ¿Ya tienes cuenta? Iniciar Sesión aquí →
                                </button>
                            </div>
                        </div>

                        {/* Register Card */}
                        <div>
                            <div className="bg-white rounded-[20px] p-[30px] sm:p-[40px] shadow-[0_10px_30px_rgba(0,0,0,0.15)] backdrop-blur-md">
                                <div className="text-center mb-8">
                                    <h2 className="text-[1.75rem] font-bold text-[#1f2937] mb-2">Registro de Interés</h2>
                                    <p className="text-[#6b7280] text-[0.95rem]">Déjanos tus datos para configurar tu perfil</p>
                                </div>

                                {formStatus.type === 'success' && (
                                    <div className="bg-[#d1fae5] text-[#065f46] border border-[#6ee7b7] p-3 rounded-lg text-center text-[0.9rem] mb-4">
                                        {formStatus.message}
                                    </div>
                                )}

                                {formStatus.type === 'error' && (
                                    <div className="bg-[#fee2e2] text-[#991b1b] border border-[#fecaca] p-3 rounded-lg text-center text-[0.9rem] mb-4">
                                        {formStatus.message}
                                    </div>
                                )}

                                <form ref={formRef} onSubmit={handleFormSubmit} className="text-left space-y-4">
                                    <div>
                                        <label className="block font-semibold mb-1.5 text-[#1f2937] text-[0.9rem]" htmlFor="fullName">Nombre Completo</label>
                                        <input required type="text" id="fullName" name="fullName" className="w-full px-4 py-3 border-2 border-[#e5e7eb] rounded-lg text-[1rem] bg-[#fdfbf7] focus:bg-white focus:border-[#1e3a8a] focus:outline-none focus:ring-[3px] focus:ring-[#1e3a8a]/10 transition-all text-[#1f2937]" placeholder="Ej. Juan Pérez" />
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block font-semibold mb-1.5 text-[#1f2937] text-[0.9rem]" htmlFor="email">Correo Electrónico</label>
                                            <input required type="email" id="email" name="email" className="w-full px-4 py-3 border-2 border-[#e5e7eb] rounded-lg text-[1rem] bg-[#fdfbf7] focus:bg-white focus:border-[#1e3a8a] focus:outline-none focus:ring-[3px] focus:ring-[#1e3a8a]/10 transition-all text-[#1f2937]" placeholder="tucorreo@mail.com" />
                                        </div>
                                        <div>
                                            <label className="block font-semibold mb-1.5 text-[#1f2937] text-[0.9rem]" htmlFor="phone">Teléfono</label>
                                            <input required type="tel" id="phone" name="phone" pattern="[0-9+\s()-]+" className="w-full px-4 py-3 border-2 border-[#e5e7eb] rounded-lg text-[1rem] bg-[#fdfbf7] focus:bg-white focus:border-[#1e3a8a] focus:outline-none focus:ring-[3px] focus:ring-[#1e3a8a]/10 transition-all text-[#1f2937]" placeholder="(55) 1234 5678" />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block font-semibold mb-1.5 text-[#1f2937] text-[0.9rem]" htmlFor="university">Universidad / Institución</label>
                                        <input required type="text" id="university" name="university" className="w-full px-4 py-3 border-2 border-[#e5e7eb] rounded-lg text-[1rem] bg-[#fdfbf7] focus:bg-white focus:border-[#1e3a8a] focus:outline-none focus:ring-[3px] focus:ring-[#1e3a8a]/10 transition-all text-[#1f2937]" placeholder="Universidad Nacional..." />
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block font-semibold mb-1.5 text-[#1f2937] text-[0.9rem]" htmlFor="graduationYear">Año de Graduación</label>
                                            <select required id="graduationYear" name="graduationYear" className="w-full px-4 py-3 border-2 border-[#e5e7eb] rounded-lg text-[1rem] bg-[#fdfbf7] focus:bg-white focus:border-[#1e3a8a] focus:outline-none focus:ring-[3px] focus:ring-[#1e3a8a]/10 transition-all appearance-none text-[#1f2937]">
                                                <option value="">Selecciona...</option>
                                                <option value="2024">2024</option>
                                                <option value="2025">2025</option>
                                                <option value="2026">2026</option>
                                                <option value="2027">2027</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block font-semibold mb-1.5 text-[#1f2937] text-[0.9rem]" htmlFor="package">Paquete de Interés</label>
                                            <select required id="package" name="package" className="w-full px-4 py-3 border-2 border-[#e5e7eb] rounded-lg text-[1rem] bg-[#fdfbf7] focus:bg-white focus:border-[#1e3a8a] focus:outline-none focus:ring-[3px] focus:ring-[#1e3a8a]/10 transition-all appearance-none text-[#1f2937]">
                                                <option value="">Selecciona...</option>
                                                <option value="Básico">Básico ($3,500)</option>
                                                <option value="Premium">Premium ($5,000)</option>
                                                <option value="Platino">Platino ($7,500)</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block font-semibold mb-1.5 text-[#1f2937] text-[0.9rem]" htmlFor="comments">Comentarios adicionales</label>
                                        <textarea id="comments" name="comments" rows={2} className="w-full px-4 py-3 border-2 border-[#e5e7eb] rounded-lg text-[1rem] bg-[#fdfbf7] focus:bg-white focus:border-[#1e3a8a] focus:outline-none focus:ring-[3px] focus:ring-[#1e3a8a]/10 transition-all resize-none text-[#1f2937]" placeholder="¿Alguna petición especial?"></textarea>
                                    </div>

                                    <button type="submit" className="w-full mt-2 py-3.5 text-white rounded-lg text-[1rem] font-semibold tracking-wide hover:-translate-y-0.5 hover:shadow-lg transition-all" style={{ background: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)' }}>
                                        Enviar Registro
                                    </button>
                                </form>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            {/* Info Section */}
            <div className="py-[80px] px-5 bg-white">
                <div className="max-w-[1200px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[30px] lg:gap-[40px]">
                    <div className="text-center p-5 rounded-2xl bg-[#fdfbf7] border-2 border-transparent hover:-translate-y-1 hover:border-[#c7a35f] hover:shadow-[0_4px_12px_rgba(0,0,0,0.1)] transition-all">
                        <div className="w-[60px] h-[60px] mx-auto mb-4 rounded-xl flex items-center justify-center text-[1.8rem]" style={{ background: 'linear-gradient(135deg, #c7a35f 0%, #f59e0b 100%)' }}>
                            📊
                        </div>
                        <h3 className="text-[1.1rem] font-semibold mb-2 text-[#1f2937]">Estado del Pedido</h3>
                        <p className="text-[0.9rem] text-[#6b7280]">Consulta en tiempo real el progreso de tu paquete de graduación</p>
                    </div>

                    <div className="text-center p-5 rounded-2xl bg-[#fdfbf7] border-2 border-transparent hover:-translate-y-1 hover:border-[#c7a35f] hover:shadow-[0_4px_12px_rgba(0,0,0,0.1)] transition-all">
                        <div className="w-[60px] h-[60px] mx-auto mb-4 rounded-xl flex items-center justify-center text-[1.8rem]" style={{ background: 'linear-gradient(135deg, #c7a35f 0%, #f59e0b 100%)' }}>
                            💰
                        </div>
                        <h3 className="text-[1.1rem] font-semibold mb-2 text-[#1f2937]">Pagos en Línea</h3>
                        <p className="text-[0.9rem] text-[#6b7280]">Realiza pagos parciales o completos de forma segura</p>
                    </div>

                    <div className="text-center p-5 rounded-2xl bg-[#fdfbf7] border-2 border-transparent hover:-translate-y-1 hover:border-[#c7a35f] hover:shadow-[0_4px_12px_rgba(0,0,0,0.1)] transition-all">
                        <div className="w-[60px] h-[60px] mx-auto mb-4 rounded-xl flex items-center justify-center text-[1.8rem]" style={{ background: 'linear-gradient(135deg, #c7a35f 0%, #f59e0b 100%)' }}>
                            📅
                        </div>
                        <h3 className="text-[1.1rem] font-semibold mb-2 text-[#1f2937]">Agenda Citas</h3>
                        <p className="text-[0.9rem] text-[#6b7280]">Programa la recolección de tu paquete cuando te convenga</p>
                    </div>

                    <div className="text-center p-5 rounded-2xl bg-[#fdfbf7] border-2 border-transparent hover:-translate-y-1 hover:border-[#c7a35f] hover:shadow-[0_4px_12px_rgba(0,0,0,0.1)] transition-all">
                        <div className="w-[60px] h-[60px] mx-auto mb-4 rounded-xl flex items-center justify-center text-[1.8rem]" style={{ background: 'linear-gradient(135deg, #c7a35f 0%, #f59e0b 100%)' }}>
                            📸
                        </div>
                        <h3 className="text-[1.1rem] font-semibold mb-2 text-[#1f2937]">Fotografías</h3>
                        <p className="text-[0.9rem] text-[#6b7280]">Descarga tus fotos panorámicas y recuerdos especiales</p>
                    </div>
                </div>
            </div>

            {/* Contact Bar */}
            <div className="p-5 text-center text-[0.95rem] text-white" style={{ background: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)' }}>
                <p>
                    ¿Necesitas ayuda?
                    <a href="tel:5553654081" className="font-semibold mx-2 hover:underline" style={{ color: '#c7a35f' }}>📞 55 5365 4081</a> |
                    <a href="mailto:atencionclientes@dcg.mx" className="font-semibold mx-2 hover:underline" style={{ color: '#c7a35f' }}>✉️ atencionclientes@dcg.mx</a>
                </p>
            </div>

        </div>
    );
}
