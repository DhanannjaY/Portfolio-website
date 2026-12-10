export const site = {
  name: 'Dhananjay Sah',
  title: 'Dhananjay Sah | Portfolio',
  description:
    'Dhananjay Sah is a BCA student at Tribhuvan University in Nepal. He designs interfaces in Figma and builds web applications with Django and PostgreSQL.',
  url: 'https://www.dhananjaysah.com.np',
  email: 'dhananjay07sah@gmail.com',
  resume: '/Resume.pdf',
  location: 'Nepal',
  social: {
    github: { label: 'GitHub', href: 'https://github.com/DhanannjaY', handle: '@DhanannjaY' },
    linkedin: { label: 'LinkedIn', href: 'https://www.linkedin.com/in/dhananjay4s/', handle: '/in/dhananjay4s' },
  },
  form: {
    endpoint: 'https://api.web3forms.com/submit',
    accessKey: '64f1d5c8-b451-45de-b0e0-7c55d8dbadb9',
  },
} as const;

// The main action: the same words in the nav, the hero, the form and the close.
export const primaryAction = { label: 'Send a message', href: '#contact' } as const;

export const nav = [
  { label: 'Projects', href: '#work' },
  { label: 'Education', href: '#journey' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
] as const;
