import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileCheck2,
  CheckCircle2,
  Award,
  Mail,
  FileText,
  CalendarClock,
  ShieldCheck,
} from 'lucide-react';
import { ASSETS, DOCUGESTION_DATA } from '../../data/wrappedData';
import { staggerContainer, fadeUpItem, popInCard } from '../MotionPresets';

export default function DocugestionSlide() {
  const [modIdx, setModIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setModIdx((prev) => (prev + 1) % DOCUGESTION_DATA.modules.length);
    }, 2600);
    return () => clearInterval(id);
  }, []);

  const activeMod = DOCUGESTION_DATA.modules[modIdx];

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="show"
      className="w-full max-w-7xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 lg:items-stretch">
        {/* Left: Dedicated Docugestión Brand Logo Showcase symmetrically matched */}
        <motion.div variants={popInCard} className="lg:col-span-5 relative order-2 lg:order-1 flex">
          <div className="relative rounded-[28px] overflow-hidden border border-white/25 shadow-2xl w-full h-full bg-gradient-to-br from-[#ffffff] via-[#eef4fc] to-[#dce8f8] p-5 sm:p-6 flex flex-col justify-between gap-4">
            {/* Subtle decorative brand accent stripes */}
            <div className="absolute -top-16 -right-16 w-44 h-44 rounded-full bg-[#415388]/10 pointer-events-none" />
            <div className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-[#8FBED2]/25 pointer-events-none" />

            {/* Top tag */}
            <div className="relative z-10 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#415388]/10 text-[#415388] text-[11px] font-extrabold uppercase tracking-wider">
                <ShieldCheck size={13} /> Plataforma Institucional
              </span>
              <span className="font-display text-xs font-black text-[#415388]/60">RR. HH.</span>
            </div>

            {/* Official Docugestión Logo Hero */}
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10 py-4 sm:py-5 flex items-center justify-center"
            >
              <img
                src={ASSETS.docugestionLogo}
                alt="Docugestión"
                className="w-full max-w-[290px] h-auto object-contain mix-blend-multiply"
              />
            </motion.div>

            {/* Live rotating module bar inside the brand card */}
            <div className="relative z-10 rounded-2xl p-4 bg-[#162347] text-white border border-[#415388]/40 shadow-xl space-y-2.5">
              <div className="flex items-center justify-between text-[11px] font-extrabold uppercase tracking-widest text-[#8FBED2]">
                <span className="inline-flex items-center gap-1.5">
                  <Award size={13} className="text-[#E2B345]" /> Módulos integrados
                </span>
                <span className="font-display text-[#E2B345]">
                  0{modIdx + 1} / 0{DOCUGESTION_DATA.modules.length}
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMod.label}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="flex items-center justify-between gap-2"
                >
                  <div>
                    <div className="font-display text-base sm:text-lg font-black text-white">
                      {activeMod.label}
                    </div>
                    <div className="text-xs text-white/75">{activeMod.status}</div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#7BA8D9]/25 border border-[#7BA8D9]/50 text-[11px] font-bold text-[#c9e1fa] shrink-0">
                    Activo
                  </span>
                </motion.div>
              </AnimatePresence>

              <div className="flex flex-wrap gap-2 pt-1.5 border-t border-white/10">
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-white/85">
                  <FileText size={12} className="text-[#E2B345]" /> Certificados PDF
                </span>
                <span className="text-white/30">·</span>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-white/85">
                  <CalendarClock size={12} className="text-[#8FBED2]" /> Turnos
                </span>
                <span className="text-white/30">·</span>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-white/85">
                  <Mail size={12} className="text-[#3BB24A]" /> Notificaciones
                </span>
              </div>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-2 absolute top-4 right-4 px-3.5 py-1.5 rounded-2xl luxury-dark border-[#E2B345]/45 text-xs font-bold z-20">
            <span className="w-2 h-2 rounded-full bg-[#E2B345]" />
            Talento Humano 360°
          </div>
        </motion.div>

        {/* Right: Content symmetrically balanced */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-4 order-1 lg:order-2">
          <motion.div variants={fadeUpItem} className="flex flex-col items-start">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-widest bg-[#7BA8D9]/20 text-[#b8d8f8] border border-[#7BA8D9]/45 mb-2.5">
              <FileCheck2 size={14} />
              Desarrollo #05 · Gestión Administrativa y RR. HH.
            </span>

            <div className="relative inline-block py-1.5 px-3">
              <span className="absolute top-0 left-0 w-5 h-5 border-t-[3px] border-l-[3px] border-[#7BA8D9]" />
              <span className="absolute bottom-0 right-0 w-5 h-5 border-b-[3px] border-r-[3px] border-[#E2B345]" />
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight">
                Docu<span className="text-[#7BA8D9]">gestión</span>
              </h2>
            </div>

            <p className="text-sm sm:text-base text-white/85 mt-2 max-w-xl leading-relaxed">
              Plataforma interna de gestión administrativa y de recursos humanos que centraliza el
              acompañamiento, los trámites y el desarrollo de cada colaborador.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {DOCUGESTION_DATA.highlights.map((item) => (
              <motion.div
                key={item}
                variants={fadeUpItem}
                whileHover={{ x: 3 }}
                className="luxury-card flex items-start gap-2.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-[13.5px] leading-snug"
              >
                <CheckCircle2 size={16} className="text-[#7BA8D9] shrink-0 mt-0.5" />
                <span>{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
