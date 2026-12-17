import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, CheckCircle2, ShieldCheck, ArrowRight, Sparkles } from 'lucide-react';
import { ASSETS, COMPRAS_DATA } from '../../data/wrappedData';
import { soundEngine } from '../../utils/soundEngine';
import { staggerContainer, fadeUpItem, popInCard } from '../MotionPresets';

export default function ComprasSlide() {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % COMPRAS_DATA.steps.length);
    }, 2800);
    return () => clearInterval(id);
  }, []);

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="show"
      className="w-full max-w-7xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 lg:items-stretch">
        {/* Left: Content & Interactive 5-Stage Pipeline */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-4">
          <motion.div variants={fadeUpItem} className="flex flex-col items-start">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-widest bg-[#3BB24A]/20 text-[#a5f5ae] border border-[#3BB24A]/45 mb-2.5">
              <ShoppingBag size={14} />
              Desarrollo #09 · Abastecimiento
            </span>

            <div className="relative inline-block py-1.5 px-3">
              <span className="absolute top-0 left-0 w-5 h-5 border-t-[3px] border-l-[3px] border-[#3BB24A]" />
              <span className="absolute bottom-0 right-0 w-5 h-5 border-b-[3px] border-r-[3px] border-[#8FBED2]" />
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight">
                Gestión de <span className="text-[#8FBED2]">Compras</span>
              </h2>
            </div>

            <p className="text-sm sm:text-base text-white/85 mt-2 max-w-xl leading-relaxed">
              Control total del ciclo de adquisiciones: desde que nace la solicitud hasta que el
              pedido llega a su destino con total transparencia.
            </p>
          </motion.div>

          {/* Interactive 5-stage pipeline with live progress rail */}
          <motion.div
            variants={fadeUpItem}
            className="luxury-dark rounded-2xl p-4 border-[#3BB24A]/35 space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#a5f5ae] inline-flex items-center gap-1.5">
                <Sparkles size={13} /> Flujo interactivo (toca cualquier etapa)
              </span>
              <span className="font-display text-xs font-black text-[#8FBED2]">
                Etapa {activeStep + 1} / {COMPRAS_DATA.steps.length}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {COMPRAS_DATA.steps.map((step, idx) => {
                const isActive = idx === activeStep;
                const isPast = idx < activeStep;
                return (
                  <div key={step.name} className="inline-flex items-center gap-1.5">
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.06 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        setActiveStep(idx);
                        soundEngine.playPop();
                      }}
                      className={`px-3 py-1.5 rounded-full text-xs sm:text-[13px] font-extrabold transition-all cursor-pointer ${
                        isActive
                          ? 'bg-gradient-to-r from-[#3BB24A] to-[#8FBED2] text-[#071f13] shadow-lg shadow-[#3BB24A]/30'
                          : isPast
                            ? 'bg-[#3BB24A]/25 text-[#c8facc] border border-[#3BB24A]/40'
                            : 'bg-white/10 text-white/85 hover:bg-white/20'
                      }`}
                    >
                      {idx + 1}. {step.name}
                    </motion.button>
                    {idx < COMPRAS_DATA.steps.length - 1 && (
                      <ArrowRight
                        size={13}
                        className={isPast ? 'text-[#3BB24A]' : 'text-white/35'}
                      />
                    )}
                  </div>
                );
              })}
            </div>

            {/* Progress bar under steps */}
            <div className="h-1 rounded-full bg-white/10 overflow-hidden">
              <motion.div
                animate={{ scaleX: (activeStep + 1) / COMPRAS_DATA.steps.length }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-full bg-gradient-to-r from-[#3BB24A] to-[#8FBED2] origin-left"
              />
            </div>

            <AnimatePresence mode="wait">
              <motion.p
                key={activeStep}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="text-xs sm:text-sm text-white/90"
              >
                <strong className="text-[#a5f5ae]">
                  {COMPRAS_DATA.steps[activeStep].name}:
                </strong>{' '}
                {COMPRAS_DATA.steps[activeStep].desc}
              </motion.p>
            </AnimatePresence>
          </motion.div>

          {/* 6 Highlights in refined 2-col grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {COMPRAS_DATA.highlights.map((item) => (
              <motion.div
                key={item}
                variants={fadeUpItem}
                whileHover={{ x: 3 }}
                className="luxury-card flex items-start gap-2.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-[13.5px] leading-snug"
              >
                <CheckCircle2 size={16} className="text-[#3BB24A] shrink-0 mt-0.5" />
                <span>{item}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right: Elevated Photo Card + 5 Roles — matched to text height */}
        <motion.div variants={popInCard} className="lg:col-span-5 relative flex">
          <div className="relative rounded-[28px] overflow-hidden border border-white/25 shadow-2xl min-h-[280px] lg:min-h-0 w-full h-full bg-[#0d2a21] group">
            <img
              src={ASSETS.comprasBg}
              alt="Gestión de Compras en Clínica Salud Social"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#071f17]/95 via-[#071f17]/30 to-transparent" />
            <div className="absolute inset-2.5 rounded-[20px] border border-white/15 pointer-events-none" />

            <div className="absolute bottom-4 left-4 right-4">
              <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#a5f5ae] mb-2.5">
                <ShieldCheck size={15} />5 roles con permisos diferenciados
              </div>
              <div className="flex flex-wrap gap-2">
                {COMPRAS_DATA.roles.map((role) => (
                  <span
                    key={role}
                    className="px-3 py-1 rounded-full text-xs font-bold bg-[#071f17]/85 border border-[#3BB24A]/50 text-white shadow-sm"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-2 absolute top-4 right-4 px-3.5 py-1.5 rounded-2xl luxury-dark border-[#3BB24A]/45 text-xs font-bold">
            <span className="w-2 h-2 rounded-full bg-[#3BB24A]" />
            Trazabilidad 360°
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
