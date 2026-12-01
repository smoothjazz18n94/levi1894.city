export default {
  slug: 'pos-system',
  status: 'published',
  order: 4,
  kind: 'Web application',
  theme: 'dossier',
  title: 'POS System',
  subtitle: 'An offline-first point-of-sale app: sales keep working without internet and sync to the server afterwards.',
  year: '2026',
  role: 'Design and development',
  stack: ['React', 'Vite', 'Tailwind CSS', 'IndexedDB', 'Node.js', 'Express', 'Prisma', 'PostgreSQL', 'Neon', 'Render', 'Vercel'],
  links: {
    live: 'https://frontend-sandy-tau-81.vercel.app/pos',
  },
  disclosure: 'Portfolio project designed and built by Levi S. It is a prototype with demo data and has no automated tests. The API runs on a free plan, so the first sign-in after a quiet spell can take up to a minute.',
  summary: 'An offline-first point-of-sale web app with roles, inventory, reports and background sync.',
  facts: [
    ['Frontend', 'React 18, Vite, Tailwind CSS, installable PWA'],
    ['Offline', 'IndexedDB sales queue, sync every 30 seconds and when the connection returns'],
    ['Backend', 'Node.js, Express, Prisma, PostgreSQL'],
    ['Access', 'JWT sign-in with refresh tokens; admin, manager and cashier roles'],
    ['Hosting', 'Vercel (app), Render (API), Neon (database)'],
  ],
  overview: [
    'A point-of-sale application for shops with unreliable internet. A cashier can keep ringing up sales when the connection drops: sales are saved in the browser, given a client-generated ID, and sent to the server once the connection is back, where duplicates are ignored.',
    'Beyond the till it covers products and categories, per-branch stock that goes down with each sale, printable receipts, sales history with voids, daily to monthly reports, and user management by role. Payments are recorded only; there is no payment-gateway integration.',
    'To try it, open the live application and sign in with the demo cashier account shown on the sign-in screen. The admin side is private. The demo data is shared by every visitor.',
  ],
  screens: [
    { src: 'pos-system/desktop-1.webp', w: 1349, h: 560, kind: 'desktop', alt: 'The POS System sales screen: a product grid with Chickpeas and Apple Juice, a sidebar with Dashboard, Products, Sales, Inventory, Reports, Users and Settings, and an empty cart with subtotal and total.', caption: 'Sales screen' },
  ],
  plates: [],
};
