// Logos (crisp transparent PNGs)
import clinicLogo from '../assets/multimedia/logo.png';
import digiturnoLogo from '../assets/multimedia/digiturno/image.png';
import ticketsLogo from '../assets/multimedia/ticksalud/logo.png';
import docugestionLogo from '../assets/multimedia/docugestion/logo_docugestion.png';

// Optimized photos (30x lighter for instant 0ms rendering)
import comprasBg from '../assets/optimized/compras.jpg';
import digiturnoBg from '../assets/optimized/digiturno-bg.jpg';
import teamPhoto from '../assets/optimized/team.jpg';
import intranetHero from '../assets/optimized/intranet.jpg';
import tableroImg from '../assets/optimized/tablero.jpg';
import ticketsImg1 from '../assets/optimized/tickets1.jpg';
import ticketsImg2 from '../assets/optimized/tickets2.jpg';

export const ASSETS = {
  clinicLogo,
  comprasBg,
  digiturnoBg,
  digiturnoLogo,
  docugestionLogo,
  teamPhoto,
  intranetHero,
  tableroImg,
  ticketsImg1,
  ticketsImg2,
  ticketsLogo,
};

// Preload all images in memory so slide transitions are instantaneous
export function preloadAllAssets() {
  Object.values(ASSETS).forEach((src) => {
    const img = new Image();
    img.src = src;
  });
}

// Palettes strictly anchored in Clínica Salud Social's Manual de Identidad Corporativa
export const SLIDES = [
  {
    id: 'intro',
    label: 'Inicio',
    chapter: '00',
    duration: 0,
    transition: 'zoomBurst',
    palette: {
      bg: 'linear-gradient(135deg, #1b2547 0%, #2e3d6b 48%, #415388 100%)',
      accent: '#8FBED2',
      accent2: '#E2B345',
      glow1: 'rgba(143, 190, 210, 0.28)',
      glow2: 'rgba(91, 154, 147, 0.24)',
    },
  },
  {
    id: 'stats',
    label: 'Nuestro Año',
    chapter: '01',
    duration: 9500,
    transition: 'diagonalWipe',
    palette: {
      bg: 'linear-gradient(135deg, #1a2444 0%, #344577 52%, #244a4d 100%)',
      accent: '#8FBED2',
      accent2: '#E2B345',
      glow1: 'rgba(91, 154, 147, 0.30)',
      glow2: 'rgba(226, 179, 69, 0.20)',
    },
  },
  {
    id: 'compras',
    label: 'Gestión de Compras',
    chapter: '02',
    duration: 14000,
    transition: 'slideFlip',
    palette: {
      bg: 'linear-gradient(135deg, #123328 0%, #1d5743 50%, #244956 100%)',
      accent: '#3BB24A',
      accent2: '#8FBED2',
      glow1: 'rgba(59, 178, 74, 0.28)',
      glow2: 'rgba(91, 154, 147, 0.26)',
    },
  },
  {
    id: 'tickets',
    label: 'TicketsIT',
    chapter: '03',
    duration: 14000,
    transition: 'curtainRise',
    palette: {
      bg: 'linear-gradient(135deg, #1a274d 0%, #2d4278 52%, #415388 100%)',
      accent: '#8FBED2',
      accent2: '#7BA8D9',
      glow1: 'rgba(123, 168, 217, 0.30)',
      glow2: 'rgba(143, 190, 210, 0.24)',
    },
  },
  {
    id: 'digiturno',
    label: 'Digiturno',
    chapter: '04',
    duration: 14500,
    transition: 'radialTwist',
    palette: {
      bg: 'linear-gradient(135deg, #2b0f45 0%, #4a196e 50%, #32245e 100%)',
      accent: '#E2B345',
      accent2: '#8FBED2',
      glow1: 'rgba(94, 26, 133, 0.38)',
      glow2: 'rgba(226, 179, 69, 0.22)',
    },
  },
  {
    id: 'tablero',
    label: 'Tablero Hospitalario',
    chapter: '05',
    duration: 14500,
    transition: 'slideFlip',
    palette: {
      bg: 'linear-gradient(135deg, #401712 0%, #7d2c1e 48%, #342347 100%)',
      accent: '#E2B345',
      accent2: '#8FBED2',
      glow1: 'rgba(196, 72, 49, 0.34)',
      glow2: 'rgba(226, 179, 69, 0.24)',
    },
  },
  {
    id: 'intranet',
    label: 'Intranet Corporativa',
    chapter: '06',
    duration: 14000,
    transition: 'diagonalWipe',
    palette: {
      bg: 'linear-gradient(135deg, #143638 0%, #2b6460 52%, #29456b 100%)',
      accent: '#8FBED2',
      accent2: '#5B9A93',
      glow1: 'rgba(91, 154, 147, 0.34)',
      glow2: 'rgba(143, 190, 210, 0.24)',
    },
  },
  {
    id: 'docugestion',
    label: 'Docugestión',
    chapter: '07',
    duration: 14500,
    transition: 'curtainRise',
    palette: {
      bg: 'linear-gradient(135deg, #162347 0%, #2b4580 50%, #3a3f6b 100%)',
      accent: '#7BA8D9',
      accent2: '#E2B345',
      glow1: 'rgba(123, 168, 217, 0.32)',
      glow2: 'rgba(226, 179, 69, 0.24)',
    },
  },
  {
    id: 'summary',
    label: 'Top 6 Innovación',
    chapter: '08',
    duration: 13000,
    transition: 'zoomBurst',
    palette: {
      bg: 'linear-gradient(135deg, #172140 0%, #2c3c6b 50%, #1d3c47 100%)',
      accent: '#E2B345',
      accent2: '#8FBED2',
      glow1: 'rgba(65, 83, 136, 0.35)',
      glow2: 'rgba(226, 179, 69, 0.22)',
    },
  },
  {
    id: 'finale',
    label: '¡Con pasión para servir!',
    chapter: '09',
    duration: 0,
    transition: 'curtainRise',
    palette: {
      bg: 'linear-gradient(135deg, #1b2547 0%, #34477d 50%, #254e57 100%)',
      accent: '#8FBED2',
      accent2: '#E2B345',
      glow1: 'rgba(143, 190, 210, 0.30)',
      glow2: 'rgba(91, 154, 147, 0.26)',
    },
  },
];

export const COMPRAS_DATA = {
  steps: [
    { name: 'Solicitud', desc: 'Registro ágil con cálculo automático de prioridad.' },
    { name: 'Aprobación', desc: 'Validación por líderes con trazabilidad clara.' },
    { name: 'Compra', desc: 'Cotizaciones comparadas y selección de proveedor.' },
    { name: 'En camino', desc: 'Confirmación de pagos, comprobantes y seguimiento.' },
    { name: 'Entregada', desc: 'Cierre con observaciones e historial completo.' },
  ],
  roles: ['Administrador', 'Compras', 'Tesorería', 'Líder', 'Usuario'],
  highlights: [
    'Registro y filtrado inteligente de solicitudes',
    'Cálculo automático de prioridad',
    'Cotizaciones y selección de proveedor',
    'Confirmación de pagos y comprobantes',
    'Observaciones e historial de seguimiento',
    'Tablero administrativo en tiempo real',
  ],
};

export const TICKETS_DATA = {
  roles: ['Usuario', 'IT', 'Administrador'],
  highlights: [
    'Crear, asignar, atender y cerrar solicitudes de soporte',
    'Prioridades, proyectos y categorías organizadas',
    'Requerimientos adicionales y archivos adjuntos',
    'Historial completo de actividad en cada caso',
    'Notificaciones automáticas por correo',
    'Estadísticas, informes en Excel y usuarios conectados',
  ],
};

export const DIGITURNO_DATA = {
  pillars: [
    {
      title: 'Kiosco de autoservicio',
      desc: 'Selección rápida de servicio y prioridad con tiquete impreso al instante.',
    },
    {
      title: 'Pantalla y llamado por voz',
      desc: 'Visualización clara en sala de espera acompañada de anuncios audibles.',
    },
    {
      title: 'Gestión ágil por módulo',
      desc: 'Cada operador llama, atiende o cancela turnos y ve estadísticas de su módulo.',
    },
    {
      title: 'Control administrativo',
      desc: 'Configuración integral de servicios, áreas, módulos, ventanillas y perfiles.',
    },
  ],
};

export const TABLERO_DATA = {
  metrics: [
    { label: 'Ocupación por pabellón', value: 86, color: '#E2B345' },
    { label: 'Diagnósticos CIE-10', value: 94, color: '#8FBED2' },
    { label: 'Estancia hospitalaria', value: 78, color: '#C44831' },
    { label: 'Edad, sexo y EPS', value: 100, color: '#5B9A93' },
  ],
  highlights: [
    'Censo de pacientes y ocupación por pabellón',
    'Diagnósticos CIE-10, estancia, edad, sexo y EPS',
    'Consulta directa de fichas clínicas',
    'Exportación inmediata a Excel y CSV',
    'Actualización automática cada hora y carga manual',
    'Roles, contraseñas y gestión de usuarios',
  ],
};

export const INTRANET_DATA = {
  pillars: [
    {
      title: 'Portal institucional',
      desc: 'Noticias destacadas y próximos eventos reunidos en un solo lugar.',
    },
    {
      title: 'Noticias con identidad',
      desc: 'Editor enriquecido y recorte de imágenes para publicaciones claras.',
    },
    {
      title: 'Eventos presenciales y remotos',
      desc: 'Ubicación en mapa para encuentros presenciales y enlaces de videollamada.',
    },
    {
      title: 'Panel privado de gestión',
      desc: 'Administración protegida para mantener informada a toda la clínica.',
    },
  ],
};

export const DOCUGESTION_DATA = {
  highlights: [
    'Gestión de usuarios, perfiles, roles y permisos',
    'Solicitudes de permisos y licencias con aprobaciones y estadísticas',
    'Evaluaciones de competencias por cargo asignadas a líderes',
    'Generación e impresión inmediata de certificados y documentos PDF',
    'Administración y solicitud de cambios de turnos por área',
    'Consulta integrada de contratos, colaboradores y notificaciones por correo',
  ],
  modules: [
    { label: 'Permisos y licencias', status: 'Aprobaciones y reportes' },
    { label: 'Evaluación por cargo', status: 'Asignada a líderes' },
    { label: 'Certificados oficiales', status: 'Generación e impresión PDF' },
    { label: 'Cambios de turno', status: 'Coordinación por área' },
  ],
};

export const ECOSYSTEM_SUMMARY = [
  {
    slideIndex: 2,
    name: 'Gestión de Compras',
    tagline: 'Trazabilidad total de solicitud a entrega',
    color: '#3BB24A',
    badge: '5 etapas · 5 roles',
  },
  {
    slideIndex: 3,
    name: 'TicketsIT',
    tagline: 'Soporte interno ágil y medible',
    color: '#8FBED2',
    badge: 'Soporte · Informes Excel',
  },
  {
    slideIndex: 4,
    name: 'Digiturno',
    tagline: 'Turnos ordenados con kiosco, pantalla y voz',
    color: '#E2B345',
    badge: 'Atención al paciente',
  },
  {
    slideIndex: 5,
    name: 'Tablero Hospitalario',
    tagline: 'Censo clínico actualizado cada hora',
    color: '#C44831',
    badge: 'Indicadores · CIE-10',
  },
  {
    slideIndex: 6,
    name: 'Intranet Corporativa',
    tagline: 'Noticias, eventos y comunicación interna',
    color: '#5B9A93',
    badge: 'Cultura y conexión',
  },
  {
    slideIndex: 7,
    name: 'Docugestión',
    tagline: 'Talento humano, permisos, turnos y certificados',
    color: '#7BA8D9',
    badge: 'Gestión administrativa',
  },
];
