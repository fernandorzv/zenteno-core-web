import type {
  Contact,
  Differentiator,
  Faq,
  Founder,
  Mission,
  Movement,
  NavItem,
  PageIntro,
  ProductAddon,
  Service,
  Step,
} from './types'

export const brand = {
  name: 'Zenteno Core',
  tagline: 'Tecnología en orden, a la escala de tu empresa.',
}

export const nav: NavItem[] = [
  { label: 'Inicio', to: '/' },
  { label: 'Productos', to: '/productos' },
  { label: 'Servicios', to: '/servicios' },
  { label: 'Nosotros', to: '/nosotros' },
  { label: 'Contacto', to: '/contacto' },
]

// TODO: confirm WhatsApp, LinkedIn and the privacy notice before launch.
export const contact: Contact = {
  email: 'contacto@zentenocore.com',
  whatsapp: null,
  coverage: 'Servicio remoto en todo México, con base en Morelos.',
  location: 'Morelos, México',
  linkedin: null,
  privacyNotice: null,
}

export const hero = {
  label: 'Para pymes y empresas medianas en México',
  title: 'Tecnología en orden, a la escala de tu empresa.',
  lead: 'Llevamos tu negocio a internet, ordenamos tu tecnología y automatizamos lo que hoy haces a mano.',
}

export const movements: Movement[] = [
  { name: 'Estabilizar', line: 'Lo que no puede fallar.' },
  { name: 'Estandarizar', line: 'Reglas claras.' },
  { name: 'Digitalizar', line: 'Del papel a lo digital.' },
  { name: 'Integrar', line: 'Sistemas que se hablan.' },
  { name: 'Optimizar', line: 'Medir y mejorar.' },
]

export const missions: Mission[] = [
  {
    id: 'ignition',
    step: '01',
    name: 'Zenteno Ignition',
    audience: 'Para negocios pequeños',
    hook: 'Que te encuentren hoy.',
    description:
      'Aparece en Google Maps, muestra tu menú o catálogo y recibe pedidos directo en tu WhatsApp. Tu negocio en línea en días, sin complicaciones.',
  },
  {
    id: 'launchbase',
    step: '02',
    name: 'Zenteno LaunchBase',
    audience: 'Para empresas que quieren verse profesionales',
    hook: 'Tu empresa, lista para competir.',
    description:
      'Correo con el nombre de tu empresa, un sitio que vende por ti y un asistente que contesta WhatsApp y correo 24/7 para que nunca pierdas el primer contacto con un cliente. Seguro, medible y todo a tu nombre.',
  },
  {
    id: 'oberon',
    step: '03',
    name: 'Zenteno Oberon',
    audience: 'Para empresas en operación que necesitan dar el salto',
    hook: 'Tu TI en orden, tu empresa al siguiente nivel.',
    description:
      'Dejamos atrás el desorden, los sistemas frágiles y los procesos a mano. Un plan por etapas para que tu tecnología trabaje para tu negocio, no al revés.',
  },
]

export const addons: ProductAddon[] = [
  {
    icon: 'flow',
    name: 'Zenteno Autopilot',
    hook: 'Lo que hoy haces a mano, ahora se hace solo.',
  },
  {
    icon: 'code',
    name: 'Zenteno Forge',
    hook: 'El software que tu negocio necesita y nadie vende.',
  },
  {
    icon: 'monitor',
    name: 'Zenteno Mission Control',
    hook: 'Tu tecnología al día, sin preocuparte.',
  },
  {
    icon: 'radar',
    name: 'Zenteno Sentinel',
    hook: 'Te avisamos antes de que algo falle.',
    comingSoon: true,
  },
]

export const productNames = [
  ...missions.map((mission) => mission.name),
  ...addons.map((addon) => addon.name),
]

export const steps: Step[] = [
  {
    title: 'Diagnóstico',
    description: 'Revisamos dónde está hoy tu empresa.',
  },
  {
    title: 'Plan',
    description: 'Te proponemos el producto y las etapas que necesitas.',
  },
  {
    title: 'Ejecución',
    description: 'Entregamos por etapas, con resultados en cada una.',
  },
]

export const differentiators: Differentiator[] = [
  {
    icon: 'building',
    title: 'Experiencia enterprise',
    description:
      'Prácticas de banca, seguros y retail, a la escala de tu empresa.',
  },
  {
    icon: 'key',
    title: 'Todo a tu nombre',
    description: 'Tu dominio, tus cuentas y tu información siempre son tuyos.',
  },
  {
    icon: 'steps',
    title: 'Por etapas',
    description: 'Avanzas a tu ritmo, con resultados en cada entrega.',
  },
  {
    icon: 'ai',
    title: 'IA desde el inicio',
    description: 'Asistentes que atienden a tus clientes mientras tú trabajas.',
  },
]

export const faqs: Faq[] = [
  {
    question: '¿Trabajan de forma remota?',
    answer: 'Sí. Atendemos a empresas en todo México, con base en Morelos.',
  },
  {
    question: '¿El dominio y las cuentas quedan a mi nombre?',
    answer: 'Sí. Todo lo que contratas queda a nombre de tu empresa.',
  },
  {
    question: '¿Puedo empezar con algo pequeño?',
    answer:
      'Sí. Zenteno Ignition es el primer paso y puedes crecer a Zenteno LaunchBase o Zenteno Oberon cuando lo necesites.',
  },
  {
    question: '¿Cuánto cuesta?',
    answer:
      'Depende de lo que necesites. Agenda un diagnóstico y te damos una propuesta clara.',
  },
]

export const services: Service[] = [
  {
    icon: 'server',
    title: 'Desarrollo backend y APIs',
    description: 'Sistemas robustos, escalables y seguros.',
    tags: ['Java', 'Spring Boot', 'FastAPI', 'Go', 'Microservicios'],
  },
  {
    icon: 'device',
    title: 'Web y móvil',
    description: 'Interfaces modernas, rápidas y en cualquier dispositivo.',
    tags: ['React', 'TypeScript', 'Apps móviles'],
  },
  {
    icon: 'cloud',
    title: 'Nube y DevOps',
    description: 'Infraestructura confiable y despliegues automatizados.',
    tags: ['AWS', 'GCP', 'Docker', 'CI/CD', 'VPS'],
  },
  {
    icon: 'ai',
    title: 'IA aplicada',
    description: 'Agentes que atienden, responden y venden por ti.',
    tags: ['Agentes conversacionales', 'WhatsApp', 'Chat web'],
  },
  {
    icon: 'users',
    title: 'Identidad y colaboración',
    description: 'Correo, cuentas y archivos de tu empresa, bajo control.',
    tags: ['Microsoft 365', 'Google Workspace'],
  },
  {
    icon: 'flow',
    title: 'Automatización e integración',
    description: 'Tus sistemas conectados y tus procesos en automático.',
    tags: ['Power Platform', 'n8n', 'APIs'],
  },
  {
    icon: 'refresh',
    title: 'Modernización de aplicaciones',
    description: 'Plataformas antiguas llevadas a tecnología con soporte.',
    tags: ['Migración', 'Refactorización', 'Contenedores'],
  },
  {
    icon: 'shield',
    title: 'Seguridad y gobierno de TI',
    description: 'Accesos, respaldos y equipos bajo control.',
    tags: ['Gestión de accesos', 'Respaldos', 'Hardening'],
  },
]

export const about = {
  statement:
    'Zenteno Core nace de años de experiencia en proyectos enterprise para banca, seguros y retail, llevada a la escala de las pymes mexicanas.',
}

export const founder: Founder = {
  name: 'Fernando Zenteno Vargas',
  role: 'Fundador',
  bio: 'Ingeniero de software con casi 8 años en TI empresarial para banca, seguros y retail. Desarrollo, gestión de configuración y releases, y modernización tecnológica.',
  skills: [
    'Java',
    'Spring Boot',
    'React',
    'TypeScript',
    'SCM y releases',
    'CI/CD',
    'Microsoft 365',
  ],
}

export const pageIntros: Record<
  'productos' | 'servicios' | 'nosotros' | 'contacto',
  PageIntro
> = {
  productos: {
    label: 'Zenteno Core / Productos',
    title: 'Productos',
    line: 'Del primer sitio a la modernización completa.',
  },
  servicios: {
    label: 'Zenteno Core / Servicios',
    title: 'Servicios',
    line: 'Capacidades de nivel enterprise para empresas de cualquier tamaño.',
  },
  nosotros: {
    label: 'Zenteno Core / Nosotros',
    title: 'Nosotros',
    line: 'Experiencia enterprise, a la escala de las pymes mexicanas.',
  },
  contacto: {
    label: 'Zenteno Core / Contacto',
    title: 'Contacto',
    line: 'Cuéntanos qué necesitas y te respondemos con un primer diagnóstico.',
  },
}

export const assistant = {
  name: 'Asistente Zenteno Core',
  status: 'En línea',
  greeting: 'Hola, soy el asistente de Zenteno Core. ¿Qué necesita tu empresa?',
  quickReplies: [
    'Que me encuentren en internet',
    'Correo y sitio profesional',
    'Ordenar y modernizar mi TI',
    'Software a la medida',
    'Otra cosa',
  ],
  teaser: '¿En qué te ayudamos?',
}
