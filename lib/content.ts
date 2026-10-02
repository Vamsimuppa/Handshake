/**
 * ============================================================
 *  SITE CONTENT — edit everything on the website from here.
 * ============================================================
 *  Replace any value marked [placeholder] with your real info.
 *  Links set to "#" are placeholders — swap in real URLs.
 */

export const site = {
  name: 'Vamsi Krishna Muppa',
  shortName: 'Vamsi K. Muppa', // shown in the header on small phones
  role: 'Doctoral Student, Belhaven University',
  interests: 'Business · Product · Data',
  metaDescription:
    'Portfolio of Vamsi Krishna Muppa — a doctoral student at Belhaven University who finds business problems and builds simple tools to solve them.',
}

export const nav = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export const hero = {
  eyebrow: 'Doctoral Student · Belhaven University',
  headline: 'I find business problems and build simple tools to solve them.',
  subheadline:
    'Interested in business, product, and data roles where clear thinking turns into practical results.',
  primaryCta: { label: 'See my projects', href: '#projects' },
  secondaryCta: { label: 'Contact me', href: '#contact' },
}

export const about = {
  heading: 'About me',
  // [placeholder] — replace with your own 2–3 sentence bio.
  bio: [
    "I'm a doctoral student at Belhaven University who enjoys getting close to real business problems and understanding why they happen.",
    'I like turning those insights into simple, working tools — prototypes, pitches, and dashboards — that make the next decision easier.',
    "I'm looking for business, product, and data roles where I can keep learning and building.",
  ],
  skillsHeading: 'Skills & tools',
  skills: [
    'Business Strategy',
    'Data Analysis',
    'Product Prototyping',
    'Pitching',
    'ChatGPT',
    'Gamma',
    'v0',
    'GitHub',
  ],
}

export type Project = {
  title: string
  problem: string
  built: string
  tools: string[]
  link: string
  linkLabel: string
}

export const projects = {
  heading: 'Selected projects',
  intro: 'Three short case studies — each one starts with a real problem.',
  items: [
    {
      title: 'QuickQuote Prototype',
      problem:
        'Small service businesses lose customers when price replies are slow.',
      built:
        'A mobile quote tool that lets owners send a clear, accurate price in minutes instead of hours.',
      tools: ['v0', 'ChatGPT', 'GitHub'],
      link: '#', // [prototype URL]
      linkLabel: 'View project',
    },
    {
      title: 'QuickQuote Pitch Deck',
      problem:
        'A good idea needs a clear story and numbers to win support.',
      built:
        'A 10-slide pitch covering the problem, solution, business model, and a revenue projection.',
      tools: ['Gamma', 'ChatGPT'],
      link: '#', // [Gamma URL]
      linkLabel: 'View project',
    },
    {
      title: 'Data Dashboard',
      problem: 'Business Ideas Implementation AI — [your question].',
      built:
        'An AI-powered dashboard that turns raw data into a clear answer to [your question].',
      tools: ['Data Analysis', 'ChatGPT', 'v0'],
      link: '#', // [dashboard URL]
      linkLabel: 'View project',
    },
  ] satisfies Project[],
}

export const contact = {
  heading: "Let's talk",
  intro:
    "I'm open to business, product, and data opportunities. The fastest way to reach me is email.",
  email: 'muppavamsi99@gmail.com',
  linkedin: { label: 'LinkedIn', href: '#' }, // [LinkedIn URL]
  // [placeholder] — add your resume to /public (e.g. /resume.pdf) and set href to "/resume.pdf".
  resume: { label: 'Download resume', href: '#' },
}

export const footer = {
  note: 'Built with v0.',
}
