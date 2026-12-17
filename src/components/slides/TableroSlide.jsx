import { motion } from 'framer-motion';
import { Activity, CheckCircle2, RefreshCw, Download, Shield, FileText } from 'lucide-react';
import { ASSETS, TABLERO_DATA } from '../../data/wrappedData';
import { staggerContainer, fadeUpItem, popInCard } from '../MotionPresets';

const TABLERO_PILLARS = [
  { icon: RefreshCw, title: 'Siempre actualizado', desc: 'Sincronización automática cada hora y carga manual.' },
  { icon: FileText, title: 'Detalle clínico', desc: 'Consulta directa de fichas clínicas y reportes.' },
  { icon: Shield, title: 'Acceso seguro', desc: 'Roles diferenciados y administración de usuarios.' },
];

export default function TableroSlide() {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="show"
      className="w-full max-w-7xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 lg:items-stretch">
        {/* Left: Clinic photo + animated clinical indicator dashboard */}
        <motion.div
          variants={popInCard}
          className="lg:col-span-5 flex flex-col gap-3.5 order-2 lg:order-1"
        >
          <div className="relative rounded-[26px] overflow-hidden border border-white/25 shadow-2xl flex-1 min-h-[190px] w-full bg-[#401712] group">
            <img
              src={ASSETS.tableroImg}
              alt="Tablero Hospitalario Clínica Salud Social"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#32100c]/95 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-3.5 right-3.5 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full luxury-dark border-[#E2B345]/50 text-xs font-bold">
                <RefreshCw size={12} className="text-[#E2B345]" /> Actualización cada hora
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full luxury-dark border-[#8FBED2]/50 text-xs font-bold">
                <Download size={12} className="text-[#8FBED2]" /> Excel y CSV
              </span>
            </div>
          </div>

          <div className="luxury-dark rounded-2xl p-4 border-[#E2B345]/35 space-y-2.5 shrink-0">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#f5d47a]">
                Indicadores del censo hospitalario
              </span>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#8FBED2]">
                <span className="w-2 h-2 rounded-full bg-[#3BB24A]" /> Activo
              </span>
            </div>

            <div className="space-y-2.5">
              {TABLERO_DATA.metrics.map((m, idx) => (
                <div key={m.label} className="space-y-1">
                  <div className="flex justify-between text-xs sm:text-[13px] font-bold">
                    <span>{m.label}</span>
                    <span className="font-display text-xs" style={{ color: m.color }}>
                      En línea
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-white/12 overflow-hidden">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: m.value / 100 }}
                      transition={{
                        delay: 0.25 + idx * 0.1,
                        duration: 0.8,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="h-full rounded-full origin-left"
                      style={{
                        background: `linear-gradient(90deg, ${m.color}, #ffffff)`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right: Content symmetrically balanced from top to bottom */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-4 order-1 lg:order-2">
          <motion.div variants={fadeUpItem} className="flex flex-col items-start">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-widest bg-[#E2B345]/20 text-[#f5d47a] border border-[#E2B345]/45 mb-2.5">
              <Activity size={14} />
              Desarrollo #07 · Inteligencia Hospitalaria
            </span>

            <div className="relative inline-block py-1.5 px-3">
              <span className="absolute top-0 left-0 w-5 h-5 border-t-[3px] border-l-[3px] border-[#E2B345]" />
              <span className="absolute bottom-0 right-0 w-5 h-5 border-b-[3px] border-r-[3px] border-[#C44831]" />
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight">
                Tablero <span className="text-[#E2B345]">Hospitalario</span>
              </h2>
            </div>

            <p className="text-sm sm:text-base text-white/85 mt-2 max-w-xl leading-relaxed">
              Una vista panorámica para consultar y analizar el censo de pacientes, impulsando
              decisiones clínicas y administrativas más oportunas.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {TABLERO_DATA.highlights.map((item) => (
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

          {/* Enriched Operational Pillars Card aligned with bottom of left column */}
          <motion.div
            variants={fadeUpItem}
            className="luxury-dark rounded-2xl p-4 border-[#E2B345]/35"
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {TABLERO_PILLARS.map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="rounded-xl p-2.5 bg-white/[0.06] border border-white/10"
                >
                  <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#f5d47a]">
                    <Icon size={13} /> {title}
                  </div>
                  <div className="text-[11px] text-white/75 leading-snug mt-1">{desc}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
