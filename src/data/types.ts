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
  id: 'ignition' | 'launchbase' | 'oberon'
  step: string
  name: string
  audience: string
  hook: string
  description: string
}

export type ProductAddon = {
  icon: IconName
  name: string
  hook: string
  comingSoon?: boolean
}

export type Service = {
  icon: IconName
  title: string
  description: string
  tags: string[]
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
  skills: string[]
}

export type PageIntro = {
  label: string
  title: string
  line: string
}
