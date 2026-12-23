export interface NavLink {
  label: string
  href: string
}

export interface Service {
  title: string
  description: string
}

export interface Product {
  step: string
  name: string
  description: string
}

export interface CaseStudy {
  client: string
  title: string
  summary: string
}

export interface ContactInfo {
  /** Public contact email. `null` until it is defined. */
  email: string | null
  /** WhatsApp number in international format, digits only. `null` until it is defined. */
  whatsapp: string | null
  coverage: string
}

export interface SiteContent {
  name: string
  founder: string
  nav: NavLink[]
  hero: {
    eyebrow: string
    title: string
    lead: string
    primaryCta: NavLink
    secondaryCta: NavLink
  }
  movements: string[]
  services: {
    title: string
    lead: string
    items: Service[]
  }
  products: {
    title: string
    items: Product[]
  }
  cases: {
    title: string
    items: CaseStudy[]
  }
  contact: ContactInfo & {
    title: string
    pendingNote: string
  }
}
