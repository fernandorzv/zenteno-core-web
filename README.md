# zenteno-core-web

Company website for **Zenteno Core**, an IT modernization firm for small and
mid-sized businesses in Mexico. It doubles as a hands-on React + TypeScript
project with a production-style workflow.

## Tech stack

| Area         | Choice                                              |
| ------------ | --------------------------------------------------- |
| UI           | React 19                                            |
| Language     | TypeScript 6                                        |
| Build tool   | Vite 8                                              |
| Styling      | CSS Modules + design tokens (CSS custom properties) |
| Fonts        | Inter and Space Grotesk, self-hosted via Fontsource |
| Code quality | ESLint 10 (typescript-eslint) + Prettier            |
| Runtime      | Node.js 24 LTS                                      |

## Getting started

```bash
npm install
npm run dev
```

The site runs at http://localhost:5173.

## Scripts

| Command                | What it does                                              |
| ---------------------- | --------------------------------------------------------- |
| `npm run dev`          | Starts the dev server with hot reload                     |
| `npm run build`        | Type-checks and builds the production bundle into `dist/` |
| `npm run preview`      | Serves the production build locally                       |
| `npm run lint`         | Runs ESLint                                               |
| `npm run typecheck`    | Runs the TypeScript compiler without emitting             |
| `npm run format`       | Formats the code with Prettier                            |
| `npm run format:check` | Checks formatting without writing                         |

## Project structure

```
src/
  components/   Reusable UI (Header, Footer, ButtonLink)
  sections/     Page sections (Hero, Services, Products, Cases, Contact)
  data/         Typed site content (site.ts) and its types
  styles/       Design tokens and global styles
  assets/       Logo and images
```

All copy lives in `src/data/site.ts`, so content changes never touch the
components.

## Branching

- `develop`: integration branch. Every change arrives through a feature branch
  and a pull request, merged with a merge commit.
- `main`: stable releases only, each one tagged.

Commits follow [Conventional Commits](https://www.conventionalcommits.org/).

## Roadmap

- [x] Project scaffold and tooling
- [x] Landing page (v1 content)
- [ ] CI on pull requests (lint, type check, format, build)
- [ ] Deployment to GitHub Pages with the custom domain zentenocore.com
- [ ] Unit tests with Vitest and Testing Library
- [ ] Lighthouse CI quality budgets
- [ ] Automated releases and changelog

## Pending content

- Public contact email and WhatsApp number
- Final name of the integral modernization program
