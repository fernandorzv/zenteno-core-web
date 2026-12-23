import type { SiteContent } from './types'

/**
 * All copy for the site lives here, so text changes never touch components.
 * Public-content rules: clients without a contract are not named, and no
 * figures are published unless they are verified.
 */
export const site: SiteContent = {
  name: 'Zenteno Core',
  founder: 'Fernando Zenteno Vargas',
  nav: [
    { label: 'Servicios', href: '#servicios' },
    { label: 'Productos', href: '#productos' },
    { label: 'Casos', href: '#casos' },
  ],
  hero: {
    eyebrow: 'Para pymes y empresas medianas en México',
    title: 'Tecnología en orden, a la escala de tu empresa.',
    lead: 'Modernizamos la TI de empresas con sistemas heredados, procesos en papel o sin presencia digital. Primero estabilizamos; después digitalizamos y automatizamos.',
    primaryCta: { label: 'Solicita un diagnóstico', href: '#contacto' },
    secondaryCta: { label: 'Conoce los servicios', href: '#servicios' },
  },
  movements: [
    'Estabilizar',
    'Estandarizar',
    'Digitalizar',
    'Integrar',
    'Optimizar',
  ],
  services: {
    title: 'Servicios',
    lead: 'Metodología probada en entornos enterprise, adaptada a empresas pequeñas. Entregas por etapas, documentadas.',
    items: [
      {
        title: 'Gobierno de TI',
        description: 'Inventario, accesos, respaldos y políticas para equipos.',
      },
      {
        title: 'Migración a Microsoft 365',
        description: 'Correo, identidad y archivos, sin detener la operación.',
      },
      {
        title: 'Sistemas heredados',
        description: 'Servidores e intranets estabilizados y migrados.',
      },
      {
        title: 'Presencia digital',
        description: 'Dominio, correo, sitio, WhatsApp y redes.',
      },
      {
        title: 'Automatización',
        description: 'Power Apps para tickets, vehículos y procesos internos.',
      },
      {
        title: 'Software a la medida',
        description: 'React, Java y Python, con CI/CD desde el inicio.',
      },
    ],
  },
  products: {
    title: 'Del primer paso a la modernización completa',
    items: [
      {
        step: 'Paso 1',
        name: 'Zenteno LaunchBase',
        description:
          'Tu empresa en línea: dominio, correo empresarial, sitio web, WhatsApp, redes y agentes que atienden a prospectos.',
      },
      {
        step: 'Paso 2',
        // TODO: replace with the final product name once it is chosen.
        name: 'Programa de modernización integral',
        description:
          'Modernización de TI por etapas, de la estabilización a la optimización, con los 5 movimientos.',
      },
    ],
  },
  cases: {
    title: 'Casos',
    items: [
      {
        client: 'Empresa de servicios industriales · Morelos',
        title: 'De TI informal a infraestructura controlada',
        summary:
          'Auditoría del área de sistemas, cierre de accesos heredados, correo en Microsoft 365, respaldos semanales y migración de la intranet a un nuevo servidor en una noche, sin detener la operación.',
      },
      {
        client: "Zenteno's Grill · Restaurante",
        title: 'El origen de LaunchBase',
        summary:
          'Menú digital con código QR publicado en la web y diseño del flujo de pedidos del cliente a la cocina.',
      },
    ],
  },
  contact: {
    title: 'Empecemos por un diagnóstico',
    coverage: 'Servicio remoto en todo México, con base en Morelos.',
    // TODO: fill in once the public email and WhatsApp number are defined.
    email: null,
    whatsapp: null,
    pendingNote: 'Los datos de contacto estarán disponibles muy pronto.',
  },
}
