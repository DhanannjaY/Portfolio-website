export type ProjectVisual = 'finance' | 'civic' | 'inventory' | 'document' | 'weather' | 'terminal';

export interface Project {
  name: string;
  summary: string;
  stack: string[];
  repo: string;
  visual: ProjectVisual;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    name: 'Expense Manager',
    summary: 'Track expenses, set budget categories and review spending in charts.',
    stack: ['Python', 'Django', 'PostgreSQL', 'Chart.js'],
    repo: 'https://github.com/DhanannjaY/expense-management-system',
    visual: 'finance',
    featured: true,
  },
  {
    name: 'Sajha Samasya',
    summary: 'Citizens in Nepal report local infrastructure problems and track them.',
    stack: ['Python', 'Django', 'PostgreSQL'],
    repo: 'https://github.com/DhanannjaY/sajha-samasya-django',
    visual: 'civic',
  },
  {
    name: 'Inventory Management System',
    summary: 'A Django REST Framework app for warehouse stock, sales, purchase orders and profit and loss.',
    stack: ['Django', 'DRF', 'JavaScript', 'PostgreSQL'],
    repo: 'https://github.com/DhanannjaY/inventory_system',
    visual: 'inventory',
  },
  {
    name: 'TU BCA Document Assistant',
    summary: 'Checks Tribhuvan University BCA project and internship reports against the formatting rules.',
    stack: ['Python', 'Django', 'Rule engine'],
    repo: 'https://github.com/DhanannjaY/tu-doc-assistant-django',
    visual: 'document',
  },
  {
    name: 'Weather App',
    summary: 'A Tkinter desktop app that shows forecasts from the OpenWeather API.',
    stack: ['Python', 'Tkinter', 'OpenWeather'],
    repo: 'https://github.com/DhanannjaY/Weather_App-Python',
    visual: 'weather',
  },
  {
    name: 'Stock Manager',
    summary: 'A command-line tool with no dependencies that keeps SKUs, prices and quantities in Python dictionaries.',
    stack: ['Python', 'CLI', 'Data structures'],
    repo: 'https://github.com/DhanannjaY/Stock-Management-System',
    visual: 'terminal',
  },
];
