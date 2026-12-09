// All site content lives here, so it can be edited without touching components.

export const profile = {
  name: "Sunday Alabi",
  role: "Design Engineer",
  roles: ["Design Engineer", "Frontend Developer"],
  location: "Lagos, Nigeria",
  timeZone: "Africa/Lagos",
  email: "iamalabisunday@gmail.com",
  whatsapp: "https://wa.me/2347065327136",
  github: "https://github.com/iamalabisunday",
  x: "https://x.com/Iamalabisunday",
  linkedin: "https://linkedin.com/in/iamalabisunday",
  frontendMentor: "https://www.frontendmentor.io/profile/iamalabisunday",
  behance: "https://www.behance.net/alabisunday2",
  cv: "/cv/Sunday_Alabi_CV.pdf",
  photo: "/images/sunday-portrait.jpg",
  /** Square face crop for the small round photos (header, contact, favicon). */
  avatar: "/images/sunday-avatar.jpg",
  photoAlt: "/images/sunday-alt.jpg",
};

export type Article = { title: string; date: string; summary: string; url: string };

// Add articles you publish (LinkedIn, Hashnode, Medium...). The Writing section stays hidden while this is empty.
export const articles: Article[] = [];

export const sections: { id: string; label: string }[] = [
  // Same order as the sections on the page (see App.tsx).
  { id: "about", label: "About" },
  { id: "approach", label: "What I do" },
  { id: "work", label: "Featured work" },
  { id: "testimonials", label: "Teamwork" },
  { id: "experience", label: "Experience" },
  { id: "certificates", label: "Certificates" },
  { id: "web", label: "Web design" },
  { id: "shots", label: "UI shots" },
  ...(articles.length ? [{ id: "writing", label: "Writing" }] : []),
  { id: "contact", label: "Contact" },
];

export type CaseStudy = {
  title: string;
  meta: string;
  lead: string;
  description: string;
  tags: string[];
  image: string;
  url: string;
  repo?: string;
  lightMedia?: boolean;
  /** When set, the card links to a full case study page at #/case-study/<slug>. */
  slug?: string;
};

export const caseStudies: CaseStudy[] = [
  {
    title: "Space Tourism",
    meta: "Web · Multi-page",
    lead: "A multi-page website for booking a trip to space",
    description:
      "Built with React and React Router: nested routes for destinations, crew and technology, lazy-loaded pages, and separate navigation for phone, tablet and desktop.",
    tags: ["React", "React Router", "Tailwind CSS"],
    slug: "space-tourism",
    image: "/images/space-tourism.jpg",
    url: "https://space-tourism-website-main-lyart.vercel.app/",
    repo: "https://github.com/iamalabisunday/space-tourism-website-main",
  },
  {
    title: "Illustration Portfolio",
    meta: "Web · Client work",
    lead: "A portfolio website for a digital illustrator",
    description: "A calm gallery layout with smooth scrolling that keeps the artwork in focus.",
    tags: ["Gallery layout", "Smooth scroll", "Visual design"],
    image: "/images/illustration.jpg",
    url: "https://david-portfolio-taupe.vercel.app/",
  },
  {
    title: "Ucomeafrik Travel Blog",
    meta: "Web · Client work",
    lead: "A travel blog for a West Africa tour operator",
    description:
      "Travel guides for Nigeria, Ghana, Benin and Togo, with search, costs, visas and cultural stories.",
    tags: ["Blog", "Search", "Responsive"],
    image: "/images/ucomeafrik-blog.jpg",
    url: "https://ucomeafrik.com/blog",
  },
];

export type WebProject = {
  title: string;
  tech: string;
  description: string;
  url: string;
  /** Desktop screenshot used in the Web design slider. */
  image: string;
  /** Phone-sized screenshot used in the UI shots wall. */
  mobile: string;
};

const shot = (key: string) => ({ image: `/images/web/${key}.jpg`, mobile: `/images/web/${key}-mobile.jpg` });

export const webProjects: WebProject[] = [
  { title: "Interactive Card Details", tech: "JavaScript", description: "A card form that updates a card preview as you type, with validation", url: "https://interactive-card-details-eight-lake.vercel.app/", ...shot("card-details") },
  { title: "Character Counter", tech: "React", description: "Live character, word and sentence counts with letter density", url: "https://react-charactercounter.vercel.app", ...shot("char-counter") },
  { title: "Cartolinks Task", tech: "Next.js", description: "A creative-tools dashboard with a hero carousel and a grid of generators", url: "https://cartolinks-task.netlify.app/", ...shot("cartolinks") },
  { title: "Ping — Coming Soon", tech: "JavaScript", description: "A launch page with email capture and clear error states", url: "https://ping-coming-nu.vercel.app", ...shot("ping") },
  { title: "Google DeepMind Rebuild", tech: "HTML & CSS", description: "A detailed rebuild of a complex homepage", url: "https://iamalabisunday.github.io/google-deepmind/", image: "/images/deepmind.jpg", mobile: "/images/deepmind.jpg" },
];

export type Shot = { title: string; image: string; url: string };

/** UI design work from Behance, shown in the UI shots wall. Each opens its Behance project. */
export const uiDesigns: Shot[] = [
  { title: "Padivest: Simplifying Investing", image: "/images/ui/padivest.jpg", url: "https://www.behance.net/gallery/199162799/Padivest-Making-Simplifying-Investing" },
  { title: "Genius Ignite Website", image: "/images/ui/genius-ignite.jpg", url: "https://www.behance.net/gallery/201950151/Genius-Ignite-Website" },
  { title: "Huly Hero Page", image: "/images/ui/huly-hero.jpg", url: "https://www.behance.net/gallery/225170135/Huly-Hero-Page" },
  { title: "Real Estate Hero Page", image: "/images/ui/real-estate-hero.jpg", url: "https://www.behance.net/gallery/215847039/Real-Estate-Hero-Page" },
  { title: "Personal Finance Dashboard", image: "/images/ui/finance-dashboard.jpg", url: "https://www.behance.net/gallery/204709401/Personal-Finance-Dashboard" },
  { title: "Product List", image: "/images/ui/product-list.jpg", url: "https://www.behance.net/gallery/204429139/Product-List" },
  { title: "Tabs Component", image: "/images/ui/tabs-component.jpg", url: "https://www.behance.net/gallery/201930141/Tabs-Component" },
  { title: "Tailwind Dashboard", image: "/images/ui/tailwind-dashboard.jpg", url: "https://www.behance.net/gallery/201947821/Tailwind-Dashboard" },
  { title: "NextUI Components", image: "/images/ui/nextui-components.jpg", url: "https://www.behance.net/gallery/201925433/NextUI-Components" },
  { title: "AI Customer Support", image: "/images/ui/ai-support.jpg", url: "https://www.behance.net/gallery/201136729/AI-Customer-Support" },
  { title: "Car Rental App", image: "/images/ui/car-rental.jpg", url: "https://www.behance.net/gallery/201126065/Car-Rental-App" },
];

/** Screenshots of live builds, mixed into the UI shots wall next to the Behance designs. */
export const buildShots: Shot[] = [
  ...webProjects.map((p) => ({ title: p.title, image: p.image, url: p.url })),
  { title: "Space Tourism", image: "/images/web/space-tourism.jpg", url: "https://space-tourism-website-main-lyart.vercel.app/" },
  { title: "Space Tourism · Destination", image: "/images/web/space-tourism-destination.jpg", url: "https://space-tourism-website-main-lyart.vercel.app/destination" },
  { title: "Space Tourism · Crew", image: "/images/web/space-tourism-crew.jpg", url: "https://space-tourism-website-main-lyart.vercel.app/crew" },
  { title: "Illustration Portfolio", image: "/images/web/illustration.jpg", url: "https://david-portfolio-taupe.vercel.app/" },
];

export type Certificate = {
  title: string;
  issuer: string;
  date: string;
  image: string;
  /** Pixel size of the image, so each card keeps the certificate's shape. */
  width: number;
  height: number;
};

/** Shown in the Certificates section as two scrolling rows. Click a card to view it full size. */
export const certificates: Certificate[] = [
  { title: "Recommendation Letter: Software Engineering Intern", issuer: "Traksend", date: "December 2026", image: "/images/certificates/Traksend.jpg", width: 1434, height: 2026 },
  { title: "Certificate of Excellence: UI/UX Design Team Lead", issuer: "Dev and Design", date: "June 2024", image: "/images/certificates/devdesign-excellence.jpg", width: 1600, height: 1236 },
  { title: "UI/UX Design Intern", issuer: "Pureworker", date: "Aug–Dec 2024", image: "/images/certificates/pureworker-intern.jpg", width: 1600, height: 1202 },
  { title: "JavaScript in Frontend Development", issuer: "Dev and Design", date: "March 2025", image: "/images/certificates/devdesign-javascript.jpg", width: 1600, height: 1236 },
  { title: "UI/UX Design Bootcamp", issuer: "Dev and Design", date: "June 2024", image: "/images/certificates/devdesign-uiux.jpg", width: 1600, height: 1236 },
  { title: "Google IT Support Professional Certificate", issuer: "Google · Coursera", date: "May 2023", image: "/images/certificates/google-it-support.jpg", width: 1600, height: 1235 },
  { title: "UX Design, Module 1 of 2", issuer: "Upskillist", date: "July 2022", image: "/images/certificates/upskillist-ux-1.jpg", width: 720, height: 502 },
  { title: "UX Design, Module 2 of 2", issuer: "Upskillist", date: "August 2022", image: "/images/certificates/upskillist-ux-2.jpg", width: 720, height: 509 },
];

export const learning = {
  now: "Python",
  goal: "Growing from frontend toward full-stack and AI engineering.",
  next: ["Python for AI", "Backend APIs with Python", "Building AI-powered web apps"],
};

export type Job = { role: string; company: string; place: string; year: string; points: string[] };

export const experience: Job[] = [
  {
    role: "UI/UX & Frontend Developer",
    company: "Arcanum Lab",
    place: "Remote",
    year: "2026",
    points: [
      "Built responsive websites with React, Next.js and Tailwind CSS.",
      "Designed UI/UX prototypes in Figma and turned them into working code.",
      "Worked with other developers in a remote team.",
      "Followed engineering best practices: reusable components, version control and code reviews.",
    ],
  },
  {
    role: "UI/UX Designer",
    company: "Pureworker",
    place: "Remote",
    year: "2024",
    points: [
      "Designed user-friendly wireframes and prototypes in Figma, improving usability and accessibility.",
      "Worked with developers to turn UI designs into working components.",
      "Designed high-fidelity mockups and prototypes for usability testing.",
      "Built skills in design systems, responsive layouts and developer handoff.",
    ],
  },
];

export const education = [
  { title: "Self-taught Frontend Engineer", detail: "Online courses, bootcamps and hands-on projects. Currently learning Python toward full-stack and AI engineering." },
  { title: "Dev and Design", detail: "UI/UX design and frontend development" },
  { title: "Physics", detail: "Federal University of Technology Owerri (FUTO)" },
];

export const steps = [
  { title: "Design with intent", text: "I start in Figma. I think through layout, hierarchy and states before writing code, so the build matches the idea." },
  { title: "Build for everyone", text: "I use semantic HTML, keyboard support and good contrast. Layouts work on any screen, and React, Next.js and TypeScript keep the code scalable." },
  { title: "Learn and collaborate", text: "I work well in teams, ask good questions and take feedback seriously. I've shipped real projects with designers and developers, and I'm eager to keep learning from experienced engineers." },
];

export const teamworkFocus = [
  "Team Lead on 4 projects",
  "Code reviews & pair programming",
  "Design-to-code handoff",
];

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  /** Optional photo in /public/images; initials are shown without one. */
  photo?: string;
};

// TEMPORARY: draft quotes (see TESTIMONIALS.md) with your own photo standing in.
// Before publishing, replace each one with the person's approved words, name, role and photo.
const DRAFT_PHOTO = "/images/sunday-avatar.jpg";

export const testimonials: Testimonial[] = [
  {
    name: "Teammate name",
    role: "Role · Arcanum Lab",
    quote:
      "Draft: Sunday is the rare person who can design a screen in Figma in the morning and ship it in React by the afternoon. Sunday thinks about layout, states and edge cases before writing code, so those builds rarely needed rework.",
    photo: DRAFT_PHOTO,
  },
  {
    name: "Colleague name",
    role: "Role · Pureworker",
    quote:
      "Draft: Sunday's Figma prototypes made our job as developers much easier. Every screen came with clear spacing, states and notes, and Sunday was always happy to walk us through the design and adjust when something didn't work in code.",
    photo: DRAFT_PHOTO,
  },
  {
    name: "Team member name",
    role: "Team member · Led project",
    quote:
      "Draft: Sunday kept our team organised and moving, breaking the work into clear tasks, reviewing code and keeping everyone in sync. We shipped on time.",
    photo: DRAFT_PHOTO,
  },
  {
    name: "Teammate name",
    role: "Developer · Team project",
    quote:
      "Draft: Sunday is a great teammate: quick to pick up new tools, open to feedback and always willing to pair on a tricky bug. Sunday asks good questions and follows through on every task.",
    photo: DRAFT_PHOTO,
  },
];

/** Only real, approved testimonials are shown. Quotes that still start with "Draft:" stay hidden. */
export const publishedTestimonials = testimonials.filter((t) => !t.quote.startsWith("Draft:"));

export type CaseStudyPage = {
  slug: string;
  title: string;
  intro: string;
  facts: { label: string; value: string }[];
  hero: string;
  sections: { heading: string; body: string[]; image?: { src: string; alt: string; mobile?: boolean } }[];
  url: string;
  repo?: string;
};

export const caseStudyPages: CaseStudyPage[] = [
  {
    slug: "space-tourism",
    title: "Space Tourism",
    intro:
      "A four-page website that invites visitors to plan a trip to space: pick a destination, meet the crew and learn about the launch technology. Built from a Frontend Mentor design, with separate layouts for phone, tablet and desktop.",
    facts: [
      { label: "Role", value: "Design-to-code, solo" },
      { label: "Stack", value: "React 19, React Router, Tailwind CSS 4, Vite" },
      { label: "Pages", value: "Home, Destination, Crew, Technology" },
      { label: "Hosting", value: "Vercel" },
    ],
    hero: "/images/web/space-tourism.jpg",
    sections: [
      {
        heading: "The challenge",
        body: [
          "Each of the four pages has its own layout and background image for three screen sizes, and three of them contain tabs: four destinations, four crew members and three technologies.",
          "The tabs needed to feel instant, but every view should also have its own link, so the browser back button works and a visitor can share a specific planet or crew member.",
        ],
        image: { src: "/images/web/space-tourism-destination.jpg", alt: "Destination page showing the Moon tab" },
      },
      {
        heading: "Routing every tab",
        body: [
          "I used React Router nested routes, so each tab is a real URL such as /destination/mars or /crew/pilot. The parent page keeps the shared layout and navigation, and only the tab content swaps underneath it.",
          "A not-found route catches any address that doesn't exist.",
        ],
        image: { src: "/images/web/space-tourism-crew.jpg", alt: "Crew page with the commander selected" },
      },
      {
        heading: "Fast first load",
        body: [
          "Every page and every tab is loaded on demand with React.lazy and Suspense. Visitors download only the page they open, and see a full-page spinner for pages or a small inline loader for tabs while the rest arrives.",
        ],
      },
      {
        heading: "Design tokens and responsive layouts",
        body: [
          "The design's fonts (Barlow Condensed, Bellefair and Barlow) and colours live as Tailwind CSS 4 theme tokens, so every component uses the same names instead of repeating values.",
          "Navigation has a dedicated version for desktop, tablet and phone, and each page switches its background image at each breakpoint to match the design.",
        ],
        image: { src: "/images/web/space-tourism-mobile.jpg", alt: "Home page on a phone", mobile: true },
      },
      {
        heading: "What I'd improve next",
        body: [
          "Merge the three navigation components into one responsive component, and move the destination and crew content into a single data file so each tab is rendered by one shared component instead of one file per item.",
        ],
      },
    ],
    url: "https://space-tourism-website-main-lyart.vercel.app/",
    repo: "https://github.com/iamalabisunday/space-tourism-website-main",
  },
];
