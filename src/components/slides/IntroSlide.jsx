import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, ShieldCheck, Layers, HeartHandshake } from 'lucide-react';
import { ASSETS } from '../../data/wrappedData';
import { staggerContainer, fadeUpItem, popInCard } from '../MotionPresets';

export default function IntroSlide({ onStart }) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="show"
      className="w-full max-w-7xl mx-auto relative"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-9 lg:items-stretch">
        {/* Left column: Brand identity & bold headline */}
        <div className="lg:col-span-6 flex flex-col justify-center space-y-4">
          <motion.div variants={fadeUpItem} className="flex flex-wrap items-center gap-3">
            {/* Official logo with clearspace per Manual de Marca */}
            <div className="inline-flex items-center bg-white px-4 py-2.5 rounded-2xl shadow-2xl ring-1 ring-white/40">
              <img
                src={ASSETS.clinicLogo}
                alt="Clínica Salud Social S.A.S."
                className="h-9 sm:h-10 w-auto block"
              />
            </div>

            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-widest bg-[#8FBED2]/20 text-[#8FBED2] border border-[#8FBED2]/45 shadow-md">
              <Sparkles size={14} className="text-[#E2B345]" />
              Wrapped · Desarrollos
            </span>
          </motion.div>

          {/* Signature Brand Manual L-bracketed display headline */}
          <motion.div variants={fadeUpItem} className="relative inline-block py-2.5 px-3.5">
            <span className="absolute top-0 left-0 w-5 h-5 border-t-[3px] border-l-[3px] border-[#E2B345]" />
            <span className="absolute bottom-0 right-0 w-5 h-5 border-b-[3px] border-r-[3px] border-[#8FBED2]" />
            <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.35rem] font-black leading-[1.03] tracking-tight">
              Lo que creamos{' '}
              <span className="bg-gradient-to-r from-[#8FBED2] via-white to-[#E2B345] bg-clip-text text-transparent">
                juntos
              </span>{' '}
              este año.
            </h1>
          </motion.div>

          <motion.p
            variants={fadeUpItem}
            className="text-sm sm:text-base text-white/85 leading-relaxed max-w-xl"
          >
            Un recorrido <strong className="text-white">en orden cronológico</strong> por las{' '}
            <strong className="text-white">9 plataformas internas</strong> que hoy transforman la
            gestión, el soporte, la atención al paciente y la comunicación en{' '}
            <strong className="text-[#8FBED2]">Clínica Salud Social</strong>.
          </motion.p>

          {/* Elegant mini value strip */}
          <motion.div variants={fadeUpItem} className="flex flex-wrap gap-2">
            {[
              { icon: Layers, text: '9 Plataformas' },
              { icon: ShieldCheck, text: 'Orden cronológico' },
              { icon: HeartHandshake, text: 'Enfoque humano' },
            ].map(({ icon: Icon, text }) => (
              <span
                key={text}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl luxury-card text-xs font-bold text-white/95"
              >
                <Icon size={14} className="text-[#E2B345]" />
                {text}
              </span>
            ))}
          </motion.div>

          <motion.div variants={fadeUpItem} className="flex flex-wrap items-center gap-4 pt-1">
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.96 }}
              onClick={onStart}
              className="btn-shimmer inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-gradient-to-r from-[#8FBED2] via-[#a7d4e6] to-[#E2B345] text-[#151e3b] font-extrabold text-sm sm:text-base shadow-2xl shadow-[#101830]/60 cursor-pointer"
            >
              Comenzar experiencia
              <ArrowRight size={19} strokeWidth={2.7} />
            </motion.button>
            <span className="text-xs text-white/65 font-medium">
              Usa ← → o toca para navegar
            </span>
          </motion.div>
        </div>

        {/* Right column: Elevated showcase card symmetrically matched to text height */}
        <motion.div variants={popInCard} className="lg:col-span-6 relative flex">
          <div className="relative rounded-[26px] overflow-hidden border border-white/25 shadow-2xl min-h-[260px] lg:min-h-0 w-full h-full bg-[#1b2547] group">
            <img
              src={ASSETS.tableroImg}
              alt="Clínica Salud Social"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#16203f]/95 via-[#16203f]/25 to-transparent" />
            <div className="absolute inset-2.5 rounded-[18px] border border-white/15 pointer-events-none" />

            <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4">
              <div>
                <div className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#8FBED2]">
                  Clínica Salud Social S.A.S.
                </div>
                <div className="font-display text-lg sm:text-2xl font-black mt-0.5">
                  ¡Con pasión para servir!
                </div>
              </div>
              <div className="px-3.5 py-2 rounded-2xl luxury-dark text-center shrink-0">
                <div className="font-display text-lg sm:text-xl font-black text-[#E2B345] leading-none">
                  09
                </div>
                <div className="text-[10px] uppercase tracking-wider text-white/75 font-bold mt-0.5">
                  Soluciones
                </div>
              </div>
            </div>
          </div>

          {/* Floating top-right live badge — aligned cleanly inside card */}
          <div className="hidden sm:flex items-center gap-2 absolute top-4 right-4 px-3.5 py-1.5 rounded-2xl luxury-dark border-[#8FBED2]/40 text-xs font-bold shadow-2xl">
            <span className="w-2.5 h-2.5 rounded-full bg-[#3BB24A] shadow-[0_0_10px_#3BB24A]" />
            Ecosistema Institucional
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
