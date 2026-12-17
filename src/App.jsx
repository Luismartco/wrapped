import { useState, useEffect, useCallback, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Volume2,
  VolumeX,
  Menu,
  X,
} from 'lucide-react';
import { ASSETS, SLIDES, preloadAllAssets } from './data/wrappedData';
import { soundEngine } from './utils/soundEngine';
import WrappedBackground from './components/WrappedBackground';
import IntroSlide from './components/slides/IntroSlide';
import StatsSlide from './components/slides/StatsSlide';
import ComprasSlide from './components/slides/ComprasSlide';
import TicketsSlide from './components/slides/TicketsSlide';
import DigiturnoSlide from './components/slides/DigiturnoSlide';
import TableroSlide from './components/slides/TableroSlide';
import IntranetSlide from './components/slides/IntranetSlide';
import DocugestionSlide from './components/slides/DocugestionSlide';
import SisInventorySlide from './components/slides/SisInventorySlide';
import AudiFactSlide from './components/slides/AudiFactSlide';
import PrintingSlide from './components/slides/PrintingSlide';
import SummarySlide from './components/slides/SummarySlide';
import FinaleSlide from './components/slides/FinaleSlide';

// Pure GPU-accelerated directional Wrapped transitions (transform + opacity only for 60 FPS)
const TRANSITIONS = {
  zoomBurst: {
    enter: (dir) => ({ opacity: 0, scale: dir >= 0 ? 1.09 : 0.91 }),
    center: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.52, ease: [0.22, 1, 0.36, 1] },
    },
    exit: (dir) => ({
      opacity: 0,
      scale: dir >= 0 ? 0.91 : 1.09,
      transition: { duration: 0.34, ease: [0.4, 0, 0.2, 1] },
    }),
  },
  diagonalWipe: {
    enter: (dir) => ({
      opacity: 0,
      x: dir >= 0 ? 95 : -95,
      y: dir >= 0 ? 36 : -36,
      rotate: dir >= 0 ? 1.6 : -1.6,
      scale: 0.95,
    }),
    center: {
      opacity: 1,
      x: 0,
      y: 0,
      rotate: 0,
      scale: 1,
      transition: { duration: 0.54, ease: [0.22, 1, 0.36, 1] },
    },
    exit: (dir) => ({
      opacity: 0,
      x: dir >= 0 ? -90 : 90,
      y: dir >= 0 ? -30 : 30,
      rotate: dir >= 0 ? -1.4 : 1.4,
      scale: 0.95,
      transition: { duration: 0.34, ease: [0.4, 0, 0.2, 1] },
    }),
  },
  slideFlip: {
    enter: (dir) => ({
      opacity: 0,
      x: dir >= 0 ? 110 : -110,
      rotateY: dir >= 0 ? -14 : 14,
      scale: 0.94,
    }),
    center: {
      opacity: 1,
      x: 0,
      rotateY: 0,
      scale: 1,
      transition: { duration: 0.56, ease: [0.22, 1, 0.36, 1] },
    },
    exit: (dir) => ({
      opacity: 0,
      x: dir >= 0 ? -100 : 100,
      rotateY: dir >= 0 ? 12 : -12,
      scale: 0.94,
      transition: { duration: 0.34, ease: [0.4, 0, 0.2, 1] },
    }),
  },
  curtainRise: {
    enter: (dir) => ({
      opacity: 0,
      y: dir >= 0 ? 75 : -75,
      scale: 0.96,
    }),
    center: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.52, ease: [0.22, 1, 0.36, 1] },
    },
    exit: (dir) => ({
      opacity: 0,
      y: dir >= 0 ? -65 : 65,
      scale: 0.96,
      transition: { duration: 0.32, ease: [0.4, 0, 0.2, 1] },
    }),
  },
  radialTwist: {
    enter: (dir) => ({
      opacity: 0,
      scale: 0.88,
      rotate: dir >= 0 ? -3.5 : 3.5,
    }),
    center: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: { duration: 0.54, ease: [0.22, 1, 0.36, 1] },
    },
    exit: (dir) => ({
      opacity: 0,
      scale: 1.07,
      rotate: dir >= 0 ? 3 : -3,
      transition: { duration: 0.34, ease: [0.4, 0, 0.2, 1] },
    }),
  },
};

export default function App() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [soundOn, setSoundOn] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const touchStartX = useRef(null);
  const currentSlide = SLIDES[index];
  const transitionPreset = TRANSITIONS[currentSlide.transition] || TRANSITIONS.zoomBurst;

  useEffect(() => {
    preloadAllAssets();
  }, []);

  const goTo = useCallback(
    (targetIdx) => {
      if (targetIdx < 0 || targetIdx >= SLIDES.length || targetIdx === index) return;
      setDirection(targetIdx > index ? 1 : -1);
      setIndex(targetIdx);
      setProgress(0);
      setDrawerOpen(false);
      soundEngine.playTransition(targetIdx);
    },
    [index],
  );

  const goNext = useCallback(() => {
    if (index < SLIDES.length - 1) goTo(index + 1);
  }, [index, goTo]);

  const goPrev = useCallback(() => {
    if (index > 0) goTo(index - 1);
  }, [index, goTo]);

  useEffect(() => {
    const duration = currentSlide.duration;
    if (!isPlaying || !duration) return;

    const tickMs = 60;
    const step = (tickMs / duration) * 100;
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev + step >= 100) {
          clearInterval(timer);
          if (index < SLIDES.length - 1) {
            setDirection(1);
            setIndex((i) => Math.min(i + 1, SLIDES.length - 1));
            soundEngine.playTransition(index + 1);
          }
          return 0;
        }
        return prev + step;
      });
    }, tickMs);

    return () => clearInterval(timer);
  }, [index, isPlaying, currentSlide.duration]);

  useEffect(() => {
    setProgress(0);
  }, [index]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'PageDown') goNext();
      else if (e.key === 'ArrowLeft' || e.key === 'PageUp') goPrev();
      else if (e.key === ' ') {
        e.preventDefault();
        if (index === 0) goNext();
        else setIsPlaying((p) => !p);
      } else if (e.key === 'Escape') {
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [goNext, goPrev, index]);

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    soundEngine.setEnabled(next);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const delta = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(delta) > 55) {
      if (delta > 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
  };

  const renderSlide = () => {
    switch (currentSlide.id) {
      case 'intro':
        return (
          <IntroSlide
            onStart={() => {
              setIsPlaying(true);
              goNext();
            }}
          />
        );
      case 'stats':
        return <StatsSlide onJump={goTo} />;
      case 'compras':
        return <ComprasSlide />;
      case 'tickets':
        return <TicketsSlide />;
      case 'digiturno':
        return <DigiturnoSlide />;
      case 'tablero':
        return <TableroSlide />;
      case 'intranet':
        return <IntranetSlide />;
      case 'docugestion':
        return <DocugestionSlide />;
      case 'sisinventory':
        return <SisInventorySlide />;
      case 'audifact':
        return <AudiFactSlide />;
      case 'printing':
        return <PrintingSlide />;
      case 'summary':
        return <SummarySlide onJump={goTo} />;
      case 'finale':
        return <FinaleSlide onRestart={() => goTo(0)} onJumpSummary={() => goTo(11)} />;
      default:
        return null;
    }
  };

  return (
    <div
      className="relative w-screen h-[100dvh] overflow-hidden flex flex-col"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <WrappedBackground palette={currentSlide.palette} chapter={currentSlide.chapter} />

      {/* Signature Wrapped Accent Light Sweep on every chapter transition */}
      <motion.div
        key={`sweep-${currentSlide.id}`}
        initial={{ x: direction >= 0 ? '-100%' : '100%', opacity: 0.45 }}
        animate={{ x: direction >= 0 ? '120%' : '-120%', opacity: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-y-0 w-1/3 pointer-events-none z-30"
        style={{
          background: `linear-gradient(90deg, transparent, ${currentSlide.palette.accent}45, transparent)`,
        }}
      />

      {/* Top Story Header */}
      <header className="relative z-40 shrink-0 px-4 sm:px-6 pt-3 pb-1.5">
        <div className="max-w-7xl mx-auto space-y-2.5">
          {/* Segmented Progress Bars */}
          <div
            className="grid gap-1.5"
            style={{ gridTemplateColumns: `repeat(${SLIDES.length}, 1fr)` }}
          >
            {SLIDES.map((s, idx) => {
              let fill = 0;
              if (idx < index) fill = 100;
              else if (idx === index) fill = s.duration ? progress : 100;
              return (
                <button
                  key={s.id}
                  type="button"
                  aria-label={`Ir a ${s.label}`}
                  onClick={() => goTo(idx)}
                  className="h-1.5 rounded-full bg-white/20 overflow-hidden cursor-pointer hover:bg-white/35 transition-colors"
                >
                  <div
                    className="h-full rounded-full bg-white"
                    style={{
                      width: `${fill}%`,
                      transition:
                        idx === index && s.duration ? 'width 65ms linear' : 'width 0.25s ease',
                    }}
                  />
                </button>
              );
            })}
          </div>

          {/* Brand Pill + Controls */}
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => goTo(0)}
              title="Volver al inicio"
              className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full luxury-card text-xs font-bold cursor-pointer hover:bg-white/15 transition-colors"
            >
              <img
                src={ASSETS.clinicLogo}
                alt="Clínica Salud Social"
                className="h-5 w-auto bg-white px-2 py-0.5 rounded-full"
              />
              <span className="hidden sm:inline text-white/90">
                <span className="font-display text-[#8FBED2] mr-1">{currentSlide.chapter}</span>·{' '}
                {currentSlide.label}
              </span>
            </button>

            <div className="flex items-center gap-2">
              {currentSlide.duration > 0 && (
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  title={isPlaying ? 'Pausar' : 'Reanudar'}
                  aria-label={isPlaying ? 'Pausar' : 'Reanudar'}
                  className="w-8 h-8 rounded-full luxury-card flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer"
                >
                  {isPlaying ? <Pause size={14} /> : <Play size={14} />}
                </button>
              )}

              <button
                type="button"
                onClick={toggleSound}
                title={soundOn ? 'Silenciar efectos' : 'Activar efectos de sonido'}
                aria-label={soundOn ? 'Silenciar' : 'Activar sonido'}
                className="w-8 h-8 rounded-full luxury-card flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer"
              >
                {soundOn ? <Volume2 size={14} /> : <VolumeX size={14} />}
              </button>

              <button
                type="button"
                onClick={() => setDrawerOpen((o) => !o)}
                title="Capítulos"
                aria-label="Abrir capítulos"
                className="w-8 h-8 rounded-full luxury-card flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer"
              >
                {drawerOpen ? <X size={15} /> : <Menu size={15} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Quick Chapter Jump Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed top-18 right-5 z-50 w-64 p-3 rounded-2xl luxury-dark shadow-2xl space-y-1"
          >
            <div className="text-[10px] font-extrabold uppercase tracking-widest text-white/50 px-2.5 py-1">
              Capítulos del Wrapped
            </div>
            {SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => goTo(idx)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold text-left cursor-pointer transition-colors ${
                  idx === index ? 'bg-white/20 text-white' : 'text-white/80 hover:bg-white/10'
                }`}
              >
                <span>
                  <span className="font-display opacity-60 mr-2">{s.chapter}</span>
                  {s.label}
                </span>
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: s.palette.accent }}
                />
              </button>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Main Slide Stage */}
      <main
        className="relative z-10 flex-1 min-h-0 flex overflow-hidden px-4 sm:px-8"
        style={{ perspective: '1200px' }}
      >
        <AnimatePresence mode="wait" custom={direction}>
          <motion.section
            key={currentSlide.id}
            custom={direction}
            variants={transitionPreset}
            initial="enter"
            animate="center"
            exit="exit"
            className="w-full h-full slide-scroll flex flex-col"
            style={{ willChange: 'transform, opacity' }}
          >
            <div className="my-auto w-full py-2">{renderSlide()}</div>
          </motion.section>
        </AnimatePresence>
      </main>

      {/* Bottom Floating Navigation Dock */}
      <footer className="relative z-40 shrink-0 pb-3.5 pt-1 flex justify-center px-4">
        <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full luxury-dark shadow-2xl">
          <button
            type="button"
            onClick={goPrev}
            disabled={index === 0}
            className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full text-xs font-bold bg-white/10 hover:bg-white/20 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <ChevronLeft size={16} />
            <span className="hidden sm:inline">Anterior</span>
          </button>

          <div className="hidden sm:flex items-center gap-1.5 px-2">
            {SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                aria-label={s.label}
                onClick={() => goTo(idx)}
                className="h-2 rounded-full transition-all duration-300 cursor-pointer"
                style={{
                  width: idx === index ? '24px' : '7px',
                  backgroundColor:
                    idx === index ? currentSlide.palette.accent : 'rgba(255,255,255,0.3)',
                }}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={goNext}
            disabled={index === SLIDES.length - 1}
            className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full text-xs font-extrabold disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
            style={{
              backgroundColor:
                index === SLIDES.length - 1
                  ? 'rgba(255,255,255,0.1)'
                  : currentSlide.palette.accent,
              color: index === SLIDES.length - 1 ? '#ffffff' : '#151e3b',
            }}
          >
            <span className="hidden sm:inline">Siguiente</span>
            <ChevronRight size={16} />
          </button>
        </div>
      </footer>
    </div>
  );
}
