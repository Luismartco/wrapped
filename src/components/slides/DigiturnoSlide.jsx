import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MonitorPlay, Volume2, Printer, Users, Sliders } from 'lucide-react';
import { ASSETS, DIGITURNO_DATA } from '../../data/wrappedData';
import { staggerContainer, fadeUpItem, popInCard } from '../MotionPresets';

const LIVE_TURNS = [
  { code: 'A-042', service: 'Consulta Externa', module: 'Módulo 03', next: 'A-043' },
  { code: 'P-015', service: 'Atención Prioritaria', module: 'Módulo 01', next: 'P-016' },
  { code: 'L-108', service: 'Laboratorio Clínico', module: 'Ventanilla 04', next: 'L-109' },
];

const PILLAR_ICONS = [Printer, Volume2, Users, Sliders];

export default function DigiturnoSlide() {
  const [turnIdx, setTurnIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setTurnIdx((prev) => (prev + 1) % LIVE_TURNS.length);
    }, 3000);
    return () => clearInterval(id);
  }, []);

  const currentTurn = LIVE_TURNS[turnIdx];

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="show"
      className="w-full max-w-7xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 lg:items-stretch">
        {/* Left: Content & 4 luxury pillars */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-4">
          <motion.div variants={fadeUpItem} className="flex flex-col items-start">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-widest bg-[#E2B345]/20 text-[#f5d47a] border border-[#E2B345]/45 mb-2.5">
              <MonitorPlay size={14} />
              Desarrollo #04 · Atención al Paciente
            </span>

            <div className="relative inline-block py-1.5 px-3">
              <span className="absolute top-0 left-0 w-5 h-5 border-t-[3px] border-l-[3px] border-[#E2B345]" />
              <span className="absolute bottom-0 right-0 w-5 h-5 border-b-[3px] border-r-[3px] border-[#8FBED2]" />
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight">
                Digi<span className="text-[#E2B345]">turno</span>
              </h2>
            </div>

            <p className="text-sm sm:text-base text-white/85 mt-2 max-w-xl leading-relaxed">
              Gestión inteligente de turnos clínicos que ordena cada sala de espera y brinda una
              atención más ágil, clara y humana desde el primer minuto.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {DIGITURNO_DATA.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx];
              return (
                <motion.div
                  key={pillar.title}
                  variants={fadeUpItem}
                  whileHover={{ y: -4 }}
                  className="luxury-card p-4 rounded-2xl space-y-1.5 transition-shadow hover:shadow-xl"
                >
                  <div className="flex items-center gap-2.5 font-bold text-sm">
                    <span className="w-8 h-8 rounded-xl bg-[#E2B345]/20 border border-[#E2B345]/40 text-[#f5d47a] inline-flex items-center justify-center shrink-0">
                      <Icon size={16} />
                    </span>
                    <span>{pillar.title}</span>
                  </div>
                  <p className="text-xs sm:text-[13px] text-white/78 leading-relaxed">
                    {pillar.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Right: Clinic photo + Digiturno emblem + Live Simulated Screen */}
        <motion.div variants={popInCard} className="lg:col-span-5 relative flex">
          <div className="relative rounded-[28px] overflow-hidden border border-white/25 shadow-2xl min-h-[290px] lg:min-h-0 w-full h-full bg-[#2b0f45] group">
            <img
              src={ASSETS.digiturnoBg}
              alt="Clínica Salud Social Urgencias"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1e0933]/95 via-[#1e0933]/30 to-[#1e0933]/50" />
            <div className="absolute inset-2.5 rounded-[20px] border border-white/15 pointer-events-none" />

            {/* Digiturno brand emblem */}
            <div className="absolute top-4 right-4 px-3.5 py-2 rounded-2xl luxury-dark border-white/25">
              <img
                src={ASSETS.digiturnoLogo}
                alt="Logo Digiturno"
                className="h-11 w-auto brightness-125"
              />
            </div>

            {/* Simulated TV Turn Caller */}
            <div className="absolute bottom-4 left-4 right-4 rounded-2xl p-4 luxury-dark border-[#E2B345]/50">
              <div className="flex items-center justify-between mb-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-widest text-[#f5d47a]">
                  <Volume2 size={14} /> Llamado en pantalla y por voz
                </span>
                <div className="flex items-center gap-1 h-3.5">
                  {[0, 0.15, 0.3, 0.45, 0.2].map((delay, i) => (
                    <span
                      key={i}
                      className="w-[3px] h-full rounded bg-[#E2B345]"
                      style={{ animation: `sound-bar 0.85s ease-in-out ${delay}s infinite` }}
                    />
                  ))}
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTurn.code}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28 }}
                  className="flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="font-display text-3xl sm:text-4xl font-black leading-none text-white">
                      {currentTurn.code}
                    </div>
                    <div className="text-xs text-white/80 mt-1">{currentTurn.service}</div>
                  </div>
                  <div className="text-right space-y-1">
                    <span className="inline-block px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#E2B345] to-[#f2cb6c] text-[#210b36] font-extrabold text-xs sm:text-sm shadow-md">
                      {currentTurn.module}
                    </span>
                    <div className="text-[11px] text-white/60 font-semibold">
                      Siguiente: <span className="text-white/90">{currentTurn.next}</span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-2 absolute top-4 left-4 px-3.5 py-1.5 rounded-2xl luxury-dark border-[#E2B345]/45 text-xs font-bold">
            <span className="w-2 h-2 rounded-full bg-[#E2B345]" />
            Kiosco + Pantalla + Voz
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
