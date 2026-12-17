import { motion } from 'framer-motion';
import { Printer, Wifi, Footprints, BellRing, Clock, CheckCircle2 } from 'lucide-react';
import { ASSETS, PRINTING_DATA } from '../../data/wrappedData';
import { staggerContainer, fadeUpItem, popInCard } from '../MotionPresets';

const PILLAR_ICONS = [Wifi, Footprints, BellRing, Clock];

const PRINTING_BENEFITS = [
  'Visibilidad centralizada de toda la clínica',
  'Reposición preventiva sin detener áreas',
  'Optimización del tiempo del equipo de soporte',
];

export default function PrintingSlide() {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="show"
      className="w-full max-w-7xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 lg:items-stretch">
        {/* Left: Content symmetrically balanced from top to bottom */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-4">
          <motion.div variants={fadeUpItem} className="flex flex-col items-start">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-widest bg-[#8FBED2]/20 text-[#8FBED2] border border-[#8FBED2]/45 mb-2.5">
              <Printer size={14} />
              Desarrollo #08 · Monitoreo de Impresión
            </span>

            <div className="relative inline-block py-1.5 px-3">
              <span className="absolute top-0 left-0 w-5 h-5 border-t-[3px] border-l-[3px] border-[#8FBED2]" />
              <span className="absolute bottom-0 right-0 w-5 h-5 border-b-[3px] border-r-[3px] border-[#E2B345]" />
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight">
                Print<span className="text-[#8FBED2]">ing</span>
              </h2>
            </div>

            <p className="text-sm sm:text-base text-white/85 mt-2 max-w-xl leading-relaxed">
              Aplicativo ágil para monitorear en red el nivel de tinta de las impresoras de la
              clínica, evitando recorridos manuales y anticipando cada recambio.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {PRINTING_DATA.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx];
              return (
                <motion.div
                  key={pillar.title}
                  variants={fadeUpItem}
                  whileHover={{ y: -4 }}
                  className="luxury-card p-4 rounded-2xl space-y-1.5 transition-shadow hover:shadow-xl"
                >
                  <div className="flex items-center gap-2.5 font-bold text-sm">
                    <span className="w-8 h-8 rounded-xl bg-[#8FBED2]/20 border border-[#8FBED2]/40 text-[#8FBED2] inline-flex items-center justify-center shrink-0">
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

          {/* Enriched Daily Impact Bar aligned with bottom of right column */}
          <motion.div
            variants={fadeUpItem}
            className="luxury-dark rounded-2xl p-4 border-[#8FBED2]/35 space-y-2"
          >
            <div className="text-[11px] font-extrabold uppercase tracking-widest text-[#8FBED2]">
              Impacto en la operación diaria
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {PRINTING_BENEFITS.map((b) => (
                <div
                  key={b}
                  className="flex items-start gap-2 rounded-xl p-2.5 bg-white/[0.06] border border-white/10 text-[11px] font-semibold text-white/90 leading-snug"
                >
                  <CheckCircle2 size={14} className="text-[#8FBED2] shrink-0 mt-0.5" />
                  <span>{b}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right: Printing Logo (seamless blend) + Live Animated CMYK Monitor */}
        <motion.div variants={popInCard} className="lg:col-span-5 relative flex">
          <div className="relative rounded-[28px] overflow-hidden border border-white/25 shadow-2xl w-full h-full bg-gradient-to-br from-[#ffffff] via-[#f2f8fc] to-[#e1eef7] p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div className="relative z-10 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1f4868]/12 text-[#1f4868] text-[11px] font-extrabold uppercase tracking-wider">
                <Wifi size={13} /> Conectado en red
              </span>
              <span className="font-display text-xs font-black text-[#1f4868]/65">EN VIVO</span>
            </div>

            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10 py-1 flex items-center justify-center"
            >
              <img
                src={ASSETS.printingLogo}
                alt="Logo Printing"
                className="w-40 sm:w-44 h-auto object-contain mix-blend-multiply"
              />
            </motion.div>

            <div className="relative z-10 rounded-2xl p-4 bg-[#112238] text-white border border-[#8FBED2]/40 shadow-xl space-y-2.5">
              <div className="flex items-center justify-between text-[11px] font-extrabold uppercase tracking-widest text-[#8FBED2]">
                <span>Niveles de tinta en tiempo real</span>
                <span className="inline-flex items-center gap-1 text-[#3BB24A]">
                  <span className="w-2 h-2 rounded-full bg-[#3BB24A]" /> En línea
                </span>
              </div>

              <div className="grid grid-cols-4 gap-2.5 pt-1">
                {PRINTING_DATA.inks.map((ink, idx) => (
                  <div key={ink.name} className="text-center space-y-1.5">
                    <div className="h-16 rounded-xl bg-white/10 p-1 flex items-end overflow-hidden border border-white/10">
                      <motion.div
                        initial={{ scaleY: 0 }}
                        animate={{ scaleY: ink.level / 100 }}
                        transition={{
                          delay: 0.25 + idx * 0.1,
                          duration: 0.85,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="w-full h-full rounded-lg origin-bottom"
                        style={{ backgroundColor: ink.color }}
                      />
                    </div>
                    <div className="font-display text-xs font-black">{ink.level}%</div>
                    <div className="text-[10px] text-white/70 font-semibold">{ink.name}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
