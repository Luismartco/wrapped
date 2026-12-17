import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Scale, CheckCircle2, FileCheck, Filter, ShieldCheck } from 'lucide-react';
import { ASSETS, AUDIFACT_DATA } from '../../data/wrappedData';
import { staggerContainer, fadeUpItem, popInCard } from '../MotionPresets';

const AUDIT_FLOW = [
  'Registro de facturas',
  'Auditoría por ítem',
  'Cálculo de glosas',
  'Visto bueno y pago',
];

export default function AudiFactSlide() {
  const [stepIdx, setStepIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setStepIdx((prev) => (prev + 1) % AUDIFACT_DATA.steps.length);
    }, 2600);
    return () => clearInterval(id);
  }, []);

  const currentStep = AUDIFACT_DATA.steps[stepIdx];

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="show"
      className="w-full max-w-7xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 lg:items-stretch">
        {/* Left: Dedicated AudiFact Emblem Showcase */}
        <motion.div variants={popInCard} className="lg:col-span-5 relative order-2 lg:order-1 flex">
          <div className="relative rounded-[28px] overflow-hidden border border-white/25 shadow-2xl w-full h-full bg-gradient-to-br from-[#ffffff] via-[#eef3fb] to-[#dce5f5] p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div className="absolute -top-16 -right-16 w-44 h-44 rounded-full bg-[#415388]/12 pointer-events-none" />
            <div className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-[#E2B345]/18 pointer-events-none" />

            <div className="relative z-10 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#415388]/12 text-[#415388] text-[11px] font-extrabold uppercase tracking-wider">
                <ShieldCheck size={13} /> Auditoría Médica
              </span>
              <span className="font-display text-xs font-black text-[#415388]/65">HONORARIOS</span>
            </div>

            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10 py-2 flex items-center justify-center"
            >
              <img
                src={ASSETS.audifactLogo}
                alt="Logo AudiFact"
                className="w-48 sm:w-56 h-auto object-contain mix-blend-multiply"
              />
            </motion.div>

            <div className="relative z-10 rounded-2xl p-4 bg-[#141f3f] text-white border border-[#E2B345]/40 shadow-xl space-y-2.5">
              <div className="flex items-center justify-between text-[11px] font-extrabold uppercase tracking-widest text-[#8FBED2]">
                <span>Ciclo de auditoría</span>
                <span className="font-display text-[#E2B345]">
                  Paso {stepIdx + 1} / {AUDIFACT_DATA.steps.length}
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep.label}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="flex items-center justify-between gap-2"
                >
                  <div>
                    <div className="font-display text-base sm:text-lg font-black text-white">
                      {currentStep.label}
                    </div>
                    <div className="text-xs text-white/75">{currentStep.desc}</div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#E2B345]/20 border border-[#E2B345]/50 text-[11px] font-bold text-[#f5d47a] shrink-0">
                    Verificado
                  </span>
                </motion.div>
              </AnimatePresence>

              <div className="flex flex-wrap gap-2 pt-1.5 border-t border-white/10">
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-white/85">
                  <FileCheck size={12} className="text-[#E2B345]" /> Exportación PDF
                </span>
                <span className="text-white/30">·</span>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-white/85">
                  <Filter size={12} className="text-[#8FBED2]" /> Búsquedas con filtros
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right: Content symmetrically balanced from top to bottom */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-4 order-1 lg:order-2">
          <motion.div variants={fadeUpItem} className="flex flex-col items-start">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-widest bg-[#E2B345]/20 text-[#f5d47a] border border-[#E2B345]/45 mb-2.5">
              <Scale size={14} />
              Desarrollo #02 · Auditoría de Honorarios
            </span>

            <div className="relative inline-block py-1.5 px-3">
              <span className="absolute top-0 left-0 w-5 h-5 border-t-[3px] border-l-[3px] border-[#E2B345]" />
              <span className="absolute bottom-0 right-0 w-5 h-5 border-b-[3px] border-r-[3px] border-[#8FBED2]" />
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight">
                Audi<span className="text-[#E2B345]">Fact</span>
              </h2>
            </div>

            <p className="text-sm sm:text-base text-white/85 mt-2 max-w-xl leading-relaxed">
              Aplicación institucional para la gestión y auditoría precisa de facturas de
              honorarios, asegurando pagos transparentes y respaldados.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {AUDIFACT_DATA.highlights.map((item) => (
              <motion.div
                key={item}
                variants={fadeUpItem}
                whileHover={{ x: 3 }}
                className="luxury-card flex items-start gap-2.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-[13.5px] leading-snug"
              >
                <CheckCircle2 size={16} className="text-[#E2B345] shrink-0 mt-0.5" />
                <span>{item}</span>
              </motion.div>
            ))}
          </div>

          {/* Enriched Audit Flow Card aligned with bottom of left column */}
          <motion.div
            variants={fadeUpItem}
            className="luxury-dark rounded-2xl p-4 border-[#E2B345]/35 space-y-2.5"
          >
            <div className="text-[11px] font-extrabold uppercase tracking-widest text-[#f5d47a]">
              Flujo completo de revisión y autorización
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {AUDIT_FLOW.map((step, idx) => (
                <div
                  key={step}
                  className="rounded-xl p-2.5 bg-white/[0.06] border border-white/12 flex flex-col gap-0.5"
                >
                  <span className="text-[10px] font-display font-black text-[#E2B345]">
                    PASO 0{idx + 1}
                  </span>
                  <span className="text-xs font-bold text-white/95 leading-snug">{step}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
