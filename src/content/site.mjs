// Site-wide content. Every claim here is traceable to code in the repositories
// listed under `evidence`. Rows with status "hold" are NOT rendered; they exist
// so Python / FastAPI / AI work can be switched on once it is published.

export const site = {
  url: 'https://levi1894.city',
  name: 'Levi S.',
  title: 'Full-Stack Software Engineer',
  email: 'levi@africamail.com',
  github: 'https://github.com/smoothjazz18n94',
  linkedin: 'https://www.linkedin.com/in/levi-s-070030272',
  location: 'Accra, Ghana',
  coords: '5.60° N · 0.19° W',
  timezone: 'Africa/Accra',
  availability: 'Open to remote software roles and technical collaborations',
  experience: '3+ years',
  // Set to a path such as '/assets/Levi-S-CV.pdf' once a CV file exists.
  cv: null,
  // Set to a Formspree (or similar) endpoint to enable the on-page form.
  // While null, contact runs through direct email links with prefilled subjects.
  formEndpoint: null,

  hero: {
    statement:
      'I build complete web applications: the interface, the API behind it, and the database underneath.',
    sub: 'Three-plus years across frontend architecture, backend systems and relational data. Based in Accra, working remotely.',
  },

  profile: {
    lead: 'Software is a chain of decisions that has to hold from the schema to the screen.',
    paragraphs: [
      'I have spent three-plus years building web software: business websites, travel sites and full-stack applications with authentication, relational data and transactional email. I start from the data model and the contract between client and server, then build the interface against it.',
      'The strongest example is Global Horizons, a Next.js and TypeScript platform on PostgreSQL where the schema, validation, API and admin tooling were designed together rather than bolted on in sequence.',
    ],
    facts: [
      ['Based', 'Accra, Ghana'],
      ['Working', 'Remote, worldwide'],
      ['Experience', '3+ years'],
      ['Focus', 'Full-stack applications'],
      ['Contact', 'levi@africamail.com'],
    ],
  },

  approach: [
    {
      n: '01',
      h: 'Schema before screens',
      p: 'The domain gets modelled first: relations, enums, indexes, unique references. In Global Horizons the booking status lifecycle, the human-readable booking reference and the package and destination relations were settled in Prisma before a single form existed.',
    },
    {
      n: '02',
      h: 'One contract, enforced at the boundary',
      p: 'Validation schemas are written once in Zod and used by both the forms and the route handlers. Invalid input comes back as a structured 400 with field-level errors, so the client and the server cannot disagree about what valid means.',
    },
    {
      n: '03',
      h: 'Never trust the client with state or money',
      p: 'A booking estimate is computed on the server from the package record, not accepted from the browser. Admin reads are gated by session in every handler, with middleware guarding the admin pages on top.',
    },
    {
      n: '04',
      h: 'Contain failure',
      p: 'The booking is written first; the confirmation email is best-effort. A mail provider outage is logged and isolated instead of turning a successful booking into an error for the user.',
    },
  ],

  // Engineering profile, organised by role. `evidence` = project slugs.
  capabilities: [
    {
      role: 'Interface engineering',
      lead: 'Server-rendered and client-side interfaces, with and without a framework.',
      items: [
        'React 18 and Next.js 14 (App Router, Server Components)',
        'TypeScript',
        'Tailwind CSS',
        'HTML5, CSS3 and framework-free JavaScript',
        'Responsive layout, gallery modals and lightboxes',
        'Offline-first progressive web app: IndexedDB queue, service worker, background sync',
      ],
      evidence: ['global-horizons', 'otg', 'nexus-ai', 'pos-system'],
    },
    {
      role: 'Application and API layer',
      lead: 'REST-style endpoints, authentication, validation.',
      items: [
        'Next.js route handlers on the Node.js runtime',
        'NextAuth credentials provider, JWT sessions, role carried in the token',
        'bcrypt password hashing and route middleware',
        'Zod validation shared by forms and handlers',
        'Express REST API with JWT access and refresh tokens and role-based access control',
      ],
      evidence: ['global-horizons', 'pos-system'],
    },
    {
      role: 'Data',
      lead: 'Relational modelling in PostgreSQL through Prisma.',
      items: [
        'PostgreSQL with Prisma ORM',
        'Schema design: relations, enums, indexes, unique constraints',
        'Migration and seed scripts',
        'Transactional writes: sale, stock change and audit log committed together',
      ],
      evidence: ['global-horizons', 'pos-system'],
    },
    {
      role: 'Integrations',
      lead: 'Third-party services connected without coupling the core flow to them.',
      items: [
        'Resend transactional email',
        'Cloudinary media upload',
        'WhatsApp contact links',
      ],
      evidence: ['global-horizons', 'otg'],
    },
    {
      role: 'Delivery',
      lead: 'Shipping and operating what gets built.',
      items: [
        'Git and GitHub',
        'Vercel, Render and GitHub Pages deployments',
        'Custom domains, sitemaps and SEO metadata',
      ],
      evidence: ['global-horizons', 'otg', 'nexus-ai', 'pos-system', 'le-boss-tours'],
    },
    // ---- Held until backed by published, tested projects --------------------
    {
      status: 'hold',
      role: 'Python backend and AI engineering',
      lead: 'Switch on when the Python / FastAPI / AI projects are published.',
      items: ['Python', 'FastAPI', 'SQLAlchemy', 'LLM integration', 'Structured AI workflows'],
      evidence: [],
    },
    {
      status: 'hold',
      role: 'Quality and infrastructure',
      lead: 'Switch on when a test suite or container setup exists in a published repo.',
      items: ['Automated testing', 'Docker'],
      evidence: [],
    },
  ],

  contact: {
    heading: 'Let’s talk about the work.',
    lead: 'I’m open to suitable software development roles, remote positions and technical collaborations. Write with the context and I’ll reply directly.',
    topics: [
      { label: 'Software role', subject: 'Software engineering role' },
      { label: 'Remote position', subject: 'Remote position' },
      { label: 'Technical collaboration', subject: 'Technical collaboration' },
      { label: 'Project enquiry', subject: 'Project enquiry' },
    ],
  },
};
