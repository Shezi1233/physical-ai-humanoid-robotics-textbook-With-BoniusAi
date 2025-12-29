# Research & Technical Decisions: Docusaurus Documentation Site

**Feature**: `001-docusaurus-docs-site`
**Date**: 2025-12-29
**Phase**: Phase 0 - Technical Research

## Purpose

This document consolidates research findings, technical decisions, and alternatives considered for building the AI/Spec-Driven Development documentation site using Docusaurus and Tailwind CSS.

---

## 1. Framework Selection: Docusaurus

### Decision
Use **Docusaurus v3.x** (latest stable) as the primary static site generator for the documentation website.

### Rationale
- **Documentation-First Design**: Built specifically for documentation sites with sidebar navigation, search, versioning out-of-the-box
- **React-Based**: Enables custom interactive components and advanced patterns (dynamic imports, SSR-ready)
- **MDX Support**: Native support for embedding React components in Markdown content
- **Performance**: Static site generation provides optimal load times and SEO
- **Extensibility**: Plugin architecture supports future features (RAG chatbot, analytics, versioning)
- **Community & Ecosystem**: Active development, extensive plugin ecosystem, strong community support
- **GitHub Pages Integration**: First-class support for deployment to GitHub Pages via GitHub Actions

### Alternatives Considered
- **VitePress**: Lighter weight, but Vue-based (team prefers React). Less extensible for complex interactive features
- **Gatsby**: More general-purpose, heavier bundle sizes, steeper learning curve for documentation-specific features
- **Next.js**: Requires server runtime or complex static export configuration. Overkill for documentation use case
- **MkDocs**: Python-based, limited React integration, less suitable for advanced interactive components

### Technical Specifications
- **Version**: Docusaurus 3.5.2 (latest stable as of 2025-12-29)
- **Preset**: `@docusaurus/preset-classic` for default documentation features
- **Configuration**: `docusaurus.config.js` (TypeScript variant: `docusaurus.config.ts`)
- **Build Command**: `docusaurus build` (outputs to `build/`)
- **Dev Command**: `docusaurus start` (hot reload at `http://localhost:3000`)

---

## 2. Styling: Tailwind CSS Integration

### Decision
Use **Tailwind CSS** with JIT (Just-In-Time) mode for all styling, integrated via `docusaurus-plugin-tailwindcss` or manual PostCSS configuration.

### Rationale
- **Utility-First Development**: Rapid prototyping with consistent design tokens
- **Customization**: Easy to extend with custom themes (colors, typography, spacing) aligned with brand identity
- **Performance**: JIT mode generates only used classes, minimizing bundle size
- **Responsive Design**: Built-in responsive utilities simplify mobile/tablet/desktop layouts
- **Dark Mode**: First-class dark mode support via `dark:` variant classes
- **Constitution Alignment**: Supports consistent design system (Constitution Principle III)

### Integration Strategy
1. Install Tailwind CSS and dependencies:
   ```bash
   npm install -D tailwindcss postcss autoprefixer
   ```
2. Use `docusaurus-plugin-tailwindcss` plugin for seamless integration:
   ```bash
   npm install docusaurus-plugin-tailwindcss
   ```
3. Configure `tailwind.config.js`:
   ```js
   module.exports = {
     content: ['./src/**/*.{js,jsx,ts,tsx}', './docs/**/*.{md,mdx}'],
     darkMode: ['class', '[data-theme="dark"]'], // Docusaurus uses data-theme attribute
     theme: {
       extend: {
         colors: {
           // Custom brand colors
         },
       },
     },
   };
   ```
4. Import Tailwind directives in `src/css/custom.css`:
   ```css
   @tailwind base;
   @tailwind components;
   @tailwind utilities;
   ```

### Alternatives Considered
- **CSS Modules**: More verbose, harder to maintain consistent design system
- **Styled Components**: Runtime overhead, not ideal for static site generation
- **Vanilla CSS**: No utility classes, requires writing more custom CSS
- **Bootstrap**: Heavier bundle, less customizable, opinionated component styles

---

## 3. Language: TypeScript

### Decision
Use **TypeScript** for all custom React components, configuration files, and plugins where supported.

### Rationale
- **Type Safety**: Catch errors at compile time, improve developer experience
- **Constitution Compliance**: Constitution Principle I mandates "TypeScript First"
- **IDE Support**: Better autocomplete, IntelliSense, refactoring tools
- **Docusaurus Support**: Docusaurus 3.x fully supports TypeScript configuration and components
- **Maintainability**: Type definitions serve as inline documentation

### Configuration
- Use `tsconfig.json` extending Docusaurus defaults:
  ```json
  {
    "extends": "@docusaurus/tsconfig",
    "compilerOptions": {
      "baseUrl": ".",
      "paths": {
        "@site/*": ["./*"]
      }
    }
  }
  ```
- Component files: `.tsx` for React components, `.ts` for utilities
- Config files: `docusaurus.config.ts` (TypeScript variant supported)

---

## 4. Package Management: npm vs Yarn

### Decision
Use **npm** (Node Package Manager) as the primary package manager.

### Rationale
- **Universal Availability**: Bundled with Node.js, no additional installation required
- **Lockfile**: `package-lock.json` ensures reproducible builds
- **GitHub Actions Compatibility**: Default for most CI/CD workflows
- **Simplicity**: Team familiarity, no need to install Yarn separately

### Alternative Considered
- **Yarn**: Faster installs, workspace support. Overkill for single-project repo. Can be adopted later if monorepo structure emerges.

---

## 5. Docusaurus Plugins

### Core Plugins (Included in `@docusaurus/preset-classic`)
- `@docusaurus/plugin-content-docs`: Manages documentation pages, sidebar, versioning
- `@docusaurus/plugin-content-blog`: Blog functionality (optional, can be disabled)
- `@docusaurus/plugin-content-pages`: Custom pages (home, 404, chatbot placeholder)
- `@docusaurus/plugin-sitemap`: Generates `sitemap.xml` for SEO
- `@docusaurus/theme-classic`: Default theme with dark mode, search, navigation

### Additional Plugins
- **Search**: `@docusaurus/plugin-search` (local search) OR **Algolia DocSearch** (requires API key, more powerful)
  - **Decision**: Use Algolia DocSearch for production (better relevance, external indexing)
  - **Fallback**: Local search for development/testing if Algolia unavailable
- **Tailwind CSS**: `docusaurus-plugin-tailwindcss` for seamless integration
- **PWA** (Future): `@docusaurus/plugin-pwa` for offline support (out of scope initially)

### Diagram Support: Mermaid
- **Plugin**: `@docusaurus/theme-mermaid` for rendering Mermaid diagrams in MDX
- **Usage**:
  ```mdx
  ```mermaid
  graph TD;
      A-->B;
      A-->C;
  ```
  ```

---

## 6. Deployment: GitHub Pages

### Decision
Use **GitHub Actions** workflow to automate build and deployment to **GitHub Pages**.

### Rationale
- **Free Hosting**: GitHub Pages is free for public repositories
- **CI/CD Integration**: GitHub Actions provides native CI/CD without external services
- **Automated Deployments**: Push to `main` → automatic build and deploy
- **Custom Domain Support**: Can configure custom domain if needed
- **Rollback Support**: GitHub Pages history allows reverting to previous deployments

### Workflow Configuration
Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches:
      - main

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Build site
        run: npm run build

      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: build

      - name: Deploy to GitHub Pages
        uses: actions/deploy-pages@v4
```

### Repository Configuration
- Enable GitHub Pages in repository settings: **Settings → Pages → Source: GitHub Actions**
- Base URL: Configure `baseUrl` in `docusaurus.config.ts` to match repository name (e.g., `/BoniusAI/`)

---

## 7. Search: Algolia DocSearch

### Decision
Use **Algolia DocSearch** for production search functionality.

### Rationale
- **Relevance**: Better search results than local search (typo tolerance, ranking)
- **External Indexing**: Algolia crawls site automatically, no build-time indexing overhead
- **Free Tier**: Free for open-source documentation projects
- **Docusaurus Integration**: First-class support via `@docusaurus/preset-classic`

### Configuration
Apply for Algolia DocSearch program: https://docsearch.algolia.com/apply/

Add to `docusaurus.config.ts`:
```ts
algolia: {
  appId: 'YOUR_APP_ID',
  apiKey: 'YOUR_SEARCH_API_KEY',
  indexName: 'YOUR_INDEX_NAME',
  contextualSearch: true,
},
```

### Fallback: Local Search
For development or if Algolia unavailable, use `@docusaurus/plugin-search-local`:
```bash
npm install @docusaurus/plugin-search-local
```

---

## 8. Content Structure: 4 Modules

### Decision
Organize documentation into **4 hierarchical modules** under `docs/` directory.

### Module Breakdown
1. **Module 1: Introduction to AI-Driven Development**
   - Overview of AI tools in book writing
   - Benefits and use cases
   - Spec-Driven Development principles

2. **Module 2: Spec-Kit Plus Fundamentals**
   - Installing and configuring Spec-Kit Plus
   - Template structure and usage
   - Writing effective specifications

3. **Module 3: Integrating Claude Code for Book Writing**
   - Setting up Claude Code CLI
   - Content creation workflows
   - Embedding code snippets and examples
   - Interactive components (accordions, tabs)

4. **Module 4: Deployment and Best Practices**
   - Building and testing documentation sites
   - Deploying to GitHub Pages
   - SEO optimization
   - Future enhancements (RAG chatbot placeholder)

### File Structure
```text
docs/
├── intro.md                          # Home page
├── module-1-introduction/
│   ├── index.md
│   ├── ai-in-book-writing.md
│   ├── benefits.md
│   └── spec-driven-principles.md
├── module-2-setup/
│   ├── index.md
│   ├── installing-speckit.md
│   ├── configuration.md
│   └── templates.md
├── module-3-content-creation/
│   ├── index.md
│   ├── claude-code-setup.md
│   ├── workflows.md
│   ├── code-snippets.md
│   └── interactive-components.md
└── module-4-deployment/
    ├── index.md
    ├── building-testing.md
    ├── github-pages-deployment.md
    ├── seo-optimization.md
    └── future-rag-chatbot.md
```

---

## 9. Interactive Components

### Decision
Use custom React components for interactive elements, embedded in MDX content.

### Components to Build
1. **Accordion**: Expandable/collapsible sections for long content
2. **Tabs**: Tabbed content for code examples, comparisons
3. **Code Playground**: Interactive code editor (future enhancement)
4. **Callout Boxes**: Tips, warnings, notes with custom styling
5. **Video Embeds**: YouTube/Vimeo embed wrapper

### Implementation Strategy
- Place components in `src/components/` directory
- Import in MDX files:
  ```mdx
  import Accordion from '@site/src/components/Accordion';

  <Accordion title="Click to expand">
    Hidden content here
  </Accordion>
  ```
- Use Tailwind CSS for styling
- Ensure accessibility (ARIA labels, keyboard navigation)

---

## 10. Performance Optimization

### Decisions
- **Code Splitting**: Docusaurus automatically splits code by route
- **Image Optimization**: Use `@docusaurus/plugin-ideal-image` for responsive images
  ```bash
  npm install @docusaurus/plugin-ideal-image
  ```
- **Lazy Loading**: Use React `lazy()` for heavy components
- **Prefetching**: Docusaurus prefetches links on hover for faster navigation
- **Bundle Analysis**: Run `npm run build -- --bundle-analyzer` to identify large dependencies

### Performance Targets (Constitution Principle IV)
- Lighthouse Performance: 90+
- Lighthouse Accessibility: 95+
- Lighthouse SEO: 100
- Lighthouse Best Practices: 90+
- Page Load Time: <2 seconds on 3G
- JavaScript Bundle: <300KB initial load

---

## 11. Testing Strategy

### Unit Tests
- **Framework**: Jest + React Testing Library (built into Docusaurus)
- **Coverage Target**: 80% minimum (Constitution Principle II)
- **Scope**: Test custom React components (Accordion, Tabs, Callout, etc.)

### Integration Tests
- **Scope**: Navigation, search, theme switching, responsive behavior
- **Tools**: Jest + React Testing Library

### End-to-End Tests
- **Framework**: Playwright (not included by default, must add)
- **Critical Paths**:
  - User navigates from home to Module 3 subsection
  - User searches for "Claude Code" and clicks result
  - User toggles dark mode and verifies contrast
  - User views site on mobile viewport and uses hamburger menu

### Accessibility Tests
- **Tool**: axe-core (via `@axe-core/playwright` or `jest-axe`)
- **Scope**: All pages must pass WCAG 2.1 Level AA checks

### CI Integration
Add to GitHub Actions workflow:
```yaml
- name: Run tests
  run: npm test -- --coverage --coverageThreshold='{"global":{"branches":80,"functions":80,"lines":80,"statements":80}}'
```

---

## 12. RAG Chatbot Placeholder (Future)

### Decision
Create **placeholder structure** for future RAG chatbot integration without implementing the chatbot itself.

### Placeholder Components
1. **Page**: `docs/module-4-deployment/future-rag-chatbot.md` explaining planned feature
2. **UI Element**: Floating button (disabled) with tooltip: "Coming soon"
3. **DOM Structure**: Designated `<div id="chatbot-container">` in layout for future injection
4. **Context Menu**: Right-click on text shows "Ask AI about this" (disabled)

### Architecture Considerations
- **API Readiness**: Design component to accept `onQuery(text: string)` callback for future API integration
- **State Management**: Use React Context or Zustand for chatbot state (conversation history, open/closed state)
- **Positioning**: Sticky/fixed positioning to avoid layout shifts when activated

---

## 13. Security & Compliance

### Decisions
- **Dependency Audits**: Run `npm audit` in CI pipeline, fail on high/critical vulnerabilities
- **No Hardcoded Secrets**: Use GitHub Secrets for Algolia API keys in deployment workflow
- **Content Security Policy**: Configure CSP headers via `docusaurus.config.ts`:
  ```ts
  headTags: [
    {
      tagName: 'meta',
      attributes: {
        'http-equiv': 'Content-Security-Policy',
        content: "default-src 'self'; script-src 'self' 'unsafe-inline' https://cdn.algolia.com;",
      },
    },
  ],
  ```
- **Open Source Files**: Add LICENSE (MIT), CODE_OF_CONDUCT.md, CONTRIBUTING.md, SECURITY.md

---

## 14. Development Workflow

### Local Development
```bash
npm install          # Install dependencies
npm start            # Start dev server at http://localhost:3000
npm run build        # Build static site to build/
npm run serve        # Serve built site for testing
```

### Pre-Commit Hooks
- **Tool**: Husky + lint-staged
- **Actions**:
  - Run ESLint on staged `.ts/.tsx/.js/.jsx` files
  - Run Prettier on all staged files
  - Run type checking: `tsc --noEmit`

Install:
```bash
npm install -D husky lint-staged
npx husky init
```

Configure `.husky/pre-commit`:
```bash
#!/bin/sh
npx lint-staged
```

Configure `package.json`:
```json
"lint-staged": {
  "*.{ts,tsx,js,jsx}": ["eslint --fix", "prettier --write"],
  "*.{md,mdx,json,css}": ["prettier --write"]
}
```

---

## 15. Accessibility Compliance

### Requirements (Constitution Principle I)
- **WCAG 2.1 Level AA**: All pages must comply
- **Semantic HTML**: Use appropriate heading hierarchy, landmarks, lists
- **ARIA Labels**: Add labels to interactive elements without visible text
- **Keyboard Navigation**: All interactive elements must be keyboard-accessible
- **Screen Reader Testing**: Test with NVDA (Windows), VoiceOver (macOS)

### Audit Tools
- **Automated**: axe DevTools, Lighthouse Accessibility audit
- **Manual**: Keyboard-only navigation testing, screen reader testing

---

## 16. SEO Optimization

### Decisions
- **Meta Tags**: Configure per-page via frontmatter in MDX:
  ```mdx
  ---
  title: Page Title
  description: Page description for search results
  keywords: [keyword1, keyword2]
  ---
  ```
- **Sitemap**: Generated automatically by `@docusaurus/plugin-sitemap`
- **Robots.txt**: Create `static/robots.txt`:
  ```
  User-agent: *
  Disallow:
  Sitemap: https://yourdomain.com/sitemap.xml
  ```
- **Open Graph Tags**: Configure in `docusaurus.config.ts`:
  ```ts
  metadata: [
    {property: 'og:image', content: 'https://yourdomain.com/img/social-card.png'},
  ],
  ```

---

## 17. Monorepo Structure

### Decision
Use **single repository** structure (not a monorepo) for initial version.

### Rationale
- **Simplicity**: Single project, single build, single deployment
- **Constitution Compliance**: Avoid complexity without justification
- **Future Flexibility**: Can migrate to monorepo (Turborepo, Nx) if backend API or additional projects added later

### Directory Structure
```text
BoniusAI/
├── .github/
│   └── workflows/
│       └── deploy.yml           # CI/CD workflow
├── .specify/                     # Spec-Kit Plus templates and scripts
├── docs/                         # Documentation content (MDX)
│   ├── module-1-introduction/
│   ├── module-2-setup/
│   ├── module-3-content-creation/
│   └── module-4-deployment/
├── src/
│   ├── components/               # Custom React components
│   ├── css/
│   │   └── custom.css            # Tailwind imports + custom styles
│   └── pages/                    # Custom pages (home, 404)
├── static/                       # Static assets (images, robots.txt)
├── docusaurus.config.ts          # Main configuration
├── sidebars.ts                   # Sidebar navigation structure
├── tailwind.config.js            # Tailwind configuration
├── tsconfig.json                 # TypeScript configuration
├── package.json
└── README.md
```

---

## 18. Swizzling Strategy

### Decision
Use **safe swizzling** for Docusaurus theme customization (avoid ejecting entire theme).

### Rationale
- **Maintainability**: Easier to upgrade Docusaurus versions
- **Targeted Overrides**: Override only specific components (footer, navbar, logo)
- **Constitution Alignment**: Minimize complexity

### Safe Swizzle Examples
- **Footer**: `npm run swizzle @docusaurus/theme-classic Footer -- --wrap` (wrap to add custom content)
- **Navbar**: `npm run swizzle @docusaurus/theme-classic Navbar -- --wrap` (add custom buttons)
- **Search Bar**: Customize Algolia search appearance

---

## 19. Unknowns Resolved

All `NEEDS CLARIFICATION` items from Technical Context have been resolved:

| Unknown | Resolution |
|---------|-----------|
| Primary Dependencies | Docusaurus 3.x, Tailwind CSS, TypeScript, React 18 |
| Testing Framework | Jest, React Testing Library, Playwright (e2e) |
| Performance Goals | Lighthouse 90+, <2s load time, <300KB bundle |
| Constraints | Static export (no server runtime), WCAG 2.1 AA, 80% test coverage |
| Scale/Scope | 4 modules, ~20-30 pages, <50 custom components |

---

## 20. Follow-Up Actions

### Immediate (Phase 1: Design)
- [ ] Create `data-model.md` defining content entities (Module, Page, NavigationItem, etc.)
- [ ] Generate API contracts (configuration schemas, component prop types) in `contracts/`
- [ ] Write `quickstart.md` with setup instructions

### Future Enhancements (Post-MVP)
- [ ] RAG chatbot integration (API + UI)
- [ ] Content versioning (Docusaurus versioning plugin)
- [ ] Multilingual support (i18n)
- [ ] Analytics dashboard integration
- [ ] Offline PWA support
- [ ] Code playground with live execution

---

**Status**: Phase 0 Complete ✅
**Next Phase**: Phase 1 - Data Model & Contracts
