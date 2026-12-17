import { motion } from 'framer-motion';

const FLOATING_ORBS = [
  { top: '18%', left: '8%', size: 6, delay: 0 },
  { top: '72%', left: '14%', size: 4, delay: 1.2 },
  { top: '26%', left: '88%', size: 5, delay: 0.6 },
  { top: '78%', left: '82%', size: 7, delay: 1.8 },
  { top: '48%', left: '52%', size: 4, delay: 0.9 },
];

// Elegant, GPU-accelerated dynamic brand background
export default function WrappedBackground({ palette, chapter }) {
  return (
    <div
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none transition-all duration-700"
      style={{ background: palette.bg }}
    >
      {/* Top-left luminous radial aura */}
      <div
        className="absolute -top-36 -left-32 w-[56vw] h-[56vw] max-w-[760px] max-h-[760px] rounded-full transition-colors duration-700 animate-float"
        style={{
          background: `radial-gradient(circle, ${palette.glow1} 0%, transparent 66%)`,
        }}
      />

      {/* Bottom-right luminous radial aura */}
      <div
        className="absolute -bottom-40 -right-28 w-[60vw] h-[60vw] max-w-[820px] max-h-[820px] rounded-full transition-colors duration-700 animate-float-reverse"
        style={{
          background: `radial-gradient(circle, ${palette.glow2} 0%, transparent 66%)`,
        }}
      />

      {/* Rotating luxury geometric orbit ring */}
      <div
        className="animate-spin-slow absolute -right-40 -top-40 w-[520px] h-[520px] rounded-full border border-dashed opacity-20"
        style={{ borderColor: palette.accent }}
      />
      <div
        className="animate-spin-slow absolute -left-44 -bottom-44 w-[460px] h-[460px] rounded-full border opacity-15"
        style={{ borderColor: palette.accent2, animationDirection: 'reverse' }}
      />

      {/* Subtle diagonal light ribbon */}
      <div
        className="absolute -top-24 left-[18%] w-[24vw] h-[150vh] rotate-[22deg] opacity-[0.06] transition-colors duration-700"
        style={{
          background: `linear-gradient(180deg, transparent, ${palette.accent}, transparent)`,
        }}
      />

      {/* Editorial watermark chapter number */}
      <motion.div
        key={chapter}
        initial={{ opacity: 0, y: 24, scale: 0.9 }}
        animate={{ opacity: 0.055, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="hidden lg:block font-display font-black absolute -bottom-10 right-8 text-[15rem] leading-none tracking-tighter select-none"
      >
        {chapter}
      </motion.div>

      {/* Subtle floating luminous dots */}
      {FLOATING_ORBS.map((orb, i) => (
        <span
          key={i}
          className="absolute rounded-full opacity-40 animate-float"
          style={{
            top: orb.top,
            left: orb.left,
            width: `${orb.size}px`,
            height: `${orb.size}px`,
            backgroundColor: i % 2 === 0 ? palette.accent : palette.accent2,
            animationDelay: `${orb.delay}s`,
          }}
        />
      ))}

      {/* Brand Manual architectural corner brackets */}
      <div
        className="hidden md:block absolute top-18 left-6 w-8 h-8 border-t-2 border-l-2 opacity-35 transition-colors duration-700"
        style={{ borderColor: palette.accent }}
      />
      <div
        className="hidden md:block absolute bottom-16 right-6 w-8 h-8 border-b-2 border-r-2 opacity-35 transition-colors duration-700"
        style={{ borderColor: palette.accent2 }}
      />

      {/* Crisp halftone accent */}
      <div
        className="brand-dots absolute inset-0 opacity-25"
        style={{
          maskImage: 'radial-gradient(circle at 82% 18%, black 8%, transparent 58%)',
          WebkitMaskImage: 'radial-gradient(circle at 82% 18%, black 8%, transparent 58%)',
        }}
      />
    </div>
  );
}
