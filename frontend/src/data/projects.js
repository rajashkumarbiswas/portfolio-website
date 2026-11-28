// Swap this for GET /api/projects later: see src/services/api.js (getProjects).
export const projects = [
  {
    id: 'stockify-pos',
    title: 'Stockify-POS',
    description:
      'Point-of-sale and inventory system with an admin-only backend: protected authentication, stock tracking, and sales management.',
    stack: ['Next.js', 'Node.js', 'Express', 'MongoDB'],
    github: 'https://github.com/rajashkumarbiswas/Stockify-POS',
    live: null,
    featured: true,
  },
  {
    id: 'devboard',
    title: 'DevBoard Dashboard',
    description: 'Responsive analytics dashboard with reusable chart components, filters, and a light/dark theme. Sample project.',
    stack: ['React', 'Tailwind CSS', 'Framer Motion'],
    github: null,
    live: null,
    featured: false,
  },
  {
    id: 'taskflow-api',
    title: 'TaskFlow REST API',
    description: 'JWT-secured REST API for tasks and teams with validation, pagination, and role-based access. Sample project.',
    stack: ['Node.js', 'Express', 'MongoDB'],
    github: null,
    live: null,
    featured: false,
  },
  {
    id: 'shopfront',
    title: 'Shopfront Landing Kit',
    description: 'Fast, accessible landing pages built on semantic HTML and modern CSS with zero layout shift. Sample project.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    github: null,
    live: null,
    featured: false,
  },
]
