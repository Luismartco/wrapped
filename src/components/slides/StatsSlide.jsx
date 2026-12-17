import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Layers, Users, HeartPulse, Zap, ArrowUpRight } from 'lucide-react';
import { ECOSYSTEM_SUMMARY } from '../../data/wrappedData';
import { staggerContainer, fadeUpItem } from '../MotionPresets';

function AnimatedNumber({ target, suffix = '' }) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 800;
    const stepTime = 20;
    const steps = Math.max(1, Math.floor(duration / stepTime));
    const increment = target / steps;
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setVal(target);
        clearInterval(timer);
      } else {
        setVal(Math.floor(start));
      }
    }, stepTime);
    return () => clearInterval(timer);
  }, [target]);

  return (
    <span className="font-display">
      {val}
      {suffix}
    </span>
  );
}

const STATS = [
  {
    icon: Layers,
    num: 9,
    suffix: '',
    label: 'Soluciones propias',
    desc: 'Diseñadas a la medida para responder a necesidades reales de cada área.',
    color: '#8FBED2',
    bar: 100,
  },
  {
    icon: Users,
    num: 100,
    suffix: '%',
    label: 'Enfocadas en las personas',
    desc: 'Pensadas para pacientes, equipo asistencial y áreas administrativas.',
    color: '#E2B345',
    bar: 100,
  },
  {
    icon: HeartPulse,
    num: 24,
    suffix: '/7',
    label: 'Impacto continuo',
    desc: 'Información oportuna, atención ordenada y trazabilidad todos los días.',
    color: '#5B9A93',
    bar: 92,
  },
];

export default function StatsSlide({ onJump }) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="show"
      className="w-full max-w-6xl mx-auto text-center space-y-4"
    >
      <motion.div variants={fadeUpItem} className="space-y-1.5">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-widest bg-[#5B9A93]/25 text-[#8FBED2] border border-[#8FBED2]/40">
          <Zap size={13} className="text-[#E2B345]" />
          01 · Un año en movimiento
        </span>

        <div>
          <div className="relative inline-block py-1.5 px-4">
            <span className="absolute top-0 left-0 w-4 h-4 border-t-[3px] border-l-[3px] border-[#8FBED2]" />
            <span className="absolute bottom-0 right-0 w-4 h-4 border-b-[3px] border-r-[3px] border-[#E2B345]" />
            <h2 className="font-display text-2xl sm:text-4xl lg:text-[2.75rem] font-black leading-[1.06] tracking-tight max-w-4xl mx-auto">
              Cada proceso cuenta cuando{' '}
              <span className="text-[#E2B345]">cuidamos vidas.</span>
            </h2>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-white/80 max-w-2xl mx-auto">
          A continuación conocerás nuestros 9 desarrollos presentados en{' '}
          <strong className="text-[#8FBED2]">orden cronológico</strong> de creación.
        </p>
      </motion.div>

      {/* 3 Luxury Animated Metric Cards — perfectly proportioned */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
        {STATS.map((item, i) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.label}
              variants={fadeUpItem}
              whileHover={{ y: -5, scale: 1.015 }}
              className="luxury-card rounded-2xl p-4 sm:p-5 relative overflow-hidden transition-shadow hover:shadow-2xl"
            >
              <div
                className="absolute top-0 left-5 right-5 h-[3px] rounded-b-full"
                style={{ backgroundColor: item.color }}
              />

              <div className="flex items-center justify-between mb-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center border"
                  style={{
                    backgroundColor: `${item.color}22`,
                    borderColor: `${item.color}55`,
                    color: item.color,
                  }}
                >
                  <Icon size={20} />
                </div>
                <span className="font-display text-xs font-extrabold uppercase tracking-widest text-white/45">
                  0{i + 1}
                </span>
              </div>

              <div
                className="text-3xl sm:text-4xl font-black leading-none mb-1.5"
                style={{ color: item.color }}
              >
                <AnimatedNumber target={item.num} suffix={item.suffix} />
              </div>

              <div className="font-bold text-sm sm:text-base mb-1">{item.label}</div>
              <div className="text-xs text-white/75 leading-relaxed mb-3.5">{item.desc}</div>

              <div className="h-1.5 rounded-full bg-white/15 overflow-hidden">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: item.bar / 100 }}
                  transition={{ delay: 0.25 + i * 0.12, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full rounded-full origin-left"
                  style={{ backgroundColor: item.color }}
                />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Symmetrical 3x3 quick jump grid for all 9 developments */}
      <motion.div
        variants={fadeUpItem}
        className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-0.5 max-w-4xl mx-auto"
      >
        {ECOSYSTEM_SUMMARY.map((app, idx) => (
          <motion.button
            key={app.name}
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => onJump(app.slideIndex)}
            className="inline-flex items-center justify-between gap-1.5 px-3 py-1.5 rounded-full luxury-card text-xs font-bold cursor-pointer hover:bg-white/15 transition-colors"
            style={{ borderColor: `${app.color}70` }}
          >
            <span className="inline-flex items-center gap-1.5 truncate">
              <span className="font-display font-black shrink-0" style={{ color: app.color }}>
                0{idx + 1}
              </span>
              <span className="truncate">{app.name}</span>
            </span>
            <ArrowUpRight size={13} style={{ color: app.color }} className="shrink-0" />
          </motion.button>
        ))}
      </motion.div>
    </motion.div>
  );
}
