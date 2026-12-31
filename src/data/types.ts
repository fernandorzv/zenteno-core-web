import type { IconName } from '../components/Icon'

export type NavItem = {
  label: string
  to: string
}

export type Contact = {
  email: string
  /** E.164 number without "+" (wa.me format). null until it is confirmed. */
  whatsapp: string | null
  coverage: string
  location: string
  /** Pending: hidden in the UI while null. */
  linkedin: string | null
  privacyNotice: string | null
}

export type Mission = {
  id: 'launchbase' | 'ignition' | 'oberon'
  step: string
  name: string
  audience: string
  tag: string
  hook: string
  summary: string
  description: string
}

export type ProductTag =
  'PROYECTO' | 'MENSUAL' | 'APP' | 'PRÓXIMAMENTE' | 'BETA'

export type ProductivityProduct = {
  id: 'skylab' | 'autopilot' | 'mission-control' | 'sentinel' | 'telstar'
  name: string
  question: string
  line: string
  tags: ProductTag[]
  cta: string
  /** Phone carousel: the goal chip ("Quiero…") and the outcome line. */
  goal: string
  result: string
  /** Shorter CTA for the phone card, when `cta` does not fit. */
  ctaShort?: string
}

export type FooterProductLink = {
  title: string
  text: string
  to: string
}

export type FooterContent = {
  products: FooterProductLink[]
  location: string
}

export type ProductGroup = {
  label: string
  names: string[]
}

export type ProductsPageLegendItem = {
  term: string
  text: string
}

export type ProductsPageAnchor = {
  num: string
  label: string
  href: string
}

export type ProductsPageContent = {
  modernization: {
    label: string
    title: string
    text: string
  }
  productivity: {
    label: string
    title: string
    text: string
  }
  legend: ProductsPageLegendItem[]
  anchors: ProductsPageAnchor[]
}

export type Service = {
  icon: IconName
  title: string
  description: string
}

export type ServicesPageContent = {
  label: string
  title: string
  text: string
  link: { label: string; to: string }
}

export type Differentiator = {
  icon: IconName
  title: string
  description: string
}

export type Step = {
  title: string
  description: string
}

export type Movement = {
  name: string
  line: string
}

export type Faq = {
  question: string
  answer: string
}

export type Founder = {
  name: string
  role: string
  bio: string
  photo: string | null
}

export type AboutStoryContent = {
  label: string
  title: string
  paragraphs: string[]
}

export type AboutValueItem = {
  icon: IconName
  title: string
  description: string
}

export type AboutValuesContent = {
  label: string
  title: string
  text: string
  items: AboutValueItem[]
}

export type AboutMethodContent = {
  label: string
  title: string
  text: string
  cta: string
  to: string
}

export type ContactPageContent = {
  hero: {
    label: string
    title: string
    text: string
  }
  /** What happens after the chat, shown beside it on desktop. */
  steps: { title: string; text: string }[]
  directLead: string
  privacyLead: string
  privacyCta: string
  whatsappCta: string
  faq: {
    label: string
    title: string
  }
}

export type PageIntro = {
  label: string
  title: string
  line: string
}

export type HeroContent = {
  label: string
  title: string
  lead: string
  primaryCta: string
  secondaryCta: string
  secondaryHref: string
  trust: string[]
}

export type TransformAreaId =
  'presence' | 'systems' | 'processes' | 'custom' | 'control'

export type TransformArea = {
  id: TransformAreaId
  label: string
  /** Where the client is today (the problem). */
  today: string
  /** What Zenteno Core does about it. */
  action: string
  /** The benefit; the most prominent line of the card. */
  result: string
  /** Products that deliver it, already joined ("Zenteno LaunchBase e Ignition"). */
  products: string
}

export type TransformContent = {
  label: string
  title: string
  highlight: string
  text: string
  areasLabel: string
  todayLabel: string
  actionLabel: string
  resultLabel: string
  productsPrefix: string
  prevLabel: string
  nextLabel: string
  restartLabel: string
  areas: TransformArea[]
}

export type PathCardKind = 'modernization' | 'productivity'

export type PathCard = {
  kind: PathCardKind
  key: string
  title: string
  line: string
  /** Phones: title phrased as the client's situation. */
  phoneTitle: string
  /** Phones: what we do about that situation. */
  phoneLine: string
  products: string[]
  cta: string
  to: string
}

export type PathsContent = {
  label: string
  title: string
  text: string
  allProductsCta: string
  allProductsTo: string
  cards: PathCard[]
}

export type StepsIntroContent = {
  label: string
  title: string
  text: string
}

export type DockingContent = {
  label: string
  title: string
  text: string
  points: string[]
  station: string
  stationUpgraded: string
  status: string
  imageLabel: string
}

export type CtaContent = {
  title: string
  text: string
  cta: string
  to: string
}

export type FaqIntroContent = {
  label: string
  title: string
  moreLead: string
  moreCta: string
  moreTo: string
}
