import { useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { RotateCcw, Heart, LayoutGrid } from 'lucide-react';
import { ASSETS } from '../../data/wrappedData';
import { staggerContainer, fadeUpItem, popInCard } from '../MotionPresets';

export default function FinaleSlide({ onRestart, onJumpSummary }) {
  useEffect(() => {
    const t1 = setTimeout(() => {
      confetti({
        particleCount: 65,
        spread: 75,
        origin: { y: 0.65 },
        colors: ['#415388', '#8FBED2', '#5B9A93', '#E2B345', '#ffffff'],
      });
    }, 260);
    const t2 = setTimeout(() => {
      confetti({
        particleCount: 38,
        angle: 60,
        spread: 55,
        origin: { x: 0.08, y: 0.7 },
        colors: ['#8FBED2', '#E2B345', '#ffffff'],
      });
      confetti({
        particleCount: 38,
        angle: 120,
        spread: 55,
        origin: { x: 0.92, y: 0.7 },
        colors: ['#415388', '#5B9A93', '#E2B345'],
      });
    }, 780);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="show"
      className="w-full max-w-7xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 lg:items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
          <motion.span
            variants={fadeUpItem}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-widest bg-[#8FBED2]/20 text-[#8FBED2] border border-[#8FBED2]/45"
          >
            <Heart size={14} fill="#8FBED2" />
            Solidaridad, amor y empatía
          </motion.span>

          <motion.div variants={fadeUpItem} className="relative inline-block py-2.5 px-4">
            <span className="absolute top-0 left-0 w-6 h-6 border-t-[3px] border-l-[3px] border-[#E2B345]" />
            <span className="absolute bottom-0 right-0 w-6 h-6 border-b-[3px] border-r-[3px] border-[#8FBED2]" />
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-black leading-[1.03] tracking-tight">
              Innovamos{' '}
              <span className="bg-gradient-to-r from-[#8FBED2] via-white to-[#E2B345] bg-clip-text text-transparent">
                ¡con pasión para servir!
              </span>
            </h2>
          </motion.div>

          <motion.p
            variants={fadeUpItem}
            className="text-base sm:text-lg text-white/85 leading-relaxed max-w-xl"
          >
            Como las dos manos dentro de nuestro corazón institucional, cada desarrollo sostiene el
            trabajo de nuestro equipo para brindar una atención más humana y oportuna en{' '}
            <strong className="text-white">Clínica Salud Social</strong>.
          </motion.p>

          <motion.div variants={fadeUpItem} className="flex flex-wrap gap-3.5 pt-1">
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.96 }}
              onClick={onRestart}
              className="btn-shimmer inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#8FBED2] to-[#E2B345] text-[#151e3b] font-extrabold text-sm sm:text-base shadow-2xl cursor-pointer"
            >
              <RotateCcw size={18} />
              Volver a ver el Wrapped
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.96 }}
              onClick={onJumpSummary}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full luxury-card font-bold text-sm sm:text-base cursor-pointer hover:bg-white/15"
            >
              <LayoutGrid size={18} />
              Ver Top 9
            </motion.button>
          </motion.div>
        </div>

        {/* Golden-accented team photo — symmetrically matched to text height */}
        <motion.div variants={popInCard} className="lg:col-span-6 relative flex">
          <div className="p-[1.5px] rounded-[30px] bg-gradient-to-br from-[#8FBED2]/70 via-white/25 to-[#E2B345]/70 shadow-2xl w-full flex">
            <div className="relative rounded-[29px] overflow-hidden min-h-[280px] lg:min-h-0 w-full h-full bg-[#1b2547] group">
              <img
                src={ASSETS.teamPhoto}
                alt="Equipo de Clínica Salud Social"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#131d3a]/95 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                <div className="bg-white px-3.5 py-2 rounded-xl shadow-lg">
                  <img
                    src={ASSETS.clinicLogo}
                    alt="Clínica Salud Social"
                    className="h-7 w-auto block"
                  />
                </div>
                <span className="text-xs sm:text-sm font-bold text-white/95">
                  Nuestra mayor fuerza: nuestra gente
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
