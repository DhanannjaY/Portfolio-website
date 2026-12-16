/*
  Projects. `tier` sets where each one sits:
  feature = the large row, pair = the two smaller tiles, list = the compact text list.
  `image` is a file name in public/assets/img (with a -720 copy beside it for small screens).
  A missing file shows a neutral "Add screenshot" frame.
*/
export interface Project {
  name: string;
  summary: string;
  stack: string[];
  repo: string;
  demo?: string;
  tier: 'feature' | 'pair' | 'list';
  image?: { file: string; alt: string };
}

export const projects: Project[] = [
  {
    name: 'Expense Manager',
    summary:
      'Helps people see where their money goes. They log expenses, set budgets by category and get a 30-day spending forecast.',
    stack: ['Django', 'Django REST Framework', 'JavaScript', 'Chart.js'],
    repo: 'https://github.com/DhanannjaY/expense-management-system',
    tier: 'feature',
    image: {
      file: 'expense-manager.webp',
      alt: 'Expense Manager analytics screen: four summary figures, insight cards and a daily spending chart with a forecast line.',
    },
  },
  {
    name: 'Sajha Samasya',
    summary: 'Lets citizens in Nepal report local problems, upvote the ones they share and follow each fix.',
    stack: ['Django', 'PostgreSQL', 'Leaflet'],
    repo: 'https://github.com/DhanannjaY/sajha-samasya-django',
    tier: 'pair',
    image: {
      file: 'sajha-samasya.webp',
      alt: 'Sajha Samasya complaint feed: search, filters by category and district, and complaint cards with status and upvotes.',
    },
  },
  {
    name: 'Inventory Management',
    summary: 'Keeps stock levels right for a small shop: every sale and purchase updates the count and the profit.',
    stack: ['Django REST Framework', 'JavaScript', 'PostgreSQL'],
    repo: 'https://github.com/DhanannjaY/inventory_system',
    tier: 'pair',
    image: {
      file: 'inventory.webp',
      alt: 'Inventory Management dashboard with stock levels, recent sales and profit.',
    },
  },
  {
    name: 'TU BCA Document Assistant',
    summary: 'Checks BCA project reports against Tribhuvan University formatting rules.',
    stack: ['Django'],
    repo: 'https://github.com/DhanannjaY/tu-doc-assistant-django',
    tier: 'list',
  },
  {
    name: 'Weather App',
    summary: 'A desktop app that shows the forecast for any city.',
    stack: ['Python', 'OpenWeather API'],
    repo: 'https://github.com/DhanannjaY/Weather_App-Python',
    tier: 'list',
  },
  {
    name: 'Stock Manager',
    summary: 'A command-line tool that tracks items, prices and quantities.',
    stack: ['Python'],
    repo: 'https://github.com/DhanannjaY/Stock-Management-System',
    tier: 'list',
  },
];
