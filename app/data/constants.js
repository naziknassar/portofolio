import design from "../../public/frontend-development.png";
import code from "../../public/backend.png";
import cakeshop from "../../public/cakeshop.jpg";
import booking from "../../public/booking.jpg";
import newsAggregator from "../../public/news-aggregator.jpg";
import flightBooking from "../../public/flight-booking.jpg";
import barakahfi from "../../public/barakahfi.jpg";
import salon from "../../public/salon.jpg";
import enrolmentDesk from "../../public/enrolment-desk.jpg";

export const siteUrl = "https://nazikdigital.com";
export const cvFileName = "Nazik_Nassar_CV.pdf";

// Formspree endpoint for the contact form (public by design, it only accepts submissions).
export const contactFormUrl = "https://formspree.io/f/xgaykado";

export const YEARS_EXPERIENCE = 9;

// Skills data
const frontEndSkills = [
  "React",
  "JavaScript", 
  "TypeScript",
  "NextJS",
  "Vue 3 / Nuxt",
  "Pinia",
  "Redux",
  "GraphQL",
  "RTK Query",
  "React Native",
  "Zustand / TanStack Query",
  "UI Libraries (Material UI, Fluent UI)",
  "HTML5 / CSS / SCSS",
  "CSS Frameworks (Tailwind, Bootstrap)",
  "i18n (English / Arabic RTL)",
  "Sitecore XM Cloud (Headless CMS)",
  "Performance Optimization",
  "Testing (Jest, React Testing Library, Vitest, Playwright)"
];

const backEndSkills = [
  "Node.js",
  "Express",
  "NestJS",
  "RESTful APIs",
  "WebSockets (Socket.IO)",
  "API Docs (Swagger / OpenAPI)",
  "Payments (Stripe)",
  "Firebase / Firestore",
  "JWT Authentication",
  "Next.js API Routes",
  "API Integration"
];

const toolsDevOps = [
  "Git & GitHub",
  "CI/CD Pipelines",
  "GitHub Actions",
  "Docker",
  "Monorepos (Turborepo, pnpm)",
  "NPM Package Development",
  "Webpack / Vite",
  "Cloudflare / Netlify",
  "Render",
  "Sentry",
  "VS Code",
  "Postman"
];

export const databases = [
  "Firebase Firestore",
  "MongoDB",
  "PostgreSQL (Prisma ORM)",
  "Redis",
  "MySQL",
  "Database Optimization",
  "Query Performance"
];

export const methodologies = [
  "Agile Development",
  "Scrum",
  "Code Reviews",
  "TDD (Test Driven Development)", 
  "Version Control",
  "Documentation",
  "Team Collaboration"
];

// Experience data
export const experienceData = [
  {
    company: "Westay",
    role: "Senior Software Engineer",
    period: "Nov 2025 to Present",
    location: "Dubai, UAE",
    current: true,
    highlights: [
      "Building a luxury B2C & B2B travel booking platform serving premium hotel and destination reservations",
      "Published internal NPM design-system packages (@westayltd/design-tokens, @westayltd/icons) synced across web and React Native",
      "Implemented ISR/CSR hybrid rendering with CDN-cached static shells and live client-side pricing",
      "Delivered full bi-directional i18n (English/Arabic RTL) with locale-based routing"
    ]
  },
  {
    company: "IGT1 Lanka",
    role: "Senior Software Engineer",
    period: "Jan 2025 to Nov 2025",
    location: "Sri Lanka",
    current: false,
    highlights: [
      "Delivered headless CMS solutions using Sitecore XM Cloud for an Industrial Equipment & Energy Management Platform",
      "Architected multi-language content structures and reusable component library across channels",
      "Established front-end development standards and workflows for a greenfield platform"
    ]
  },
  {
    company: "Virtusa",
    role: "Senior Software Engineer",
    period: "Dec 2022 to Jan 2025",
    location: "Sri Lanka",
    current: false,
    highlights: [
      "Built scalable front-end architectures for banking, payroll, booking and record management systems",
      "Reduced application load times by 40% through code-splitting and lazy loading",
      "Mentored junior developers and led code reviews across distributed teams",
      "Transitioned legacy systems to modern React/TypeScript architecture"
    ]
  },
  {
    company: "Kerk Solutions",
    role: "Software Engineer",
    period: "Apr 2018 to Dec 2022",
    location: "Sri Lanka",
    current: false,
    highlights: [
      "Delivered complex insurance platforms covering life, motor, travel and small business coverage",
      "Built responsive UIs for banking and public housing systems using React and AngularJS",
      "Integrated front-end components with RESTful APIs with secure handling of financial data",
      "Collaborated with distributed Agile teams across international client projects"
    ]
  }
];

// Project data. The description is shown on each card, so it must stay factual.
export const projectsData = [
  {
    id: "cake-ordering",
    image: cakeshop,
    href: "https://cakieez.nazikdigital.com/",
    title: "Cakieez Cake Shop",
    description: "An online cake shop with a cart, customer accounts, an admin area and Stripe card payments in test mode.",
    tags: ["React", "Node.js", "MongoDB", "Stripe", "Full-Stack"]
  },
  {
    id: "hotel-booking",
    image: booking,
    href: "https://bookingsuite.nazikdigital.com/en",
    title: "Hotel Booking App",
    description: "Search hotels, see live room availability and prices for your dates, pay with Stripe in test mode and manage bookings.",
    tags: ["NextJS", "TypeScript", "Node.js", "Firebase", "Stripe", "Full-Stack"]
  },
  {
    id: "enrolment-desk",
    image: enrolmentDesk,
    href: "https://enrolment.nazikdigital.com/",
    codeHref: "https://github.com/naziknassar/enrolment-desk",
    title: "Enrolment Desk",
    description: "Student admissions and fees for an institute: online applications, instalments, receipts and overdue reminders. First built for a local client; the demo uses made-up data.",
    tags: ["Vue", "Nuxt", "TypeScript", "Node.js", "PostgreSQL", "Full-Stack"]
  },
  {
    id: "salon-booking",
    image: salon,
    href: "https://salonlounge.nazikdigital.com/",
    title: "The Salon Lounge",
    description: "Online booking for a salon: pick a service and time, pay with Stripe in test mode, and get an email confirmation.",
    tags: ["NextJS", "TypeScript", "Firebase", "Stripe", "Full-Stack"]
  },
  {
    id: "flight-booking",
    image: flightBooking,
    href: "https://flight-booking-app.nazikdigital.workers.dev",
    title: "SkyBook Flight Booking Platform",
    description: "Search flights, choose seats and book for several passengers, with a PDF e-ticket, on real airline data from the Duffel sandbox.",
    tags: ["React", "TypeScript", "Node.js", "Duffel API", "Full-Stack"]
  },
  {
    id: "barakahfi",
    image: barakahfi,
    href: "https://barakahfi.nazikdigital.com/",
    title: "BarakahFi",
    description: "A solo-built tool for Muslim investors to check stocks for Sharia compliance, work out zakat and plan a budget.",
    tags: ["NextJS", "NestJS", "TypeScript", "PostgreSQL"]
  },
  {
    id: "news-aggregator",
    image: newsAggregator,
    codeHref: "https://github.com/naziknassar/news-aggregator",
    title: "News Aggregator",
    description: "One clean feed that pulls articles from several news sources. Open source on GitHub.",
    tags: ["TypeScript", "NextJS", "React", "REST API"]
  }
];

// Services shown in "Work with me". Texts live in i18n under services.items.<id>.
// priceFrom is a starting price in PRICE_CURRENCY; null means "custom quote". Set your own prices here.
export const PRICE_CURRENCY = "USD";
export const servicesData = [
  { id: "website", priceFrom: 500 },
  { id: "shop", priceFrom: 1200 },
  { id: "rescue", priceFrom: 250 },
  { id: "custom", priceFrom: null },
];

// Section ids, in page order. Labels come from the nav texts in i18n.
export const navSections = ["portfolio", "services", "experience", "skills", "contact"];

export const socialLinks = [
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/nazik-nassar-514a7baa/" },
  { id: "github", label: "GitHub", href: "https://github.com/naziknassar" },
];

export const personalInfo = {
  name: "Nazik Nassar",
  email: "nazik@nazikdigital.com",
  location: "Dubai, UAE",
};

// Ids of the CV highlights, in display order. Texts live in i18n under highlights.<id>.
export const highlightIds = ["years", "loadTime", "isr", "languages", "designSystem"];

// Texts live in i18n under skills.<id>. The first three show in the top row.
export const skillGroups = [
  { id: "frontend", image: design, items: frontEndSkills },
  { id: "backend", image: code, items: backEndSkills },
  { id: "tools", icon: "🛠️", items: toolsDevOps },
  { id: "databases", icon: "🗄️", items: databases },
  { id: "methodologies", icon: "⚡", items: methodologies },
];

// Labels and placeholders live in i18n under contact.form.<name>.
export const contactFields = [
  { name: "name", type: "text", half: true },
  { name: "email", type: "email", half: true },
  { name: "subject", type: "text" },
  { name: "message", type: "textarea" },
];

// Facts used only for the structured data that search engines read.
export const profile = {
  employer: { name: "Westay", url: "https://www.westayuae.com" },
  university: { name: "University of Bedfordshire", country: "GB" },
  certification: "Sitecore XM Cloud Developer Certification",
  address: { city: "Dubai", country: "AE" },
  knowsAbout: [
    "React", "Next.js", "Vue.js", "Nuxt", "TypeScript", "JavaScript", "Node.js", "Sitecore XM Cloud",
    "NestJS", "PostgreSQL", "React Native", "Docker",
    "MongoDB", "Firebase", "Full-Stack Web Development", "Performance Optimization",
    "Enterprise Applications",
  ],
};
