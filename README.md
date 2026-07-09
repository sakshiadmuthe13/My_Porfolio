# Sakshi Admuthe — Portfolio

A personal portfolio website built with React, Vite, and Tailwind CSS,
generated from Sakshi Admuthe's resume.

## Tech stack

- React 19 + Vite
- Tailwind CSS (custom design tokens — see `tailwind.config.js`)
- lucide-react icons

## Project structure

```
src/
  components/   Navbar, Hero, About, Skills, Projects, Journey,
                Achievements, Resume, Contact, Footer, BackToTop, Loader
  data/
    portfolio.js  All resume-derived content in one place — edit this
                  file to update text, links, projects, or skills.
  hooks/
    useTheme.js         dark/light mode toggle
    useActiveSection.js scroll-based active nav link tracking
public/
  Sakshi_Admuthe_Resume.pdf   powers the "Download Resume" buttons
  favicon.svg
```

## Local development

```bash
npm install
npm run dev
```

## Build for production

```bash
npm run build
```

Output goes to `dist/`.

## Deploying

**Vercel**
1. Push this folder to a GitHub repo.
2. Import the repo in Vercel — it auto-detects Vite. No config needed.

**Netlify**
1. Push this folder to a GitHub repo (or drag-and-drop the `dist/` folder
   after running `npm run build` into Netlify's deploy UI).
2. Build command: `npm run build`. Publish directory: `dist`.

## Updating content

Almost everything on the page — text, project details, skills, links,
achievements — lives in `src/data/portfolio.js`. Update the values there
and the whole site updates automatically.

To swap the resume file, replace `public/Sakshi_Admuthe_Resume.pdf` with
a new PDF of the same name (or update the `resumeFile` path in
`src/data/portfolio.js`).

## Notes

- The contact form opens the visitor's email client with the message
  pre-filled (via a `mailto:` link) — there's no backend, so nothing is
  stored or sent silently.
- Project GitHub buttons currently link to the GitHub profile
  (no individual repo links were available in the source resume).
  Update `githubUrl` per project in `portfolio.js` once repos are public.
