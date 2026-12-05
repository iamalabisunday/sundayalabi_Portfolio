# Sunday Alabi — Portfolio

Personal portfolio built with **React + TypeScript + Tailwind CSS** (Vite).

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Edit content

All text, projects and links live in `src/data/content.ts`.
Images are in `public/images/`. Put your CV at `public/cv/Sunday_Alabi_CV.pdf`.

## Structure

- `src/components/` — Header, SideNav, About (bento grid), FeaturedWork, LiveProjects, GitHubRepos, Approach, Contact, Footer
- `src/hooks/` — `useClock` (Lagos time), `useActiveSection` (side nav highlight)
- `src/index.css` — Tailwind import and theme colours/fonts
