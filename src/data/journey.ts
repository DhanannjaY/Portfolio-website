export interface Milestone {
  period: string;
  title: string;
  place: string;
  detail: string;
  current?: boolean;
}

// Newest first.
export const journey: Milestone[] = [
  {
    period: '2026',
    title: 'UI/UX design',
    place: 'Internship',
    detail: 'Designed user interfaces in Figma.',
  },
  {
    period: '2025 – now',
    title: 'Web development',
    place: 'Self-taught',
    detail: 'Building full-stack web applications and REST APIs with Django, DRF and PostgreSQL.',
    current: true,
  },
  {
    period: '2023 – 2027',
    title: 'Bachelor of Computer Applications',
    place: 'Tribhuvan University',
    detail: 'Data structures, algorithms, databases and Java, alongside my own projects.',
  },
  {
    period: '2022',
    title: 'First programs',
    place: 'Personal projects',
    detail: 'Wrote my first console applications in Python and C.',
  },
];
