import type {
  AboutMethodContent,
  AboutStoryContent,
  AboutValuesContent,
  Contact,
  FooterContent,
  ContactPageContent,
  CtaContent,
  Differentiator,
  Faq,
  FaqIntroContent,
  Founder,
  HeroContent,
  TransformContent,
  DockingContent,
  Mission,
  Movement,
  NavItem,
  PageIntro,
  PathsContent,
  ProductGroup,
  ProductivityProduct,
  ProductsPageContent,
  Service,
  ServicesPageContent,
  Step,
  StepsIntroContent,
} from './types'

/** Main call to action in the header (desktop and mobile menu). */
export const headerCta = 'Solicita un diagnóstico'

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

// TODO: confirm WhatsApp before enabling it.
export const contact: Contact = {
  email: 'contacto@zentenocore.com',
  whatsapp: null,
  coverage: 'Servicio remoto en todo México, con base en Morelos.',
  location: 'Morelos, México',
  linkedin: 'https://www.linkedin.com/company/zentenocore',
  privacyNotice: '/privacidad',
}

export const footer: FooterContent = {
  products: [
    {
      title: 'Modernización',
      text: 'Ordena tu empresa por etapas',
      to: '/productos#modernizacion',
    },
    {
      title: 'Productividad',
      text: 'Mejora tu operación diaria',
      to: '/productos#productividad',
    },
  ],
  location: 'Morelos, México · Remoto en todo el país',
}

export const hero: HeroContent = {
  label: 'Para pequeñas y medianas empresas en México',
  title: 'Tecnología en orden, a la escala de tu empresa.',
  lead: 'Llevamos tu negocio a internet, ordenamos tu tecnología y automatizamos lo que hoy haces a mano.',
  primaryCta: 'Solicita un diagnóstico',
  secondaryCta: 'Ver caminos',
  secondaryHref: '#caminos',
  trust: ['Hecho para no fallar', 'Todo a tu nombre', 'Avanzas por etapas'],
}

export const transform: TransformContent = {
  label: 'Qué resolvemos',
  title: 'Así cambia tu empresa con',
  highlight: 'Zenteno Core',
  text: 'Elige un área y mira cómo cambia.',
  areasLabel: 'Áreas que modernizamos',
  todayLabel: 'Hoy',
  actionLabel: 'Zenteno Core',
  resultLabel: 'Resultado',
  productsPrefix: 'Con',
  prevLabel: 'Área anterior',
  nextLabel: 'Área siguiente',
  restartLabel: 'Volver a la primera área',
  areas: [
    {
      id: 'presence',
      label: 'Presencia',
      today: 'Tus clientes no te encuentran en internet.',
      action:
        'Creamos tu sitio, tu ubicación en las apps de mapas y tu correo con tu nombre.',
      result: 'Te llegan clientes sin salir a buscarlos.',
      products: 'Zenteno LaunchBase e Ignition',
    },
    {
      id: 'systems',
      label: 'Sistemas',
      today: 'Tu sistema se traba y nadie le da soporte.',
      action: 'Lo migramos a tecnología actual, sin detener tu operación.',
      result: 'Trabajas rápido y sin miedo a que falle.',
      products: 'Zenteno Oberon',
    },
    {
      id: 'processes',
      label: 'Procesos',
      today: 'Capturas lo mismo a mano todos los días.',
      action: 'Automatizamos esas tareas para que se hagan solas.',
      result: 'Recuperas horas para atender tu negocio.',
      products: 'Zenteno Autopilot',
    },
    {
      id: 'custom',
      label: 'A la medida',
      today: 'Lo que necesitas no existe en el mercado.',
      action: 'Construimos el software para tu forma de trabajar.',
      result: 'Una herramienta hecha a tu medida.',
      products: 'Zenteno Skylab',
    },
    {
      id: 'control',
      label: 'Control',
      today: 'Te enteras de las fallas cuando ya pasaron.',
      action: 'Vigilamos tu tecnología cada mes.',
      result: 'Duermes tranquilo: te avisamos antes.',
      products: 'Zenteno Mission Control',
    },
  ],
}

export const paths: PathsContent = {
  label: 'Qué ofrecemos',
  title: 'Dos caminos para avanzar con nosotros',
  text: 'Elige por lo que hoy te pesa más. Puedes empezar por cualquiera.',
  allProductsCta: 'Ver todos los productos',
  allProductsTo: '/productos',
  cards: [
    {
      kind: 'modernization',
      key: '01 · MODERNIZACIÓN',
      title: 'Modernizar mi empresa',
      line: 'Del primer sitio a una TI completa, ordenada y segura.',
      phoneTitle: 'Mi empresa se quedó atrás',
      phoneLine:
        'Modernízala por etapas: del primer sitio a una TI completa y segura.',
      products: ['LaunchBase', 'Ignition', 'Oberon'],
      cta: 'Ver misiones',
      to: '/productos',
    },
    {
      kind: 'productivity',
      key: '02 · PRODUCTIVIDAD',
      title: 'Mejorar mi operación diaria',
      line: 'Herramientas y servicios para que todo fluya cada día.',
      phoneTitle: 'Se me va el día en lo operativo',
      phoneLine:
        'Hazla más productiva con herramientas que hacen fluir tu día.',
      products: ['Skylab', 'Autopilot', 'Mission Control', 'Telstar'],
      cta: 'Ver productividad',
      to: '/productos',
    },
  ],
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
    id: 'launchbase',
    step: '01',
    name: 'Zenteno LaunchBase',
    audience: 'Para negocios pequeños',
    tag: 'Para negocios pequeños',
    hook: 'Que te encuentren hoy.',
    summary:
      'Tu negocio visible y recibiendo clientes en días, sin complicaciones.',
    description:
      'Tu negocio visible para quien te busca y recibiendo clientes en días. Sin complicaciones y sin tecnicismos.',
  },
  {
    id: 'ignition',
    step: '02',
    name: 'Zenteno Ignition',
    audience: 'Para empresas que quieren verse profesionales',
    tag: 'Para verse profesional',
    hook: 'Tu empresa, lista para competir.',
    summary: 'La imagen de una empresa grande, y ningún cliente sin respuesta.',
    description:
      'Tu empresa con la imagen de una grande: profesional, confiable y lista para atender a cada cliente. Seguro, medible y todo a tu nombre.',
  },
  {
    id: 'oberon',
    step: '03',
    name: 'Zenteno Oberon',
    audience: 'Para empresas en operación que necesitan dar el salto',
    tag: 'Para empresas en operación',
    hook: 'Tu TI en orden, tu empresa al siguiente nivel.',
    summary:
      'Tu tecnología deja de frenarte y empieza a impulsar tu crecimiento.',
    description:
      'Dejamos atrás el desorden y los sistemas frágiles, para que tu tecnología trabaje para tu negocio, no al revés.',
  },
]

export const productivity: ProductivityProduct[] = [
  {
    id: 'skylab',
    name: 'Zenteno Skylab',
    question: '¿Lo que necesitas no existe?',
    line: 'El software que tu negocio necesita y nadie vende.',
    tags: ['PROYECTO'],
    cta: 'Me interesa',
    goal: 'Algo a medida',
    result: 'Trabajas con una herramienta hecha a tu medida.',
  },
  {
    id: 'autopilot',
    name: 'Zenteno Autopilot',
    question: '¿Haces lo mismo todos los días?',
    line: 'Lo que hoy haces a mano, ahora se hace solo.',
    tags: ['PROYECTO'],
    cta: 'Me interesa',
    goal: 'Automatizar',
    result: 'Recuperas horas cada semana para lo importante.',
  },
  {
    id: 'mission-control',
    name: 'Zenteno Mission Control',
    question: '¿Tu tecnología te ayuda o te frena?',
    line: 'Una operación que fluye: tu TI ordenada, funcionando y bajo control, cada mes.',
    tags: ['MENSUAL'],
    cta: 'Me interesa',
    goal: 'Ordenar mi TI',
    result: 'Tu tecnología deja de ser un problema.',
  },
  {
    id: 'sentinel',
    name: 'Zenteno Sentinel',
    question: '¿Te enteras de las fallas cuando ya pasaron?',
    line: 'Te avisamos antes de que algo falle.',
    tags: ['APP', 'PRÓXIMAMENTE'],
    cta: 'Avísame cuando esté listo',
    goal: 'Prevenir fallas',
    result: 'Te enteras antes de que afecte a tus clientes.',
    ctaShort: 'Avísame',
  },
  {
    id: 'telstar',
    name: 'Zenteno Telstar',
    question: '¿Se te van las juntas y los pendientes?',
    line: 'Tu día, en voz alta.',
    tags: ['APP', 'BETA'],
    cta: 'Me interesa',
    goal: 'Organizarme',
    result: 'Ningún pendiente se te escapa.',
  },
]

export const productGroups: ProductGroup[] = [
  {
    label: 'MODERNIZACIÓN',
    names: missions.map((mission) => mission.name),
  },
  {
    label: 'PRODUCTIVIDAD',
    names: productivity.map((product) => product.name),
  },
]

export const productsPage: ProductsPageContent = {
  modernization: {
    label: '01 · MODERNIZACIÓN',
    title: 'Una ruta en tres misiones',
    text: 'Empieza donde está hoy tu empresa. Cada misión deja lista la base para la siguiente.',
  },
  productivity: {
    label: '02 · PRODUCTIVIDAD',
    title: '¿Qué te quita tiempo hoy?',
    text: 'Elige lo que más te pesa y te mostramos cómo lo resolvemos.',
  },
  legend: [
    { term: 'Proyecto', text: 'se entrega una vez, con alcance definido' },
    { term: 'Mensual', text: 'servicio continuo' },
    { term: 'App', text: 'software propio de Zenteno Core' },
  ],
  anchors: [
    { num: '01', label: 'Modernización', href: '#modernizacion' },
    { num: '02', label: 'Productividad', href: '#productividad' },
  ],
}

export const productsCta: CtaContent = {
  title: '¿No sabes por dónde empezar?',
  text: 'Cuéntanos cómo trabaja tu empresa y te decimos qué misión o producto te conviene.',
  cta: 'Solicita un diagnóstico',
  to: '/contacto',
}

export const stepsIntro: StepsIntroContent = {
  label: 'Cómo empezamos',
  title: 'Tres pasos, sin sorpresas',
  text: 'Antes de proponerte algo, entendemos cómo trabaja tu empresa.',
}

export const steps: Step[] = [
  {
    title: 'Diagnóstico',
    description:
      'Revisamos dónde está hoy tu empresa: presencia, correo, equipos, sistemas y procesos.',
  },
  {
    title: 'Plan',
    description:
      'Te proponemos el camino, las etapas y los entregables de cada una.',
  },
  {
    title: 'Ejecución',
    description: 'Entregamos por etapas, con resultados visibles en cada una.',
  },
]

export const docking: DockingContent = {
  label: 'Sin empezar de cero',
  title: 'Nos sumamos a lo que ya tienes',
  text: 'Tu empresa sigue funcionando como hoy. Nosotros llegamos, nos acoplamos y la ponemos en marcha.',
  points: ['No aprendes todo de nuevo', 'No cambias lo que ya te funciona'],
  station: 'Tu empresa',
  stationUpgraded: 'Tu empresa, mejorada',
  status: 'En marcha',
  imageLabel:
    'Un módulo de Zenteno Core se acopla a la estación que representa tu empresa, y la estación se enciende y crece.',
}

export const cta: CtaContent = {
  title: '¿No sabes por dónde empezar?',
  text: 'Agenda un diagnóstico y te decimos cuál es tu primer paso.',
  cta: 'Solicita un diagnóstico',
  to: '/contacto',
}

export const faqIntro: FaqIntroContent = {
  label: 'Preguntas frecuentes',
  title: 'Lo que suelen preguntarnos',
  moreLead: '¿Otra duda?',
  moreCta: 'Escríbenos',
  moreTo: '/contacto',
}

export const differentiators: Differentiator[] = [
  {
    icon: 'building',
    title: 'Hecho para no fallar',
    description:
      'El mismo cuidado que exigen las empresas grandes, a la escala de la tuya.',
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
    question: '¿Necesito saber de tecnología?',
    answer: 'No. Te explicamos todo sin tecnicismos y sin letras chiquitas.',
  },
  {
    question: '¿Puedo empezar con algo pequeño?',
    answer:
      'Sí. Zenteno LaunchBase es el primer paso y puedes crecer cuando lo necesites.',
  },
  {
    question: '¿Cuánto cuesta?',
    answer:
      'Depende de lo que necesites. Agenda un diagnóstico y te damos una propuesta clara.',
  },
]

export const servicesPage: ServicesPageContent = {
  label: 'Lo que hacemos',
  title: 'Tecnología que trabaja para tu negocio',
  text: 'Lo que cambia en tu empresa cuando trabajamos juntos.',
  link: { label: 'Conoce cómo lo entregamos', to: '/productos' },
}

export const servicesCta: CtaContent = {
  title: '¿No sabes qué necesitas?',
  text: 'Cuéntanos cómo trabaja tu empresa y te proponemos por dónde empezar.',
  cta: 'Habla con un experto',
  to: '/contacto',
}

/** Outcomes for the client: no components, tools or steps (they must not read as a recipe). */
export const services: Service[] = [
  {
    icon: 'flow',
    title: 'Menos trabajo repetido',
    description:
      'Lo que tu equipo hace a mano todos los días se resuelve solo, y el tiempo se va a lo importante.',
  },
  {
    icon: 'device',
    title: 'Que te encuentren y te elijan',
    description:
      'Tu negocio visible y bien presentado donde tus clientes te buscan.',
  },
  {
    icon: 'code',
    title: 'Herramientas a tu medida',
    description:
      'Lo que tu empresa necesita y no existe, hecho para ti, sin perder lo que ya te funciona.',
  },
  {
    icon: 'users',
    title: 'Tu equipo trabaja en orden',
    description:
      'Cada persona con lo que necesita para trabajar, y nada se pierde.',
  },
  {
    icon: 'chat',
    title: 'Ningún cliente sin respuesta',
    description:
      'Tus clientes reciben atención a cualquier hora, aunque tu equipo esté ocupado.',
  },
  {
    icon: 'shield',
    title: 'Tu operación, segura y sin pausas',
    description:
      'Tu información protegida y tu empresa funcionando cuando la necesitas.',
  },
]

export const aboutIntroCta = {
  cta: 'Conoce nuestros productos',
  to: '/productos',
}

export const aboutStory: AboutStoryContent = {
  label: 'Nuestra historia',
  title: 'La tecnología trabaja, tu empresa avanza.',
  paragraphs: [
    'Zenteno Core nace de trabajar en proyectos donde la tecnología no puede fallar: procesos ordenados, cambios por etapas y nada improvisado.',
    'Hoy llevamos esa misma forma de trabajar a pymes y empresas medianas en México, para que cualquier empresa tenga su tecnología en orden, sin importar su tamaño.',
  ],
}

export const aboutValues: AboutValuesContent = {
  label: 'Nuestros valores',
  title: 'Cómo pensamos',
  text: 'Lo que guía cada proyecto, del primer sitio a la modernización completa.',
  items: [
    {
      icon: 'list',
      title: 'Orden',
      description: 'Primero ponemos la casa en orden; después crecemos.',
    },
    {
      icon: 'eye',
      title: 'Claridad',
      description: 'Te explicamos todo sin tecnicismos y sin letras chiquitas.',
    },
    {
      icon: 'key',
      title: 'Todo a tu nombre',
      description:
        'Tu dominio, tus cuentas y tu información siempre son tuyos.',
    },
    {
      icon: 'steps',
      title: 'Por etapas',
      description: 'Avanzas a tu ritmo, con resultados en cada entrega.',
    },
    {
      icon: 'building',
      title: 'Hecho para no fallar',
      description:
        'Trabajamos con el cuidado que exigen las empresas grandes, a la escala de la tuya.',
    },
    {
      icon: 'chat',
      title: 'Cercanía',
      description: 'Hablas directo con quien hace el trabajo.',
    },
  ],
}

/** Founder block is hidden for now; it returns as a team section later. */
export const aboutFounderLabel = 'Quién está detrás'

export const founder: Founder = {
  name: 'Fernando Zenteno Vargas',
  role: 'Fundador',
  bio: 'Fundó Zenteno Core para llevar a las pymes una forma de trabajar ordenada, por etapas y con tecnología que no falla.',
  photo: null,
}

export const aboutMethod: AboutMethodContent = {
  label: 'Método',
  title: 'Cómo trabajamos',
  text: 'Cinco movimientos que aplicamos en cada empresa, en el orden que tu operación necesita.',
  cta: 'Solicita un diagnóstico',
  to: '/contacto',
}

export const aboutCta: CtaContent = {
  title: 'Hablemos de tu empresa',
  text: 'Cuéntanos cómo trabajas hoy y te decimos por dónde empezar.',
  cta: 'Habla con un experto',
  to: '/contacto',
}

export const contactPage: ContactPageContent = {
  hero: {
    label: 'Zenteno Core / Contacto',
    title: 'Hablemos',
    text: 'Cuéntanos qué necesitas y te respondemos en menos de 24 horas hábiles.',
  },
  steps: [
    {
      title: 'Cuéntanos qué necesitas',
      text: 'Cinco preguntas rápidas, sin formularios largos.',
    },
    { title: 'Envíanos el resumen', text: 'Desde tu correo, con un clic.' },
    {
      title: 'Te escribimos',
      text: 'Con un primer diagnóstico para tu empresa.',
    },
  ],
  directLead: '¿Prefieres escribirnos directo?',
  privacyLead: 'Usamos tus datos solo para responderte. Consulta nuestro',
  privacyCta: 'Aviso de privacidad',
  whatsappCta: 'Escríbenos por WhatsApp',
  faq: {
    label: 'Preguntas frecuentes',
    title: 'Antes de escribirnos',
  },
}

export const pageIntros: Record<
  'productos' | 'servicios' | 'nosotros' | 'contacto',
  PageIntro
> = {
  productos: {
    label: 'Zenteno Core / Productos',
    title: 'Productos',
    line: 'Dos formas de avanzar: moderniza tu empresa por etapas, o haz más productiva tu operación de cada día.',
  },
  servicios: {
    label: 'Zenteno Core / Servicios',
    title: 'Servicios',
    line: 'Resultados de empresa grande, para empresas de cualquier tamaño.',
  },
  nosotros: {
    label: 'Zenteno Core / Nosotros',
    title: 'Que la tecnología trabaje para tu empresa, no al revés.',
    line: 'Somos el cuartel general tecnológico de pymes y empresas medianas en México: ordenamos, modernizamos y hacemos más productiva su operación.',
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
  teaser: '¿En qué te ayudamos?',
}

/** First conversation of the assistant: same script as the WhatsApp Business greeting. */
export const guidedChat = {
  greeting: '¡Hola! Soy el asistente de Zenteno Core.',
  needQuestion: '¿Qué te gustaría resolver hoy?',
  needs: [
    'Que mis clientes me encuentren',
    'Poner en orden la tecnología de mi empresa',
    'Dejar de hacer tareas a mano',
    'Otra cosa',
  ],
  businessQuestion:
    '¿A qué se dedica tu negocio y cuántas personas trabajan ahí?',
  businessPlaceholder: 'Ej. Barbería con 3 personas',
  channelQuestion: '¡Perfecto! ¿Cómo prefieres que te contactemos?',
  channels: ['WhatsApp', 'Correo'] as const,
  contactQuestion: {
    WhatsApp: '¿Cómo te llamas y a qué número te escribimos?',
    Correo: '¿Cómo te llamas y a qué correo te escribimos?',
  },
  /** How each channel reads mid-sentence ("te escribimos por correo"). */
  channelInText: { WhatsApp: 'WhatsApp', Correo: 'correo' },
  namePlaceholder: 'Tu nombre',
  phonePlaceholder: 'Tu WhatsApp (10 dígitos)',
  emailPlaceholder: 'Tu correo',
  invalidName: 'Escribe tu nombre para saber cómo dirigirnos a ti.',
  invalidPhone: 'Revisa tu número: necesitamos al menos 10 dígitos.',
  invalidEmail: 'Revisa tu correo, parece que le falta algo.',
  extraQuestion: '¿Algo más que debamos saber?',
  extraPlaceholder: 'Cuéntanos lo que quieras (opcional)',
  extraSkip: 'No, es todo',
  doneMessage:
    'Listo, {name}. Envíanos este resumen y te escribimos por {channel} con un primer diagnóstico.',
  progress: 'Paso {n} de {total}',
  progressDone: 'Listo para enviar',
  sendWhatsapp: 'Enviar por WhatsApp',
  sendMail: 'Enviar por correo',
  sendFrom: 'Envíalo desde tu correo:',
  sendGmail: 'Gmail',
  sendOutlook: 'Outlook.com',
  sendApp: 'App de correo',
  copy: 'Copiar resumen',
  copied: 'Copiado ✓',
  restart: 'Empezar de nuevo',
}

/** Preguntas de la página de contacto: las dudas de quien ya va a escribir. */
export const contactFaqs: Faq[] = [
  {
    question: '¿Cuánto cuesta?',
    answer:
      'Depende de lo que necesites. En el diagnóstico entendemos tu empresa y te damos una propuesta clara, sin letras chiquitas.',
  },
  {
    question: '¿Qué pasa después de que les escribo?',
    answer:
      'Te respondemos en menos de 24 horas hábiles para agendar el diagnóstico y, con lo que nos cuentes, te enviamos una propuesta clara.',
  },
  {
    question: '¿Cuánto tarda en estar listo?',
    answer:
      'Depende del producto. Trabajamos por etapas, así que desde la primera entrega ves resultados.',
  },
  {
    question: '¿Mis cuentas y mi información son mías?',
    answer:
      'Sí. Tu dominio, tus cuentas y tu información siempre quedan a tu nombre.',
  },
]

export const privacyNotice = {
  title: 'Aviso de privacidad',
  updated: 'Última actualización: 30 de diciembre de 2026',
  sections: [
    {
      title: 'Responsable',
      paragraphs: [
        'Fernando René Zenteno Vargas, quien opera bajo el nombre comercial Zenteno Core, con domicilio en Jiutepec, Morelos, México, es responsable del tratamiento de tus datos personales conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares.',
        'Contacto para cualquier tema de privacidad: contacto@zentenocore.com.',
      ],
    },
    {
      title: 'Datos que recabamos',
      paragraphs: [
        'Solo los que tú nos compartes al escribirnos por el asistente, por correo o por WhatsApp: nombre, empresa, correo electrónico, teléfono y la descripción de lo que necesitas. No recabamos datos personales sensibles.',
      ],
    },
    {
      title: 'Para qué los usamos',
      paragraphs: [
        'Para responder tu solicitud, agendar y realizar el diagnóstico, enviarte una propuesta y dar seguimiento a los servicios que contrates.',
        'No usamos tus datos para fines distintos a estos ni los vendemos.',
      ],
    },
    {
      title: 'Con quién los compartimos',
      paragraphs: [
        'No compartimos tus datos con terceros, salvo con los proveedores que nos dan servicio de correo y alojamiento para poder operar, o cuando una autoridad competente lo requiera.',
      ],
    },
    {
      title: 'Tus derechos (ARCO)',
      paragraphs: [
        'Puedes acceder a tus datos, rectificarlos, cancelarlos u oponerte a su uso, así como revocar tu consentimiento, escribiendo a contacto@zentenocore.com con tu nombre y tu solicitud. Te respondemos en un máximo de 20 días hábiles.',
      ],
    },
    {
      title: 'Cookies y medición',
      paragraphs: [
        'Este sitio no usa cookies de publicidad. Si en el futuro agregamos herramientas de medición, lo indicaremos aquí.',
      ],
    },
    {
      title: 'Cambios a este aviso',
      paragraphs: [
        'Cualquier cambio se publicará en esta misma página, con su fecha de actualización.',
      ],
    },
  ],
}
