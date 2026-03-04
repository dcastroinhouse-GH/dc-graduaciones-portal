import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
    const navigate = useNavigate();
    const studentId = sessionStorage.getItem('studentId');

    useEffect(() => {
        if (!studentId) {
            navigate('/login');
        }
    }, [studentId, navigate]);

    if (!studentId) return null;

    const handleLogout = () => {
        if (confirm('¿Estás seguro de que deseas cerrar sesión?')) {
            sessionStorage.removeItem('studentId');
            navigate('/login');
        }
    };

    return (
        <div className="min-h-screen text-[#1f2937]" style={{ backgroundColor: '#fdfbf7', fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif" }}>
            {/* Header */}
            <header className="sticky top-0 z-50 text-white shadow-[0_4px_12px_rgba(0,0,0,0.1)]" style={{ background: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)' }}>
                <div className="max-w-[1400px] mx-auto px-5 py-4 flex flex-col md:flex-row justify-between items-center gap-3">
                    <div className="flex items-center gap-3 text-xl font-bold">
                        <div className="w-10 h-10 rounded-lg flex items-center justify-center text-xl shadow-sm" style={{ background: 'linear-gradient(135deg, #c7a35f 0%, #f59e0b 100%)' }}>
                            🎓
                        </div>
                        <span>DC Graduaciones</span>
                    </div>
                    <div className="flex items-center gap-5">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full flex items-center justify-center font-semibold text-white shadow-sm" style={{ background: 'linear-gradient(135deg, #c7a35f 0%, #f59e0b 100%)' }}>
                                MC
                            </div>
                            <div className="text-left leading-tight">
                                <div className="font-semibold text-white">María Castro</div>
                                <div className="text-[0.85rem] text-white/90">2024001234</div>
                            </div>
                        </div>
                        <button onClick={handleLogout} className="px-4 py-2 rounded-lg text-[0.9rem] border border-white/30 bg-white/20 hover:bg-white/30 transition-colors">
                            Cerrar Sesión
                        </button>
                    </div>
                </div>
            </header>

            <div className="max-w-[1400px] mx-auto px-5 py-8">
                {/* Welcome Banner */}
                <div className="rounded-2xl p-[30px] mb-[30px] text-white shadow-[0_10px_30px_rgba(0,0,0,0.15)]" style={{ background: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)' }}>
                    <h1 className="text-[2rem] font-bold mb-2">¡Bienvenida, María! 👋</h1>
                    <p className="text-[1.1rem] opacity-90 text-white">Tu paquete de graduación está en proceso. Aquí puedes consultar el estado, realizar pagos y más.</p>
                </div>

                {/* Stats Grid */}
                <div className="grid gap-[20px] mb-[30px]" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>

                    {/* Stat Card 1 */}
                    <div className="bg-white p-6 rounded-xl shadow-[0_2px_4px_rgba(0,0,0,0.05)] border-2 border-transparent hover:-translate-y-1 hover:shadow-[0_4px_12px_rgba(0,0,0,0.1)] hover:border-[#c7a35f] transition-all">
                        <div className="flex justify-between items-center mb-3">
                            <span className="text-[0.9rem] font-medium text-[#6b7280]">Estado del Pedido</span>
                            <span className="text-[1.5rem]">📦</span>
                        </div>
                        <div className="text-[2rem] font-bold text-[#1e3a8a] leading-none mb-2">En Producción</div>
                        <div className="text-[0.85rem] text-[#6b7280]">Tu anillo está siendo elaborado</div>
                    </div>

                    {/* Stat Card 2 */}
                    <div className="bg-white p-6 rounded-xl shadow-[0_2px_4px_rgba(0,0,0,0.05)] border-2 border-transparent hover:-translate-y-1 hover:shadow-[0_4px_12px_rgba(0,0,0,0.1)] hover:border-[#c7a35f] transition-all">
                        <div className="flex justify-between items-center mb-3">
                            <span className="text-[0.9rem] font-medium text-[#6b7280]">Saldo Pendiente</span>
                            <span className="text-[1.5rem]">💰</span>
                        </div>
                        <div className="text-[2rem] font-bold text-[#1e3a8a] leading-none mb-2">$2,500</div>
                        <div className="text-[0.85rem] text-[#6b7280]">De $5,000 total del paquete</div>
                    </div>

                    {/* Stat Card 3 */}
                    <div className="bg-white p-6 rounded-xl shadow-[0_2px_4px_rgba(0,0,0,0.05)] border-2 border-transparent hover:-translate-y-1 hover:shadow-[0_4px_12px_rgba(0,0,0,0.1)] hover:border-[#c7a35f] transition-all">
                        <div className="flex justify-between items-center mb-3">
                            <span className="text-[0.9rem] font-medium text-[#6b7280]">Entrega Estimada</span>
                            <span className="text-[1.5rem]">📅</span>
                        </div>
                        <div className="text-[2rem] font-bold text-[#1e3a8a] leading-none mb-2">15 Mayo</div>
                        <div className="text-[0.85rem] text-[#6b7280]">Faltan 12 días</div>
                    </div>

                    {/* Stat Card 4 */}
                    <div className="bg-white p-6 rounded-xl shadow-[0_2px_4px_rgba(0,0,0,0.05)] border-2 border-transparent hover:-translate-y-1 hover:shadow-[0_4px_12px_rgba(0,0,0,0.1)] hover:border-[#c7a35f] transition-all">
                        <div className="flex justify-between items-center mb-3">
                            <span className="text-[0.9rem] font-medium text-[#6b7280]">Documentos</span>
                            <span className="text-[1.5rem]">📄</span>
                        </div>
                        <div className="text-[2rem] font-bold text-[#1e3a8a] leading-none mb-2">3</div>
                        <div className="text-[0.85rem] text-[#6b7280]">Disponibles para descargar</div>
                    </div>
                </div>

                {/* Content Grid */}
                <div className="flex flex-col lg:grid gap-[30px]" style={{ gridTemplateColumns: '2fr 1fr' }}>

                    {/* Left Column */}
                    <div>
                        {/* Timeline Card */}
                        <div className="bg-white rounded-xl p-[24px] shadow-[0_2px_4px_rgba(0,0,0,0.05)] mb-[20px]">
                            <div className="flex justify-between items-center mb-5 pb-3 border-b-2 border-[#e5e7eb]">
                                <h2 className="text-[1.25rem] font-bold text-[#1f2937]">Estado del Paquete</h2>
                                <span className="px-3 py-1.5 bg-[#fef3c7] text-[#92400e] rounded-full text-[0.8rem] font-semibold">En Proceso</span>
                            </div>

                            <div className="relative pl-[18px] ml-2 border-l-[2px] border-[#e5e7eb]">
                                {/* Item 1 */}
                                <div className="relative mb-[24px]">
                                    <div className="absolute -left-[28px] top-1 w-[18px] h-[18px] rounded-full border-[3px] border-[#1e3a8a] bg-[#1e3a8a]"></div>
                                    <div className="pb-2">
                                        <div className="font-semibold text-[#1f2937] mb-1">✓ Pedido Confirmado</div>
                                        <div className="text-[0.85rem] text-[#6b7280]">15 de marzo, 2026</div>
                                    </div>
                                </div>

                                {/* Item 2 */}
                                <div className="relative mb-[24px]">
                                    <div className="absolute -left-[28px] top-1 w-[18px] h-[18px] rounded-full border-[3px] border-[#1e3a8a] bg-[#1e3a8a]"></div>
                                    <div className="pb-2">
                                        <div className="font-semibold text-[#1f2937] mb-1">✓ Pago Inicial Recibido</div>
                                        <div className="text-[0.85rem] text-[#6b7280]">15 de marzo, 2026</div>
                                    </div>
                                </div>

                                {/* Item 3 */}
                                <div className="relative mb-[24px]">
                                    <div className="absolute -left-[28px] top-1 w-[18px] h-[18px] rounded-full border-[3px] border-[#1e3a8a] bg-[#1e3a8a]"></div>
                                    <div className="pb-2">
                                        <div className="font-semibold text-[#1f2937] mb-1">🔄 En Producción</div>
                                        <div className="text-[0.85rem] text-[#6b7280]">Actual - Elaborando tu anillo</div>
                                    </div>
                                </div>

                                {/* Item 4 */}
                                <div className="relative mb-[24px]">
                                    <div className="absolute -left-[28px] top-1 w-[18px] h-[18px] rounded-full border-[3px] border-[#1e3a8a] bg-white"></div>
                                    <div className="pb-2">
                                        <div className="font-semibold text-[#1f2937] mb-1">Control de Calidad</div>
                                        <div className="text-[0.85rem] text-[#6b7280]">Pendiente</div>
                                    </div>
                                </div>

                                {/* Item 5 */}
                                <div className="relative">
                                    <div className="absolute -left-[28px] top-1 w-[18px] h-[18px] rounded-full border-[3px] border-[#1e3a8a] bg-white"></div>
                                    <div className="pb-2">
                                        <div className="font-semibold text-[#1f2937] mb-1">Listo para Entrega</div>
                                        <div className="text-[0.85rem] text-[#6b7280]">Estimado: 15 de mayo</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Payment Card */}
                        <div className="bg-white rounded-xl p-[24px] shadow-[0_2px_4px_rgba(0,0,0,0.05)]">
                            <div className="flex justify-between items-center mb-5 pb-3 border-b-2 border-[#e5e7eb]">
                                <h2 className="text-[1.25rem] font-bold text-[#1f2937]">Historial de Pagos</h2>
                                <span className="px-3 py-1.5 bg-[#dbeafe] text-[#1e40af] rounded-full text-[0.8rem] font-semibold">50% Pagado</span>
                            </div>

                            <div className="h-[12px] w-full bg-[#e5e7eb] rounded-[10px] overflow-hidden my-3">
                                <div className="h-full rounded-[10px]" style={{ width: '50%', background: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)' }}></div>
                            </div>
                            <p className="text-center text-[0.9rem] text-[#6b7280] mb-[20px]">
                                $2,500 de $5,000 pagados
                            </p>

                            <div className="flex justify-between items-center p-4 bg-[#fdfbf7] rounded-lg mb-4">
                                <div>
                                    <h4 className="font-semibold text-[0.95rem] mb-1">Pago Inicial</h4>
                                    <p className="text-[0.85rem] text-[#6b7280]">15 de marzo, 2026 • Stripe</p>
                                </div>
                                <div className="text-[1.25rem] font-bold text-[#1e3a8a]">$2,500</div>
                            </div>

                            <button className="w-full py-3 rounded-lg font-semibold text-white shadow-sm hover:-translate-y-0.5 hover:shadow-md transition-all mt-3 text-[0.95rem]" style={{ background: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)' }} onClick={() => alert('💳 Redirección a pasarela de pago segura')}>
                                💳 Realizar Pago ($2,500 restante)
                            </button>
                        </div>
                    </div>

                    {/* Right Column */}
                    <div>
                        {/* Quick Actions Card */}
                        <div className="bg-white rounded-xl p-[24px] shadow-[0_2px_4px_rgba(0,0,0,0.05)] mb-[20px]">
                            <h2 className="text-[1.25rem] font-bold text-[#1f2937] mb-5">Acciones Rápidas</h2>

                            <div className="grid grid-cols-2 gap-3">
                                <div className="p-5 bg-[#fdfbf7] rounded-xl text-center cursor-pointer border-2 border-transparent hover:bg-white hover:border-[#c7a35f] hover:-translate-y-1 hover:shadow-[0_4px_12px_rgba(0,0,0,0.1)] transition-all" onClick={() => alert('📅 Agendar Cita de Recolección')}>
                                    <div className="text-[2rem] mb-2">📅</div>
                                    <div className="text-[0.9rem] font-semibold text-[#1f2937]">Agendar Cita</div>
                                </div>

                                <div className="p-5 bg-[#fdfbf7] rounded-xl text-center cursor-pointer border-2 border-transparent hover:bg-white hover:border-[#c7a35f] hover:-translate-y-1 hover:shadow-[0_4px_12px_rgba(0,0,0,0.1)] transition-all" onClick={() => alert('📸 Galería de Fotos')}>
                                    <div className="text-[2rem] mb-2">📸</div>
                                    <div className="text-[0.9rem] font-semibold text-[#1f2937]">Ver Fotos</div>
                                </div>

                                <div className="p-5 bg-[#fdfbf7] rounded-xl text-center cursor-pointer border-2 border-transparent hover:bg-white hover:border-[#c7a35f] hover:-translate-y-1 hover:shadow-[0_4px_12px_rgba(0,0,0,0.1)] transition-all" onClick={() => alert('💬 Soporte al Cliente')}>
                                    <div className="text-[2rem] mb-2">💬</div>
                                    <div className="text-[0.9rem] font-semibold text-[#1f2937]">Soporte</div>
                                </div>

                                <div className="p-5 bg-[#fdfbf7] rounded-xl text-center cursor-pointer border-2 border-transparent hover:bg-white hover:border-[#c7a35f] hover:-translate-y-1 hover:shadow-[0_4px_12px_rgba(0,0,0,0.1)] transition-all" onClick={() => alert('🔍 Rastreo Detallado')}>
                                    <div className="text-[2rem] mb-2">🔍</div>
                                    <div className="text-[0.9rem] font-semibold text-[#1f2937]">Rastrear</div>
                                </div>
                            </div>
                        </div>

                        {/* Documents Card */}
                        <div className="bg-white rounded-xl p-[24px] shadow-[0_2px_4px_rgba(0,0,0,0.05)] mb-[20px]">
                            <h2 className="text-[1.25rem] font-bold text-[#1f2937] mb-5">Documentos</h2>

                            <div className="space-y-3">
                                <div className="flex justify-between items-center p-3.5 bg-[#fdfbf7] rounded-lg">
                                    <div className="flex items-center gap-3">
                                        <span className="text-[1.5rem]">📋</span>
                                        <div>
                                            <div className="font-semibold text-[#1f2937]">Contrato.pdf</div>
                                            <div className="text-[0.85rem] text-[#6b7280]">125 KB</div>
                                        </div>
                                    </div>
                                    <button className="px-4 py-2 rounded-md text-[0.85rem] font-semibold text-white hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(0,0,0,0.1)] transition-all cursor-pointer" style={{ background: 'linear-gradient(135deg, #c7a35f 0%, #f59e0b 100%)', border: 'none' }} onClick={() => alert('Descargando Contrato.pdf')}>
                                        Descargar
                                    </button>
                                </div>

                                <div className="flex justify-between items-center p-3.5 bg-[#fdfbf7] rounded-lg">
                                    <div className="flex items-center gap-3">
                                        <span className="text-[1.5rem]">🧾</span>
                                        <div>
                                            <div className="font-semibold text-[#1f2937]">Recibo Pago.pdf</div>
                                            <div className="text-[0.85rem] text-[#6b7280]">87 KB</div>
                                        </div>
                                    </div>
                                    <button className="px-4 py-2 rounded-md text-[0.85rem] font-semibold text-white hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(0,0,0,0.1)] transition-all cursor-pointer" style={{ background: 'linear-gradient(135deg, #c7a35f 0%, #f59e0b 100%)', border: 'none' }} onClick={() => alert('Descargando Recibo_Pago.pdf')}>
                                        Descargar
                                    </button>
                                </div>

                                <div className="flex justify-between items-center p-3.5 bg-[#fdfbf7] rounded-lg">
                                    <div className="flex items-center gap-3">
                                        <span className="text-[1.5rem]">📜</span>
                                        <div>
                                            <div className="font-semibold text-[#1f2937]">Factura.pdf</div>
                                            <div className="text-[0.85rem] text-[#6b7280]">92 KB</div>
                                        </div>
                                    </div>
                                    <button className="px-4 py-2 rounded-md text-[0.85rem] font-semibold text-white hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(0,0,0,0.1)] transition-all cursor-pointer" style={{ background: 'linear-gradient(135deg, #c7a35f 0%, #f59e0b 100%)', border: 'none' }} onClick={() => alert('Descargando Factura.pdf')}>
                                        Descargar
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Review Card */}
                        <div className="rounded-xl p-[24px] text-white" style={{ background: 'linear-gradient(135deg, #c7a35f 0%, #f59e0b 100%)' }}>
                            <h3 className="text-lg font-bold mb-3">🎉 ¡Comparte tu Experiencia!</h3>
                            <p className="text-[0.9rem] mb-4 opacity-95">Cuéntanos cómo ha sido tu experiencia con DC Graduaciones</p>
                            <button className="w-full py-3 rounded-lg font-semibold bg-white text-[#1e3a8a] border-2 border-white hover:bg-transparent hover:text-white transition-all" onClick={() => alert('⭐ Sistema de Reseñas')}>
                                Dejar Reseña
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
