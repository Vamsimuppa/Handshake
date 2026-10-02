# Vamsi Krishna Muppa — Portfolio

A one-page portfolio where I show how I find business problems and build simple tools to solve them.

**Live site:** [URL]

---

## What's on the site

- **Hero** — Who I am and what I do, plus quick links to my projects and contact info.
- **About** — A short bio and my core skills: Business Strategy, Data Analysis, Product Prototyping, Pitching, ChatGPT, Gamma, v0, and GitHub.
- **Projects** — Three case studies, each covering the problem, what I built, and the tools I used:
  - **QuickQuote Prototype** — A mobile quote tool that helps small service businesses stop losing customers to slow price replies.
  - **QuickQuote Pitch Deck** — A 10-slide pitch with a business model and revenue projection.
  - **Data Dashboard** — An AI dashboard that analyzes how business ideas get implemented.
- **Contact** — My email, LinkedIn, and a downloadable resume.

## Built with

| Tool | Purpose |
| --- | --- |
| [v0](https://v0.app) | AI-assisted design and code generation |
| [Next.js 16](https://nextjs.org) | React framework (App Router) |
| [Tailwind CSS 4](https://tailwindcss.com) | Styling |
| [TypeScript](https://www.typescriptlang.org) | Type-safe code |
| [GitHub](https://github.com/Vamsimuppa/Handshake) | Version control and source hosting |
| [Vercel](https://vercel.com) | Hosting and deployment |

## Run it locally

You'll need [Node.js](https://nodejs.org) 20+ and [pnpm](https://pnpm.io).

```bash
# 1. Clone the repository
git clone https://github.com/Vamsimuppa/Handshake.git
cd Handshake

# 2. Install dependencies
pnpm install

# 3. Start the development server
pnpm dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

To create a production build, run `pnpm build`, then `pnpm start`.

## Editing the content

All site text, including the bio, skills, project details, and links, is in one file:

```
lib/content.ts
```

Update that file, and the changes show up across the whole site. You don't need to touch any components.

## About me

I'm **Vamsi Krishna Muppa**, a doctoral student at Belhaven University interested in business, product, and data roles. I like finding real problems that small businesses face and turning them into simple, working tools.

**Get in touch:** [muppavamsi99@gmail.com](mailto:muppavamsi99@gmail.com)
