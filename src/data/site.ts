export const site = {
  name: 'Dhananjay Sah',
  title: 'Dhananjay Sah | Portfolio',
  description:
    'Dhananjay Sah is a BCA student at Tribhuvan University in Nepal. He designs interfaces in Figma, then builds them in Django and PostgreSQL.',
  url: 'https://www.dhananjaysah.com.np',
  email: 'dhananjay07sah@gmail.com',
  resume: '/Resume.pdf',
  social: {
    github: { label: 'GitHub', href: 'https://github.com/DhanannjaY' },
    linkedin: { label: 'LinkedIn', href: 'https://www.linkedin.com/in/dhananjay4s/' },
  },
  form: {
    endpoint: 'https://api.web3forms.com/submit',
    accessKey: '64f1d5c8-b451-45de-b0e0-7c55d8dbadb9',
  },
} as const;

// The main action: one filled button in the hero and the same words on the form.
export const primaryAction = { label: 'Send a message', href: '#contact' } as const;

// Shown above the h1.
export const status = 'Open to internships and junior roles';

export const nav = [
  { label: 'Projects', href: '#work' },
  { label: 'Case study', href: '#case-study' },
  { label: 'About', href: '#about' },
] as const;

// The header's quiet link to the form.
export const contactLink = { label: 'Contact', href: '#contact' } as const;
