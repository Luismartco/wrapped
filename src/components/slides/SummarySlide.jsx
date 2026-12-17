import { motion } from 'framer-motion';
import { Award, ArrowUpRight, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { ASSETS, ECOSYSTEM_SUMMARY } from '../../data/wrappedData';
import { staggerContainer, fadeUpItem } from '../MotionPresets';

export default function SummarySlide({ onJump }) {
  const triggerSparkle = () => {
    confetti({
      particleCount: 45,
      spread: 65,
      origin: { y: 0.65 },
      colors: ['#415388', '#8FBED2', '#5B9A93', '#E2B345', '#ffffff'],
    });
  };

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="show"
      className="w-full max-w-6xl mx-auto space-y-3.5"
    >
      <motion.div variants={fadeUpItem} className="text-center space-y-1.5">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-widest bg-[#E2B345]/20 text-[#f5d47a] border border-[#E2B345]/45">
          <Award size={13} />
          Tu Tarjeta Wrapped
        </span>
        <h2 className="font-display text-2xl sm:text-4xl font-black tracking-tight">
          Nuestro Top 9 de <span className="text-[#E2B345]">Innovación</span>
        </h2>
        <p className="text-xs sm:text-sm text-white/80 max-w-xl mx-auto">
          Nueve soluciones propias presentadas en{' '}
          <strong className="text-[#8FBED2]">orden cronológico</strong>. Toca cualquiera para volver
          a explorarla.
        </p>
      </motion.div>

      {/* Luxury Spotify Wrapped Poster Card */}
      <motion.div
        variants={fadeUpItem}
        className="relative rounded-[26px] p-[1.5px] bg-gradient-to-br from-[#8FBED2]/60 via-white/20 to-[#E2B345]/60 shadow-2xl"
      >
        <div className="rounded-[25px] p-4 sm:p-5 bg-[#111936]/92 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/15">
            <div className="bg-white px-3.5 py-1.5 rounded-xl shadow-md">
              <img
                src={ASSETS.clinicLogo}
                alt="Clínica Salud Social"
                className="h-7 w-auto block"
              />
            </div>

            <div className="flex items-center gap-3">
              <div className="text-right">
                <div className="font-display text-[11px] font-extrabold tracking-[0.14em] text-[#E2B345]">
                  WRAPPED · ECOSISTEMA INTERNO
                </div>
                <div className="text-xs text-white/75">Clínica Salud Social S.A.S.</div>
              </div>
              <motion.button
                type="button"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                onClick={triggerSparkle}
                title="Celebrar"
                className="w-9 h-9 rounded-xl bg-[#E2B345]/20 border border-[#E2B345]/50 text-[#E2B345] flex items-center justify-center cursor-pointer"
              >
                <Sparkles size={16} />
              </motion.button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {ECOSYSTEM_SUMMARY.map((item, idx) => (
              <motion.button
                key={item.name}
                type="button"
                variants={fadeUpItem}
                whileHover={{ scale: 1.025, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onJump(item.slideIndex)}
                className="luxury-card flex items-start justify-between gap-2.5 text-left p-3 rounded-2xl cursor-pointer transition-all hover:bg-white/[0.12]"
                style={{ borderColor: `${item.color}65` }}
              >
                <div className="flex gap-2.5 items-start">
                  <span
                    className="font-display text-lg font-black leading-none mt-0.5"
                    style={{ color: item.color }}
                  >
                    0{idx + 1}
                  </span>
                  <div>
                    <div className="font-bold text-xs sm:text-sm leading-tight">{item.name}</div>
                    <div className="text-[11px] text-white/75 leading-snug mt-0.5">
                      {item.tagline}
                    </div>
                    <span
                      className="inline-block mt-1.5 text-[10px] font-extrabold px-2 py-0.5 rounded-full"
                      style={{ backgroundColor: `${item.color}28`, color: item.color }}
                    >
                      {item.badge}
                    </span>
                  </div>
                </div>
                <ArrowUpRight size={15} style={{ color: item.color }} className="shrink-0 mt-0.5" />
              </motion.button>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
