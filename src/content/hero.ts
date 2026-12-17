/**
 * All hero copy lives here, not inside the components.
 * The shape mirrors what a Contentful "Hero" content type would return,
 * so marketing can edit it later without touching JSX.
 */
export interface NavItem {
  label: string
  href: string
  children?: NavItem[]
}

export interface HeroContent {
  headline: { lead: string; highlight: string; trail: string }
  subheadline: string
  search: {
    label: string
    placeholder: string
    cta: string
    loadingCta: string
  }
  secondary: { prompt: string; cta: string; href: string }
  hub: { left: string[]; right: string[]; overflowLabel: string }
  societies: { eyebrow: string; logos: { name: string; src: string }[] }
}

export const navigation: { main: NavItem[]; calculator: NavItem; demo: NavItem; signIn: NavItem; signUp: NavItem } = {
  main: [
    { label: 'Pricing', href: '#' },
    { label: 'Partners', href: '#' },
    { label: 'How it works', href: '#' },
    {
      label: 'Use Cases',
      href: '#',
      children: [
        { label: 'For artists', href: '#' },
        { label: 'For labels', href: '#' },
        { label: 'For publishers', href: '#' },
        { label: 'For managers', href: '#' },
      ],
    },
    { label: 'Blog', href: '#' },
  ],
  calculator: { label: 'Free Royalty Calculator', href: '#' },
  demo: { label: 'Book a demo', href: '#' },
  signIn: { label: 'Sign in', href: '#' },
  signUp: { label: 'Sign up', href: '#' },
}

export const hero: HeroContent = {
  headline: { lead: 'Find royalties you’re', highlight: 'owed', trail: '.' },
  subheadline:
    'Monetunes scans 200+ collection societies to find black box royalties that belong to you. Keep 100% ownership.',
  search: {
    label: 'Artist name or Spotify artist link',
    placeholder: 'Artist name or Spotify link',
    cta: 'Find my royalties',
    loadingCta: 'Scanning…',
  },
  secondary: { prompt: 'Label, publisher or manager?', cta: 'Book a demo', href: '#' },
  hub: {
    left: ['PRS', 'GEMA', 'SACEM'],
    right: ['ASCAP', 'JASRAC'],
    overflowLabel: '200+',
  },
  societies: {
    eyebrow: 'We reconcile across 200+ societies',
    logos: [
      { name: 'AACIMH', src: '/logos/aacimh.png' },
      { name: 'ABRAMUS', src: '/logos/abramus.png' },
      { name: 'ACAM', src: '/logos/acam.png' },
      { name: 'ACDAM', src: '/logos/acdam.png' },
      { name: 'ACUM', src: '/logos/acum.png' },
      { name: 'ADDAF', src: '/logos/addaf.png' },
      { name: 'AEI-GUATEMALA', src: '/logos/aei-guatemala.png' },
      { name: 'AGADU', src: '/logos/agadu.png' },
      { name: 'AKKA-LAA', src: '/logos/akka-laa.png' },
      { name: 'AKM', src: '/logos/akm.png' },
      { name: 'ALBAUTOR', src: '/logos/albautor.png' },
      { name: 'AMAR', src: '/logos/amar.png' },
    ],
  },
}
