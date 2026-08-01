# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**alamin.me** is a personal portfolio website built with **Astro 5** and **Tailwind CSS 4**. The site uses file-based routing and static generation for fast performance.

### Tech Stack
- **Framework**: Astro 5 (static site generator)
- **Styling**: Tailwind CSS 4 with Vite integration
- **Utilities**: clsx + tailwind-merge for class name composition
- **Language**: TypeScript (strict mode)
- **Package Manager**: pnpm

## Development Commands

| Command | Purpose |
|---------|---------|
| `pnpm dev` | Start dev server (localhost:3000) with hot reload |
| `pnpm build` | Build static site to `dist/` directory |
| `pnpm preview` | Preview built site locally |
| `pnpm astro` | Run raw Astro CLI commands |

## Project Structure

```
src/
├── pages/        # File-based routing (index.astro → /, profiles.astro → /profiles)
├── layouts/      # Reusable page layouts (main.astro provides base HTML + header/footer)
├── components/   # Reusable UI components (header.astro, footer.astro)
├── styles/       # Additional stylesheets
├── utils/        # Utility functions (cn.ts for Tailwind class composition)
└── global.css    # Global styles (imports Tailwind directives)
```

### File-Based Routing

Astro automatically creates routes from `.astro` files in `src/pages/`:
- `index.astro` → `/`
- `profiles.astro` → `/profiles`

Add new pages by creating `.astro` files in `src/pages/`.

## Key Architectural Patterns

### Layouts
The `main.astro` layout wraps all pages with:
- Base HTML structure (doctype, meta tags, favicon, Google Fonts)
- Header & Footer components
- Global CSS imports
- `<slot />` for page content
- Accepts `title` and optional `className` props

Example page usage:
```astro
---
import Layout from '@/layouts/main.astro';
---
<Layout title="Page Title" className="custom-bg">
  Page content here
</Layout>
```

### Styling
- Use Tailwind utility classes for styling (TailwindCSS 4)
- Use the `cn()` utility for conditional/merged class names: `cn('base-class', condition && 'conditional-class')`
- `@/utils/cn` is aliased via tsconfig paths

### TypeScript Paths
`@/*` paths resolve to `src/*` (configured in tsconfig.json) for clean imports.

## Important Notes

- **No Svelte dependency yet**: Git history mentions Svelte integration but it's not in package.json. Verify intent before adding Svelte components.
- **Tailwind v4**: Uses modern CSS with `:where()` and property support. Avoid v3-specific workarounds.
- **Dynamic routes**: Not currently set up—all routes are static. Use `getStaticPaths()` if dynamic routing needed in future.
- **Environment variables**: Not configured yet; add `.env` and use `import.meta.env` if needed.
