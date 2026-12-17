import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Headphones, CheckCircle2, Shield, Mail, FileSpreadsheet, Users } from 'lucide-react';
import { ASSETS, TICKETS_DATA } from '../../data/wrappedData';
import { staggerContainer, fadeUpItem, popInCard } from '../MotionPresets';

const TICKET_STATES = [
  { label: 'Ticket abierto', color: '#8FBED2' },
  { label: 'Asignado a IT', color: '#7BA8D9' },
  { label: 'En atención', color: '#E2B345' },
  { label: 'Resuelto y cerrado', color: '#3BB24A' },
];

const ROLE_DETAILS = [
  { role: 'Usuario', desc: 'Crea solicitudes, adjunta evidencias y sigue su caso.' },
  { role: 'IT', desc: 'Atiende, documenta avances y resuelve incidencias.' },
  { role: 'Administrador', desc: 'Asigna, supervisa métricas y exporta informes.' },
];

export default function TicketsSlide() {
  const [statusIdx, setStatusIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setStatusIdx((prev) => (prev + 1) % TICKET_STATES.length);
    }, 2400);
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
        {/* Left: Layered visual composition */}
        <motion.div
          variants={popInCard}
          className="lg:col-span-5 flex flex-col gap-3.5 order-2 lg:order-1 relative"
        >
          <div className="relative rounded-[28px] overflow-hidden border border-white/25 shadow-2xl flex-1 min-h-[240px] w-full bg-[#1a274d] group">
            <img
              src={ASSETS.ticketsImg1}
              alt="TicketsIT Mesa de Ayuda"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-2 rounded-[20px] border border-white/20 pointer-events-none" />

            <div className="absolute top-3.5 left-3.5 bg-white px-3.5 py-2 rounded-2xl flex items-center gap-2.5 shadow-xl">
              <img src={ASSETS.ticketsLogo} alt="Logo TicketsIT" className="h-8 w-auto" />
              <span className="text-[#415388] font-display font-black text-sm">TicketsIT</span>
            </div>

            <div className="absolute bottom-3.5 left-3.5 right-3.5 px-4 py-2.5 rounded-2xl luxury-dark border-[#8FBED2]/40 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs sm:text-[13px] font-bold">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{
                      backgroundColor: TICKET_STATES[statusIdx].color,
                      boxShadow: `0 0 10px ${TICKET_STATES[statusIdx].color}`,
                    }}
                  />
                  <span>{TICKET_STATES[statusIdx].label}</span>
                </div>
                <span
                  className="font-display text-xs font-black"
                  style={{ color: TICKET_STATES[statusIdx].color }}
                >
                  Paso {statusIdx + 1} / 4
                </span>
              </div>
              <div className="h-1 rounded-full bg-white/15 overflow-hidden">
                <motion.div
                  animate={{ scaleX: (statusIdx + 1) / 4 }}
                  transition={{ duration: 0.35 }}
                  className="h-full rounded-full origin-left"
                  style={{ backgroundColor: TICKET_STATES[statusIdx].color }}
                />
              </div>
            </div>
          </div>

          <div className="luxury-card grid grid-cols-[100px_1fr] gap-3.5 items-center p-3 rounded-2xl shrink-0">
            <img
              src={ASSETS.ticketsImg2}
              alt="Equipo de Soporte Técnico"
              className="w-[100px] h-[74px] object-cover rounded-xl border border-white/15"
            />
            <div className="space-y-1.5">
              <div className="text-xs sm:text-sm font-bold">
                Comunicación, métricas y control en línea
              </div>
              <div className="flex flex-wrap gap-1.5">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/10 border border-white/20 text-[11px] font-bold">
                  <Mail size={12} className="text-[#8FBED2]" /> Alertas correo
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/10 border border-white/20 text-[11px] font-bold">
                  <FileSpreadsheet size={12} className="text-[#3BB24A]" /> Excel
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/10 border border-white/20 text-[11px] font-bold">
                  <Users size={12} className="text-[#E2B345]" /> En línea
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right: Content symmetrically balanced from top to bottom */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-4 order-1 lg:order-2">
          <motion.div variants={fadeUpItem} className="flex flex-col items-start">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-widest bg-[#8FBED2]/20 text-[#8FBED2] border border-[#8FBED2]/45 mb-2.5">
              <Headphones size={14} />
              Desarrollo #01 · Mesa de Soporte
            </span>

            <div className="relative inline-block py-1.5 px-3">
              <span className="absolute top-0 left-0 w-5 h-5 border-t-[3px] border-l-[3px] border-[#8FBED2]" />
              <span className="absolute bottom-0 right-0 w-5 h-5 border-b-[3px] border-r-[3px] border-[#E2B345]" />
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight">
                Tickets<span className="text-[#8FBED2]">IT</span>
              </h2>
            </div>

            <p className="text-sm sm:text-base text-white/85 mt-2 max-w-xl leading-relaxed">
              Aplicación interna de soporte técnico de Clínica Salud Social para gestionar cada
              solicitud con prioridad, orden y visibilidad total.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {TICKETS_DATA.highlights.map((item) => (
              <motion.div
                key={item}
                variants={fadeUpItem}
                whileHover={{ x: 3 }}
                className="luxury-card flex items-start gap-2.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-[13.5px] leading-snug"
              >
                <CheckCircle2 size={16} className="text-[#8FBED2] shrink-0 mt-0.5" />
                <span>{item}</span>
              </motion.div>
            ))}
          </div>

          {/* Enriched 3-Role Breakdown Card aligned with bottom of left column */}
          <motion.div
            variants={fadeUpItem}
            className="luxury-dark rounded-2xl p-4 border-[#8FBED2]/35 space-y-2.5"
          >
            <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-widest text-[#8FBED2]">
              <Shield size={13} /> 3 Roles integrados en la mesa de ayuda
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {ROLE_DETAILS.map((r) => (
                <div
                  key={r.role}
                  className="rounded-xl p-2.5 bg-white/[0.06] border border-white/10"
                >
                  <div className="text-xs font-extrabold text-[#8FBED2]">{r.role}</div>
                  <div className="text-[11px] text-white/75 leading-snug mt-0.5">{r.desc}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
