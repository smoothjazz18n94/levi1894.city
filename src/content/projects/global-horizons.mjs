export default {
  slug: 'global-horizons',
  status: 'published', // published | draft | hold  (only "published" is built)
  order: 1,
  flagship: true,
  kind: 'Concept project',
  theme: 'dossier',
  title: 'Global Horizons',
  subtitle: 'Travel and tours platform with a structured booking workflow and an authenticated admin dashboard.',
  year: '2026',
  role: 'Design and full-stack engineering',
  stack: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'Prisma', 'PostgreSQL', 'NextAuth', 'Zod', 'Resend', 'Cloudinary', 'Vercel'],
  // The live deployment is intentionally NOT linked: it currently loads without destinations or
  // packages. Restore `live: 'https://global-horizons-ten.vercel.app'` only after the deployment is
  // seeded and its fictional business details and sample data are labelled as demo content.
  links: {
    github: 'https://github.com/smoothjazz18n94/GlobalHorizons',
  },
  disclosure: 'Concept project designed and built by Levi S. It is not commissioned client work. The agency, destinations, packages and prices in the application are fictional demo content, not a real business.',
  summary: 'Public site, booking workflow and admin dashboard on Next.js, Prisma and PostgreSQL.',
  facts: [
    ['Data models', '9'],
    ['Enums', '6'],
    ['Route handlers', '14'],
    ['Pages', '25 (9 admin)'],
    ['Components', '15'],
    ['Indexes', '10'],
  ],

  overview: [
    'Global Horizons is a full-stack platform for a travel agency. The public side presents destinations, tour packages, a gallery, a blog and visa, flight and hotel service pages. The booking side turns a visitor’s interest into a structured request with a reference number and a confirmation email. The admin side lets staff manage every piece of that content and work the incoming requests.',
    'It is the project where schema, validation, API, authentication and interface were designed as one system.',
  ],

  purpose: [
    'The brief I set: a travel agency needs a site that converts interest into a structured booking request, and an internal tool that lets non-developers publish destinations and packages, write blog posts, manage gallery images and work through bookings, inquiries and newsletter subscribers, without a code change for each edit.',
  ],

  contribution: [
    'Domain and relational data model in Prisma, targeting PostgreSQL',
    'REST-style route handlers for public submissions and admin management',
    'Credentials authentication with role-aware JWT sessions and route middleware',
    'Shared Zod validation used by both forms and API handlers',
    'Transactional email and media upload integrations',
    'Public marketing site and the admin dashboard interface',
    'Seed script, environment template and deployment to Vercel',
  ],

  architecture: {
    intro:
      'The application is a single Next.js 14 codebase using the App Router. Public pages render on the server, forms and interactive pieces are client components, and every mutation goes through a route handler under /api. Shared concerns live in a small lib layer: a Prisma client singleton, the NextAuth configuration, Zod schemas, and thin wrappers for Cloudinary and Resend.',
    decisions: [
      {
        h: 'One validation source for both sides',
        p: 'Zod schemas in a single module feed react-hook-form on the client and safeParse in the route handlers. A rule changes in one place. Failures return a 400 carrying flattened, field-level errors.',
      },
      {
        h: 'JWT sessions with the role in the token',
        p: 'Admin authentication uses the credentials provider and JWT sessions, so there is no session table to maintain. The admin role is copied into the token and exposed on the session for authorisation checks.',
      },
      {
        h: 'Authorisation at two layers',
        p: 'Middleware protects every /admin page except the login route, redirecting anonymous visitors. API handlers additionally call getServerSession and return 401 themselves, so the API stays protected independently of page routing.',
      },
      {
        h: 'The server owns the numbers',
        p: 'The booking estimate is computed in the handler from the stored package price and traveller count. Whatever the browser sends is validated, not trusted, for pricing.',
      },
      {
        h: 'A readable reference next to the primary key',
        p: 'Bookings keep a cuid primary key and a separate unique, human-readable reference in the GH-284719 format, which is what a customer quotes and what staff search for.',
      },
      {
        h: 'Draft and published states',
        p: 'Destinations, packages and posts carry a published flag. Public reads return published records; admin sessions also see drafts, from the same endpoints.',
      },
    ],
  },

  frontend: {
    intro:
      'The interface is organised by role, not by page: layout, ui, cards, forms and admin component groups sit beside the App Router pages.',
    points: [
      '25 pages: home, destinations with slug routes, packages, visa services, flight and hotel booking, gallery, blog with slug routes, contact, booking with a confirmation page, legal pages and a custom not-found page.',
      'Nine admin pages: eight behind the sidebar layout (overview, destinations, packages, blog, gallery, bookings, inquiries and subscribers) plus the sign-in page.',
      'Forms use React Hook Form with Zod resolvers, so field errors on the client match what the API would return.',
      'A Reveal component built on IntersectionObserver handles scroll-in animation without an animation library in the render path.',
      'Tailwind CSS for styling, with Server Components for data-driven public pages and client components only where interaction requires them.',
    ],
  },

  backend: {
    intro:
      'Fourteen route handlers cover public submissions and admin management. Public endpoints accept and validate input; everything that lists or mutates private data checks the session first.',
    routes: [
      ['/api/auth/[...nextauth]', 'GET · POST', 'NextAuth handler'],
      ['/api/destinations', 'GET · POST', 'Public reads; admins also see drafts; POST is admin only'],
      ['/api/destinations/[id]', 'GET · PUT · DELETE', 'Admin management'],
      ['/api/packages', 'GET · POST', 'Public reads; POST is admin only'],
      ['/api/packages/[id]', 'GET · PUT · DELETE', 'Admin management'],
      ['/api/bookings', 'GET · POST', 'POST is public and creates a booking, then sends confirmation; GET is admin only'],
      ['/api/bookings/[id]', 'PATCH · DELETE', 'Admin: update status, delete'],
      ['/api/blog', 'GET · POST', 'Public reads; POST is admin only'],
      ['/api/blog/[id]', 'PUT · DELETE', 'Admin management'],
      ['/api/gallery', 'GET · POST', 'POST uploads a base64 image to Cloudinary'],
      ['/api/gallery/[id]', 'DELETE', 'Admin management'],
      ['/api/contact', 'GET · POST', 'POST is public: contact and visa-consultation form'],
      ['/api/contact/[id]', 'PATCH', 'Admin: update inquiry status'],
      ['/api/newsletter', 'GET · POST', 'POST is public; GET is admin only'],
    ],
  },

  data: {
    intro:
      'Fig. 01 above shows the data model. The Prisma schema targets PostgreSQL and models the whole business: content (Destination, TourPackage, BlogPost, GalleryImage, Testimonial), transactions (Booking, Inquiry, NewsletterSubscriber) and staff (AdminUser). Six enums constrain categories and lifecycle states, and ten indexes cover the common filters.',
    points: [
      'Booking relates optionally to a Destination and to a TourPackage, so a request can be for a package, a destination or a custom trip.',
      'BookingStatus and InquiryStatus enums give both workflows an explicit lifecycle that the admin screens update.',
      'Unique slugs on destinations, packages and posts drive clean public URLs.',
      'A seed script uses upserts, so it can be re-run without duplicating records, and creates the first admin user.',
    ],
  },

  code: [
    {
      title: 'The server computes the estimate',
      file: 'src/app/api/bookings/route.ts',
      lang: 'ts',
      code: `if (data.packageId) {
  const pkg = await prisma.tourPackage.findUnique({ where: { id: data.packageId } });
  if (pkg) {
    estimatedTotal = pkg.price * data.travelers;
    packageName = pkg.title;
  }
}`,
    },
    {
      title: 'Admin pages guarded by middleware',
      file: 'src/middleware.ts',
      lang: 'ts',
      code: `export default withAuth(
  function middleware() { return NextResponse.next(); },
  {
    pages: { signIn: "/admin/login" },
    callbacks: { authorized: ({ token }) => !!token },
  }
);

export const config = { matcher: ["/admin/((?!login).*)"] };`,
    },
    {
      title: 'Persist first, notify second',
      file: 'src/app/api/contact/route.ts',
      lang: 'ts',
      code: `const inquiry = await prisma.inquiry.create({ data: parsed.data });

try {
  await sendInquiryNotificationEmail(parsed.data);
} catch (err) {
  console.error("Inquiry notification email failed:", err);
}

return NextResponse.json({ id: inquiry.id }, { status: 201 });`,
    },
  ],

  challenges: [
    {
      h: 'Keeping pricing authoritative',
      problem: 'A booking carries an estimated total. If that number comes from the form, it can be edited in the browser.',
      approach: 'The handler looks up the package and multiplies its stored price by the validated traveller count. The client sends identifiers and quantities, never the total.',
    },
    {
      h: 'Serving public and admin reads from one endpoint',
      problem: 'Staff need to see draft destinations and packages; the public must not.',
      approach: 'The same GET handlers branch on the session: anonymous requests receive published records only, authenticated admin requests receive drafts as well.',
    },
    {
      h: 'Not coupling bookings to a mail provider',
      problem: 'A missing or invalid email API key should not make a booking fail.',
      approach: 'The booking is persisted before the email call. The send sits in its own try block, logs on failure and the request still returns success.',
    },
    {
      h: 'Protecting the admin in depth',
      problem: 'Page-level protection alone leaves the API relying on routing.',
      approach: 'Middleware guards the pages and each handler verifies the session itself, so removing either layer does not expose data.',
    },
  ],

  // No screenshots yet: the application needs a provisioned database to render.
  // Add entries here (src under assets/img/work/global-horizons/) and they appear automatically.
  screens: [],
  plates: ['schema'],
};
