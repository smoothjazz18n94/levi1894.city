export default {
  slug: 'otg',
  status: 'published',
  order: 5,
  kind: 'Live organisation',
  theme: 'logbook',
  title: 'Off The Grid',
  subtitle: 'Website for OTG, an adventure group in Accra: upcoming trips, photo galleries from past trips and a contact form.',
  year: '2026',
  role: 'Design and front-end engineering',
  stack: ['HTML5', 'CSS3', 'JavaScript (no framework)', 'GitHub Pages', 'Custom domain'],
  links: {
    github: 'https://github.com/smoothjazz18n94/OTF',
    live: 'https://offthegridescape.site',
  },
  disclosure: 'A live website for a real organisation, built by Levi S.',
  summary: 'Trip listings, galleries and enquiries for an Accra adventure group.',
  facts: [
    ['Sections', 'Upcoming, Past trips, Managers, Contact'],
    ['Galleries', '3 past-trip galleries'],
    ['Contact', 'WhatsApp, Instagram, TikTok'],
    ['Domain', 'Custom'],
    ['SEO', 'sitemap.xml'],
  ],
  overview: [
    'Off The Grid (OTG) organises beach camps, hikes and cycling trips around Ghana. The website gives the group a home on its own domain: what is coming up, photo records of past trips, who runs it and a way to get in touch.',
  ],
  purpose: [
    'A community of this kind lives on trust and momentum. The site has to show that trips really happen, with dates and photographs, and make the next step (asking to join, or asking a question) immediate on a phone.',
  ],
  contribution: [
    'Site structure, visual design and responsive layout',
    'Upcoming-trips and past-trips sections',
    'Three past-trip galleries opened as modals, with a shared lightbox for browsing photos',
    'Contact section with a WhatsApp link and Instagram and TikTok links',
    'Custom-domain setup and a sitemap for search indexing',
  ],
  architecture: {
    intro:
      'A static site with a single script. Content is plain HTML so the group can be indexed and loaded quickly; interactivity is limited to the mobile menu, smooth in-page scrolling, the gallery modals and the lightbox.',
    decisions: [
      {
        h: 'Static by design',
        p: 'Trip information is plain HTML, so pages load quickly, are indexable and need no server for the group to maintain.',
      },
      {
        h: 'One lightbox, three galleries',
        p: 'Each past trip has its own gallery modal identified by id (Kokrobite, Akwapim, Aburi). A shared lightbox tracks the current image list and index, so any gallery can be browsed with next and previous.',
      },
    ],
  },
  frontend: {
    intro: 'The interface is built around photography: trip cards lead with imagery and dates.',
    points: [
      'Upcoming and past trip cards with dates and short descriptions.',
      'Gallery modals that lock page scroll while open, and a lightbox with next, previous and close controls.',
      'A mobile menu that closes after navigation, and smooth in-page scrolling offset for the fixed header.',
      'Social links to Instagram and TikTok, and a WhatsApp contact link.',
    ],
  },
  challenges: [
    {
      h: 'Browsing many photos from one page',
      problem: 'Three trips and dozens of photographs have to be browsable without leaving the page or losing the visitor’s place.',
      approach: 'Galleries open as modals that lock background scroll, and one lightbox tracks the active image list and index so next and previous work across any gallery.',
    },
  ],
  screens: [
    { src: 'otg/desktop-1.webp', w: 1440, h: 540, kind: 'desktop', alt: 'Upcoming trips on the Off The Grid site: three trip cards with photographs of an avenue of trees, antelope and a silhouetted cyclist.', caption: 'Upcoming trips' },
    { src: 'otg/mobile.webp', w: 560, h: 1212, kind: 'mobile', alt: 'Mobile view of the Off The Grid home page.', caption: 'Mobile layout' },
  ],
  plates: [],
};
