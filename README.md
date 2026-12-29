# Wrenlow Recovery

A responsive, SEO-friendly vehicle recovery website built
with Next.js and TypeScript as part of a developer assignment.

## Technology Stack

- Next.js — App Router
- React
- TypeScript
- Tailwind CSS
- Cloudflare Pages — Deployment
- Git and GitHub — Version control

## Project Features

- Static site generation (SSG)
- Responsive, mobile-first design
- Reusable service detail page architecture
- Search engine optimization
- Brand-consistent typography and colour palette

## Getting Started

### Install dependencies

```bash
npm ci
```

### Start the development server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### Production build

```bash
npm run build
```

The static website is generated in the `out/` directory.

### Preview the production build

```bash
npx serve out
```

## Application Routes

| Route              | Description             |
| ------------------ | ----------------------- |
| `/`                | Home page               |
| `/services`        | Services listing        |
| `/services/[slug]` | Dynamic service details |

## Deployment

The website is configured for static deployment
to Cloudflare Pages.

- Build command: `npm run build`
- Build output directory: `out`

## Project Status

Currently under development.

## Disclaimer

This website is being developed as part of a
developer assignment.
