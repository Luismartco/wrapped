import { motion } from 'framer-motion';
import { Newspaper, CalendarDays, MapPin, Lock, Sparkles, Video } from 'lucide-react';
import { ASSETS, INTRANET_DATA } from '../../data/wrappedData';
import { staggerContainer, fadeUpItem, popInCard } from '../MotionPresets';

const INTRANET_ICONS = [Sparkles, Newspaper, CalendarDays, Lock];

export default function IntranetSlide() {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="show"
      className="w-full max-w-7xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 lg:items-stretch">
        {/* Left: Content */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-4">
          <motion.div variants={fadeUpItem} className="flex flex-col items-start">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-widest bg-[#8FBED2]/20 text-[#8FBED2] border border-[#8FBED2]/45 mb-2.5">
              <Newspaper size={14} />
              Desarrollo #06 · Comunicación Interna
            </span>

            <div className="relative inline-block py-1.5 px-3">
              <span className="absolute top-0 left-0 w-5 h-5 border-t-[3px] border-l-[3px] border-[#8FBED2]" />
              <span className="absolute bottom-0 right-0 w-5 h-5 border-b-[3px] border-r-[3px] border-[#5B9A93]" />
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight">
                Intranet <span className="text-[#8FBED2]">Corporativa</span>
              </h2>
            </div>

            <p className="text-sm sm:text-base text-white/85 mt-2 max-w-xl leading-relaxed">
              El punto de encuentro digital de Clínica Salud Social para centralizar noticias,
              eventos y herramientas internas en un solo lugar.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {INTRANET_DATA.pillars.map((pillar, idx) => {
              const Icon = INTRANET_ICONS[idx];
              return (
                <motion.div
                  key={pillar.title}
                  variants={fadeUpItem}
                  whileHover={{ y: -4 }}
                  className="luxury-card p-4 rounded-2xl space-y-1.5 transition-shadow hover:shadow-xl"
                >
                  <div className="flex items-center gap-2.5 font-bold text-sm">
                    <span className="w-8 h-8 rounded-xl bg-[#5B9A93]/30 border border-[#8FBED2]/40 text-[#8FBED2] inline-flex items-center justify-center shrink-0">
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
        </div>

        {/* Right: Editorial Clinical Team Card — symmetrically matched to text height */}
        <motion.div variants={popInCard} className="lg:col-span-5 relative flex">
          <div className="relative rounded-[28px] overflow-hidden border border-white/25 shadow-2xl min-h-[280px] lg:min-h-0 w-full h-full bg-[#143638] group">
            <img
              src={ASSETS.intranetHero}
              alt="Equipo asistencial Clínica Salud Social"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0c2629]/95 via-[#0c2629]/30 to-transparent" />
            <div className="absolute inset-2.5 rounded-[20px] border border-white/15 pointer-events-none" />

            <div className="absolute bottom-4 left-4 right-4 space-y-2.5">
              <div className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#8FBED2]">
                Conectando a toda la organización
              </div>
              <div className="font-display text-lg sm:text-xl font-black leading-tight">
                Noticias, cultura y eventos siempre a un clic
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full luxury-dark border-[#8FBED2]/45 text-xs font-bold">
                  <MapPin size={12} className="text-[#8FBED2]" /> Presenciales con mapa
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full luxury-dark border-[#5B9A93]/60 text-xs font-bold">
                  <Video size={12} className="text-[#8FBED2]" /> Remotos con enlace
                </span>
              </div>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-2 absolute top-4 right-4 px-3.5 py-1.5 rounded-2xl luxury-dark border-[#8FBED2]/45 text-xs font-bold">
            <span className="w-2 h-2 rounded-full bg-[#8FBED2]" />
            Portal + Panel Privado
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
