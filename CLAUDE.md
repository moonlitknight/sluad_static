# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a multilingual Astro-based static site for an AI-augmented accounting software product (SLUAD) targeted at small Andorran businesses. The site uses Astro with React integration, Tailwind CSS for styling, and astro-i18next for internationalization.

## Development Commands

### Local Development
```bash
pnpm run dev
# Generates i18n files and starts dev server on 0.0.0.0:8341
```
You can assume that the dev server is constantly running and therefore that the website is constantly available at http://192.168.1.243:8341 , i.e. there is never a need for you to start the dev server.
You can assume that playwright has been installed globally and can be run with the `playwright` command.
You are running inside a docker container inside tmux, therefore you will always run any browser in headless mode.

### Build
```bash
pnpm run build
# Generates i18n files, builds site, and creates tarball at /tmp/staticsitedist.tar.gz
```

### Preview
```bash
pnpm run preview
# Preview production build
```

### Build Scripts
- `./B` - Build with validation: saves current dist, runs build, starts preview server, tests with curl, validates 200 response
- `./BP` - Build and deploy interactively: builds, starts local server on port 8999, prompts for deployment confirmation
- `./P` - Deploy: rsyncs built site to remote server
- `./S` - Run production server: starts Python HTTP server on port 8070 (must be run from dist directory)

## Architecture

### Internationalization (i18n)

The site supports 4 locales: Catalan (ca - default), English (en), Spanish (es), and French (fr).

**Key configuration:**
- `astro-i18next.config.mjs` - Defines locales and default locale
- `public/locales/{locale}/translation.json` - Translation files per locale
- `src/pages/{locale}/` - Localized page directories

**Workflow for translations:**
1. Update translations in Google Sheet (linked in src/content/README)
2. Copy column data to `public/locales/{locale}/translation.json`
3. Run `npx astro-i18next generate` to generate localized pages
4. Run `pnpm run dev` to test

**Important:** Always run `npx astro-i18next generate` after modifying translation files or before building. This generates the localized page files in each language directory.

### Page Structure

Pages are organized in locale-specific directories:
- `src/pages/index.astro` - Main landing page (Catalan default)
- `src/pages/{locale}/` - Localized versions
- `src/pages/blog/` - Blog functionality (localized per language)
- `src/pages/{locale}/cg/blog/` - CG-specific blog content

Each locale has its own directory structure mirroring the base pages.

### Component Organization

- `src/components/` - Reusable Astro and React components
  - `header/` - Site header and navigation
  - `hero/` - Landing page hero section
  - `About/` - About sections (About.astro and AboutLisa.astro)
  - `Footer/` - Site footer
  - `skills/` - Skills showcase components
  - `card-portfolio/` - Portfolio card components
  - `data/` - Static data (menuData.js for navigation)
  - `atoms/` - Small reusable components
- `src/layouts/` - Page layouts
  - `Layout.astro` - Base layout with global styles, fonts, meta tags
  - `BlogLayout.astro` - Blog-specific layout

### Content Collections

Defined in `src/content/config.ts` with Zod schema:
- `blog` collection with frontmatter schema: title, description, pubDate, updatedDate (optional), heroImage (optional), price (optional)

### Styling

Tailwind CSS with custom configuration in `tailwind.config.cjs`:
- Primary color palette (blue shades)
- Custom font sizes (smaller base: 0.8rem)
- Montserrat font family from Google Fonts
- Dark mode support via `class` strategy
- Custom safelist for dynamic classes

Global styles in `src/styles/global.css`.

## Key Technical Details

### Astro Configuration
- Dev toolbar disabled
- Integrations: astro-i18next, React, Tailwind, sitemap
- Builds to `dist/` directory

### Language Changes
Use i18next functions in components:
```javascript
import { t, changeLanguage } from "i18next";
changeLanguage("ca"); // Set language
{t("translation-key")} // Use translations
```

### Deployment Flow
1. Build locally with `./B` (includes validation)
2. Deploy to remote server with `./P`
3. On server, run `./S` from the dist directory to start production server

The build process creates a tarball but deployment uses rsync to transfer the dist folder directly to the remote server at `ec2e:/shared/jails/pt_jail/shared/nodeapps/sluad/static-site`.

## Testing
You can use Playwright for testing. This is globally installed and can be run with the `playwright` command. It already has headless Chromium installed.
All tests should run in headless mode since you are in a docker container without access to the screen.
Any playwright test scripts should be stored in ./ai_agent/tests/ and any screenshots written to ./ai_agent/screenshots/ and any test results to ./ai-agent/test-results 
