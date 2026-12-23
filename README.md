# zenteno-core-web

Company website for **Zenteno Core**, an IT modernization firm for small and
mid-sized businesses in Mexico. It doubles as a hands-on React + TypeScript
project with a production-style workflow.

## Tech stack

| Area         | Choice                                                     |
| ------------ | ---------------------------------------------------------- |
| UI           | React 19                                                   |
| Language     | TypeScript 6                                               |
| Routing      | React Router 8                                             |
| Build tool   | Vite 8                                                     |
| Styling      | CSS Modules + design tokens (CSS custom properties)        |
| Fonts        | Inter Tight and JetBrains Mono, self-hosted via Fontsource |
| Code quality | ESLint 10 (typescript-eslint) + Prettier                   |
| Runtime      | Node.js 24 LTS                                             |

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

## Pages

| Route        | Page                                                                |
| ------------ | ------------------------------------------------------------------- |
| `/`          | Home: hero, product showcase, mission path, steps, why us, CTA, FAQ |
| `/productos` | The three missions, add-ons and upcoming products                   |
| `/servicios` | Eight technical service areas                                       |
| `/nosotros`  | Company statement, founder and working method                       |
| `/contacto`  | Contact form and direct channels                                    |

## Project structure

```
src/
  assistant/    Floating assistant widget and its shared open state
  components/   Reusable UI (Button, Section, Card, Icon, TagList…)
  layout/       Header, Footer, PageIntro and the routed Layout shell
  pages/        One folder per route; home sections live in pages/home
  hooks/        Small shared hooks (document title, scroll state)
  data/         Typed site content (site.ts) and its types
  styles/       Design tokens and global styles
  assets/       Logo and brand mark
```

All copy lives in `src/data/site.ts`, so content changes never touch the
components. Contact channels that are not confirmed yet are `null` there and
stay hidden in the UI.

## Design system

The v3 visual system uses floating rounded section cards that alternate petrol
(`#063a50`) and aqua (`#e6f7f9`) on a white page, pill buttons and a single
accent (`#33b8e1`) for small details. Every color, size and radius is a token
in `src/styles/tokens.css`. Text keeps WCAG AA contrast, and all motion is
disabled under `prefers-reduced-motion`.

Product illustrations are HTML mockups labeled "Vista ilustrativa"; they show
states only, never business figures.

## Branching

- `develop`: integration branch. Every change arrives through a feature branch
  and a pull request, merged with a merge commit.
- `main`: stable releases only, each one tagged.

Commits follow [Conventional Commits](https://www.conventionalcommits.org/).

## Roadmap

- [x] Project scaffold and tooling
- [x] Multi-page corporate site (v3 design)
- [ ] CI on pull requests (lint, type check, format, build)
- [ ] Deployment to GitHub Pages with the custom domain zentenocore.com
- [ ] Unit tests with Vitest and Testing Library
- [ ] Lighthouse CI quality budgets
- [ ] Automated releases and changelog

## Pending content

- WhatsApp number
- LinkedIn profile URL
- Privacy notice
- Founder photo
- Conversational backend for the assistant
