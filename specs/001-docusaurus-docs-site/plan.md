# Implementation Plan: Docusaurus Documentation Site

**Branch**: `001-docusaurus-docs-site` | **Date**: 2025-12-29 | **Spec**: [spec.md](./spec.md)

**Input**: Build a comprehensive documentation website using Docusaurus and Tailwind CSS for AI/Spec-Driven Development content, structured with 4 main modules and deployed to GitHub Pages.

---

## Summary

This implementation plan details the architecture for a static documentation site built with Docusaurus 3.x, styled with Tailwind CSS, and optimized for performance, accessibility, and SEO. The site will serve as an interactive book on AI-driven development methodologies, featuring 4 hierarchical content modules, search functionality, dark mode, responsive design, and placeholders for future RAG chatbot integration. Deployment is automated via GitHub Actions to GitHub Pages.

**Core Technologies**: Docusaurus 3.x, React 18, TypeScript, Tailwind CSS, MDX, Algolia DocSearch
**Deployment**: GitHub Pages via GitHub Actions
**Architecture Pattern**: Static Site Generation (SSG) with client-side hydration

---

## Technical Context

**Language/Version**: TypeScript 5.x + JavaScript ES2022 (React 18 components)
**Primary Dependencies**:
- Docusaurus 3.5.2 (`@docusaurus/core`, `@docusaurus/preset-classic`)
- Tailwind CSS 3.x (`tailwindcss`, `docusaurus-plugin-tailwindcss`)
- React 18.x (bundled with Docusaurus)
- MDX 3.x (markdown + JSX)

**Storage**: Filesystem-based (no database)
- Content: `.md` and `.mdx` files in `docs/` directory
- Configuration: TypeScript/JavaScript config files
- Assets: Static files in `static/` directory

**Testing**:
- Unit Tests: Jest 29.x + React Testing Library
- E2E Tests: Playwright (to be configured)
- Accessibility: axe-core via `@axe-core/playwright`
- Linting: ESLint 8.x + Prettier 3.x

**Target Platform**: Static web (GitHub Pages)
- Build Output: Static HTML/CSS/JS
- Runtime: Browser-only (no server-side runtime)
- Browsers: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+

**Project Type**: Web (static documentation site)

**Performance Goals**:
- Lighthouse Performance: 90+
- Lighthouse Accessibility: 95+
- Lighthouse SEO: 100
- Lighthouse Best Practices: 90+
- Page Load Time: <2 seconds on 3G
- JavaScript Bundle: <300KB initial load
- Build Time: <5 minutes

**Constraints**:
- Static export only (no server-side runtime initially)
- WCAG 2.1 Level AA compliance mandatory
- 80% minimum test coverage
- Must support mobile (320px+), tablet (768px+), desktop (1024px+)
- All content must be indexable by search engines

**Scale/Scope**:
- 4 main modules with 5-8 pages each (~25-30 total pages)
- <50 custom React components
- Expected traffic: 1K-10K monthly visitors
- Content growth: ~10-20 new pages per quarter

---

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-checked after Phase 1 design.*

### Quality Gates from Constitution

| Principle | Gate | Status | Notes |
|-----------|------|--------|-------|
| **I. Code Quality** | TypeScript for components + ESLint/Prettier enforced | ✅ PASS | TypeScript mandatory for all React components |
| **I. Code Quality** | Component reusability and DRY principles | ✅ PASS | Shared components in `src/components/` |
| **I. Code Quality** | WCAG 2.1 Level AA compliance | ✅ PASS | Accessibility testing with axe-core |
| **II. Testing** | 80% minimum code coverage | ✅ PASS | Jest coverage threshold configured |
| **II. Testing** | Unit + integration + e2e tests | ✅ PASS | Jest + Playwright planned |
| **III. UX Consistency** | Responsive design (320px-2560px) | ✅ PASS | Tailwind responsive utilities |
| **III. UX Consistency** | Dark mode with WCAG contrast | ✅ PASS | Docusaurus dark mode + Tailwind variants |
| **III. UX Consistency** | <3 clicks to any content | ✅ PASS | Flat hierarchy (4 modules with subsections) |
| **IV. Performance** | Lighthouse 90+ all categories | ✅ PASS | SSG ensures optimal performance |
| **IV. Performance** | Build time <5 minutes | ✅ PASS | Docusaurus build optimized for speed |
| **V. Documentation** | 4 core modules structure | ✅ PASS | Modules defined in spec |
| **V. Documentation** | Progressive disclosure | ✅ PASS | Sidebar navigation + breadcrumbs |
| **VI. Security** | npm audit on every build | ✅ PASS | CI pipeline includes audit step |
| **VI. Security** | No hardcoded secrets | ✅ PASS | GitHub Secrets for deployment |
| **VII. Integration** | RAG chatbot placeholder | ✅ PASS | Placeholder page + UI structure |
| **VII. Integration** | API-ready architecture | ✅ PASS | Component abstraction for future APIs |
| **VIII. Tech Stack** | Docusaurus 3.x core | ✅ PASS | Latest stable version |
| **VIII. Tech Stack** | Tailwind CSS styling | ✅ PASS | Integrated via plugin |
| **VIII. Tech Stack** | Minimal dependencies | ✅ PASS | Only essential plugins used |

**Violations**: None. All constitution principles satisfied.

**Re-evaluation Post-Design**: ✅ PASS (no changes to gates after Phase 1)

---

## Project Structure

### Documentation (this feature)

```text
specs/001-docusaurus-docs-site/
├── spec.md                  # Feature requirements
├── plan.md                  # This file (architecture plan)
├── research.md              # Phase 0: Technical decisions and alternatives
├── data-model.md            # Phase 1: Entity definitions and relationships
├── quickstart.md            # Phase 1: Developer setup guide
├── contracts/               # Phase 1: TypeScript interfaces and JSON schemas
│   ├── entities.ts          # Core type definitions
│   ├── docusaurus-config.schema.json
│   ├── page-frontmatter.schema.json
│   └── README.md            # Contract usage guide
└── tasks.md                 # Phase 2: Implementation tasks (created by /sp.tasks)
```

### Source Code (repository root)

```text
BoniusAI/
├── .github/
│   └── workflows/
│       ├── deploy.yml                # GitHub Actions deployment to Pages
│       └── ci.yml                    # CI pipeline (tests, linting, audit)
├── .specify/
│   ├── memory/
│   │   └── constitution.md           # Project principles
│   ├── scripts/
│   │   ├── bash/
│   │   └── powershell/
│   └── templates/                    # Spec-Kit Plus templates
├── docs/                             # Documentation content (MDX)
│   ├── intro.md                      # Home page
│   ├── module-1-introduction/        # Module 1: AI in Book Writing
│   │   ├── index.md
│   │   ├── ai-in-book-writing.md
│   │   ├── benefits.md
│   │   └── spec-driven-principles.md
│   ├── module-2-setup/               # Module 2: Spec-Kit Plus Fundamentals
│   │   ├── index.md
│   │   ├── installing-speckit.md
│   │   ├── configuration.md
│   │   └── templates.md
│   ├── module-3-content-creation/    # Module 3: Claude Code Integration
│   │   ├── index.md
│   │   ├── claude-code-setup.md
│   │   ├── workflows.md
│   │   ├── code-snippets.md
│   │   └── interactive-components.md
│   └── module-4-deployment/          # Module 4: Deployment & Best Practices
│       ├── index.md
│       ├── building-testing.md
│       ├── github-pages-deployment.md
│       ├── seo-optimization.md
│       └── future-rag-chatbot.md
├── src/
│   ├── components/                   # Custom React components
│   │   ├── Accordion.tsx
│   │   ├── Tabs.tsx
│   │   ├── Callout.tsx
│   │   ├── CodeBlock.tsx
│   │   └── VideoEmbed.tsx
│   ├── css/
│   │   └── custom.css                # Tailwind imports + overrides
│   ├── pages/                        # Custom standalone pages
│   │   ├── index.tsx                 # Home page (redirects to docs)
│   │   └── 404.tsx                   # Custom 404 page
│   └── theme/                        # Swizzled Docusaurus theme components
│       ├── Footer/
│       └── Navbar/
├── static/                           # Static assets
│   ├── img/
│   │   ├── logo.svg
│   │   ├── favicon.ico
│   │   └── social-cards/             # Open Graph images
│   └── robots.txt
├── tests/
│   ├── unit/                         # Jest unit tests
│   │   └── components/
│   ├── integration/                  # Integration tests
│   └── e2e/                          # Playwright e2e tests
│       └── navigation.spec.ts
├── .eslintrc.js                      # ESLint config
├── .prettierrc                       # Prettier config
├── docusaurus.config.ts              # Main Docusaurus config
├── sidebars.ts                       # Sidebar navigation structure
├── tailwind.config.js                # Tailwind CSS config
├── tsconfig.json                     # TypeScript config
├── jest.config.js                    # Jest test config
├── playwright.config.ts              # Playwright e2e config
├── package.json
└── README.md
```

**Structure Decision**: Single web project (not monorepo). Static site with docs content in `docs/`, custom components in `src/components/`, and configuration at root level. This aligns with Docusaurus conventions and constitution's simplicity principle (no unnecessary complexity).

---

## Complexity Tracking

**No violations**. All constitution gates passed without justification needed.

---

## Phase 0: Research & Technical Decisions

**Status**: ✅ Complete

**Artifacts**: `research.md`

### Key Decisions Made

1. **Framework**: Docusaurus 3.x chosen over VitePress, Gatsby, Next.js
   - **Rationale**: Documentation-first, React-based, MDX support, active community

2. **Styling**: Tailwind CSS via `docusaurus-plugin-tailwindcss`
   - **Rationale**: Utility-first, rapid prototyping, easy dark mode, minimal bundle size

3. **Language**: TypeScript for all components and configuration
   - **Rationale**: Constitution requirement, type safety, better DX

4. **Search**: Algolia DocSearch (production) + local search fallback
   - **Rationale**: Better relevance, free for OSS, external indexing

5. **Deployment**: GitHub Actions → GitHub Pages
   - **Rationale**: Free hosting, native CI/CD, automated deployments

6. **Testing**: Jest + React Testing Library + Playwright
   - **Rationale**: Standard React testing stack, Docusaurus compatibility

7. **Package Manager**: npm (not Yarn)
   - **Rationale**: Universal availability, GitHub Actions compatibility

8. **Performance**: Static Site Generation (SSG) + code splitting
   - **Rationale**: Optimal load times, SEO benefits, meets Lighthouse targets

See `research.md` for detailed alternatives considered and rationale for each decision.

---

## Phase 1: Design & Contracts

**Status**: ✅ Complete

**Artifacts**: `data-model.md`, `contracts/`, `quickstart.md`

### Data Model Summary

| Entity | Description | Persistence | Key Relationships |
|--------|-------------|-------------|-------------------|
| `Module` | Top-level doc section (1 of 4) | Filesystem (directory) | Has Many `Page` |
| `Page` | Individual doc page | Filesystem (.md/.mdx) | Belongs To `Module`, Has One `Metadata` |
| `NavigationItem` | Sidebar link | Config (sidebars.ts) | Tree structure (nested) |
| `ThemePreference` | User's color theme | localStorage | Standalone |
| `SearchIndex` | Indexed content | Algolia (external) | References `Page` |
| `InteractiveComponent` | Reusable UI widget | React component (.tsx) | Embedded in `Page` |
| `SiteConfiguration` | Global settings | Config (docusaurus.config.ts) | Has One `ThemeConfig` |
| `Metadata` | SEO data | Frontmatter (YAML) | Belongs To `Page` |

**Key Validations**:
- Module: Unique ID, position 1-4, min 1 page
- Page: Unique title within module, valid MDX syntax
- NavigationItem: Max 3 nesting levels
- Metadata: Title 50-60 chars, description 150-160 chars

See `data-model.md` for full entity definitions, validation rules, and state transitions.

### API Contracts Summary

**TypeScript Interfaces** (`contracts/entities.ts`):
- 30+ interfaces covering all entities and component props
- Full type safety for Docusaurus config, page frontmatter, navigation structure
- Future-ready types for RAG chatbot integration

**JSON Schemas**:
- `docusaurus-config.schema.json`: Validates main configuration file
- `page-frontmatter.schema.json`: Validates MDX frontmatter YAML

**Usage**: Import types in components/config, use schemas for IDE validation and CI checks.

### Quickstart Guide

`quickstart.md` provides:
- Prerequisites checklist (Node.js, npm, Git)
- 5-minute quick start (clone → install → run)
- Project structure walkthrough
- Development workflow (creating pages, using components)
- Build and deployment instructions
- Troubleshooting common issues

---

## Architecture Decisions

### 1. Static Site Generation (SSG)

**Decision**: Use Docusaurus SSG to pre-render all pages at build time.

**Rationale**:
- **Performance**: Pre-rendered HTML loads instantly, no client-side rendering delay
- **SEO**: Crawlers can index content immediately without executing JavaScript
- **Cost**: No server runtime = free hosting on GitHub Pages
- **Constitution**: Meets performance budget (<2s load time, Lighthouse 90+)

**Trade-offs**:
- ❌ No server-side dynamic content (acceptable - content is static documentation)
- ✅ Future RAG chatbot will use client-side API calls (doesn't require SSR)

### 2. Tailwind CSS Integration

**Decision**: Integrate Tailwind CSS via `docusaurus-plugin-tailwindcss` plugin.

**Rationale**:
- **Rapid Development**: Utility classes speed up styling vs. writing custom CSS
- **Consistency**: Design tokens (colors, spacing) enforced via config
- **Dark Mode**: First-class support with `dark:` variant classes
- **Performance**: JIT mode generates only used classes (minimal bundle size)

**Implementation**:
```javascript
// tailwind.config.js
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}', './docs/**/*.{md,mdx}'],
  darkMode: ['class', '[data-theme="dark"]'], // Docusaurus uses data-theme
  theme: {
    extend: {
      colors: {
        primary: '#007bff',
        secondary: '#6c757d',
      },
    },
  },
};
```

**Trade-offs**:
- ❌ Slight learning curve for utility-first CSS (mitigated by team familiarity)
- ✅ Faster than writing custom CSS, easier to maintain

### 3. Content Structure: 4 Modules

**Decision**: Organize documentation into 4 hierarchical modules under `docs/` directory.

**Module Breakdown**:
1. **Module 1: Introduction to AI-Driven Development** (5-7 pages)
   - Overview, benefits, spec-driven principles

2. **Module 2: Spec-Kit Plus Fundamentals** (6-8 pages)
   - Installation, configuration, templates, workflows

3. **Module 3: Integrating Claude Code for Book Writing** (7-10 pages)
   - Setup, content creation, code snippets, interactive components

4. **Module 4: Deployment and Best Practices** (5-7 pages)
   - Building, testing, GitHub Pages, SEO, RAG chatbot placeholder

**Rationale**:
- **Progressive Disclosure**: Users learn fundamentals before advanced topics
- **Discoverability**: Clear categories help users find relevant content quickly
- **Constitution**: Meets requirement for logical structure and <3 clicks to any page

**Trade-offs**:
- ❌ Rigid structure may not suit all content types (acceptable - documentation fits well)
- ✅ Clear hierarchy improves navigation and UX

### 4. Search: Algolia DocSearch

**Decision**: Use Algolia DocSearch for production, with local search fallback for development.

**Rationale**:
- **Relevance**: Algolia provides typo tolerance, ranking, faceting beyond local search
- **External Indexing**: No build-time indexing overhead (Algolia crawls site)
- **Free Tier**: Free for open-source documentation projects
- **Constitution**: Meets search performance requirement (<1s for 95% of queries)

**Implementation**:
```typescript
// docusaurus.config.ts
algolia: {
  appId: 'YOUR_APP_ID',
  apiKey: 'YOUR_SEARCH_API_KEY',
  indexName: 'YOUR_INDEX_NAME',
  contextualSearch: true,
},
```

**Fallback**: `@docusaurus/plugin-search-local` for development if Algolia unavailable.

**Trade-offs**:
- ❌ Requires Algolia account and API key (free but needs setup)
- ✅ Superior search quality vs. local search

### 5. Deployment: GitHub Actions → GitHub Pages

**Decision**: Automate deployment via GitHub Actions workflow on push to `main`.

**Rationale**:
- **Automation**: No manual deployment steps = faster releases
- **CI Integration**: Run tests, linting, security audit before deploy
- **Rollback**: GitHub Pages history allows reverting to previous versions
- **Cost**: Free for public repositories

**Workflow** (`.github/workflows/deploy.yml`):
```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'npm'
      - run: npm ci
      - run: npm test -- --coverage
      - run: npm audit --audit-level=high
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: build
      - uses: actions/deploy-pages@v4
```

**Trade-offs**:
- ❌ Requires GitHub Actions minutes (free tier: 2000 min/month, sufficient)
- ✅ Fully automated, no external CI service needed

### 6. Interactive Components Architecture

**Decision**: Build custom React components for interactive elements (accordions, tabs, callouts).

**Component Inventory**:
| Component | Purpose | Props | Accessibility |
|-----------|---------|-------|---------------|
| `Accordion` | Expandable sections | `title`, `defaultOpen`, `children` | ARIA expanded state, keyboard nav |
| `Tabs` | Tabbed content | `items`, `defaultValue`, `groupId` | ARIA tabs pattern, keyboard nav |
| `Callout` | Styled callout boxes | `type`, `title`, `children` | Semantic `<aside>` + ARIA role |
| `CodeBlock` | Syntax-highlighted code | `language`, `title`, `showLineNumbers` | Copy button, screen reader labels |
| `VideoEmbed` | YouTube/Vimeo embeds | `src`, `title`, `width`, `height` | Iframe title for accessibility |

**Implementation Strategy**:
- Place components in `src/components/`
- Style with Tailwind CSS (dark mode variants included)
- Import in MDX: `import Accordion from '@site/src/components/Accordion';`
- Ensure WCAG 2.1 AA compliance (keyboard nav, ARIA labels, focus management)

**Trade-offs**:
- ❌ More development time vs. using third-party component libraries
- ✅ Full control over styling, accessibility, performance

### 7. RAG Chatbot Placeholder

**Decision**: Create placeholder structure for future RAG chatbot without implementing the chatbot itself.

**Placeholder Components**:
1. **Page**: `docs/module-4-deployment/future-rag-chatbot.md` explaining planned feature
2. **UI Element**: Floating button (disabled) in footer with tooltip: "Coming soon"
3. **DOM Structure**: `<div id="chatbot-container">` in swizzled theme layout
4. **Context Menu**: Right-click on text shows "Ask AI about this" (disabled)

**Architecture Considerations**:
- **API Readiness**: Component designed to accept `onQuery(text: string)` callback
- **State Management**: React Context provider ready for conversation state
- **Positioning**: Sticky/fixed positioning to avoid layout shifts

**Rationale**:
- **Constitution**: Principle VII requires integration readiness
- **Future-Proofing**: Minimal refactoring needed when chatbot API is ready
- **User Expectation**: Clear messaging that feature is planned

**Trade-offs**:
- ❌ Placeholder doesn't provide immediate value (acceptable - future enhancement)
- ✅ Demonstrates roadmap and reduces future refactoring

---

## Non-Functional Requirements

### Performance Budget

| Metric | Target | Measurement | Enforcement |
|--------|--------|-------------|-------------|
| Lighthouse Performance | 90+ | CI pipeline | Fail build if <90 |
| Lighthouse Accessibility | 95+ | CI pipeline | Fail build if <95 |
| Lighthouse SEO | 100 | CI pipeline | Fail build if <100 |
| Lighthouse Best Practices | 90+ | CI pipeline | Fail build if <90 |
| Page Load Time (3G) | <2s | WebPageTest | Manual testing |
| JavaScript Bundle (initial) | <300KB | Webpack analyzer | Code review |
| Build Time | <5min | GitHub Actions | Alert if >5min |
| Test Coverage | 80%+ | Jest | Fail CI if <80% |

### Accessibility Requirements

**WCAG 2.1 Level AA Compliance** (Constitution Principle I):
- ✅ Semantic HTML (`<nav>`, `<main>`, `<article>`, `<aside>`)
- ✅ ARIA labels for interactive elements without visible text
- ✅ Keyboard navigation (Tab, Enter, Escape, Arrow keys)
- ✅ Focus indicators visible on all interactive elements
- ✅ Color contrast ratios: 4.5:1 for text, 3:1 for UI components
- ✅ Screen reader testing: NVDA (Windows), VoiceOver (macOS)

**Audit Tools**:
- Automated: axe DevTools, Lighthouse Accessibility audit
- Manual: Keyboard-only navigation, screen reader testing

### SEO Optimization

**On-Page SEO**:
- Meta tags: Title (50-60 chars), description (150-160 chars), keywords
- Open Graph tags for social sharing (og:title, og:description, og:image)
- Twitter Card metadata
- Canonical URLs to prevent duplicate content
- Structured data (JSON-LD) for rich snippets (future enhancement)

**Technical SEO**:
- Sitemap: Auto-generated by `@docusaurus/plugin-sitemap`
- Robots.txt: Allow all crawlers, link to sitemap
- Fast load times (<2s) for better rankings
- Mobile-friendly (responsive design)
- HTTPS (enforced by GitHub Pages)

### Security

**Dependency Management** (Constitution Principle VI):
- `npm audit` runs in CI pipeline
- Fail build on high/critical vulnerabilities
- Dependabot enabled for automated security updates

**Secrets Management**:
- Algolia API keys stored in GitHub Secrets (not committed to repo)
- No hardcoded credentials in code or config

**Content Security Policy (CSP)**:
```typescript
// docusaurus.config.ts
headTags: [
  {
    tagName: 'meta',
    attributes: {
      'http-equiv': 'Content-Security-Policy',
      content: "default-src 'self'; script-src 'self' 'unsafe-inline' https://cdn.algolia.com; style-src 'self' 'unsafe-inline';",
    },
  },
],
```

---

## Testing Strategy

### Unit Tests (Jest + React Testing Library)

**Scope**: Custom React components

**Coverage Target**: 80% minimum (Constitution Principle II)

**Example Test** (`tests/unit/components/Accordion.test.tsx`):
```typescript
import { render, screen, fireEvent } from '@testing-library/react';
import Accordion from '@site/src/components/Accordion';

test('Accordion expands when clicked', () => {
  render(<Accordion title="Test Title">Content</Accordion>);

  const button = screen.getByRole('button', { name: /test title/i });
  expect(button).toHaveAttribute('aria-expanded', 'false');

  fireEvent.click(button);
  expect(button).toHaveAttribute('aria-expanded', 'true');
  expect(screen.getByText('Content')).toBeVisible();
});
```

### Integration Tests

**Scope**: Navigation, search, theme switching, responsive behavior

**Example Test**:
```typescript
test('User can navigate from home to Module 3 page', () => {
  // Simulates clicking through sidebar navigation
});
```

### End-to-End Tests (Playwright)

**Critical User Journeys**:
1. User navigates from home → Module 3 → specific subsection
2. User searches for "Claude Code" → clicks result → views page
3. User toggles dark mode → verifies contrast and theme persistence
4. User views site on mobile (375px) → uses hamburger menu → navigates

**Example Test** (`tests/e2e/navigation.spec.ts`):
```typescript
import { test, expect } from '@playwright/test';

test('User navigates to Module 3 and uses search', async ({ page }) => {
  await page.goto('/');
  await page.click('text=Module 3');
  await expect(page).toHaveURL(/module-3/);

  await page.fill('[placeholder="Search"]', 'Claude Code');
  await page.press('[placeholder="Search"]', 'Enter');
  await expect(page.locator('.search-results')).toBeVisible();
});
```

### Accessibility Tests (axe-core)

**Automated Audits**:
```typescript
import { test, expect } from '@playwright/test';
import { injectAxe, checkA11y } from 'axe-playwright';

test('Home page has no accessibility violations', async ({ page }) => {
  await page.goto('/');
  await injectAxe(page);
  await checkA11y(page);
});
```

### CI Pipeline Tests

**GitHub Actions Workflow** (`.github/workflows/ci.yml`):
```yaml
name: CI

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'npm'
      - run: npm ci
      - run: npm run lint
      - run: npm test -- --coverage --coverageThreshold='{"global":{"branches":80,"functions":80,"lines":80,"statements":80}}'
      - run: npm audit --audit-level=high
      - run: npm run build
      - run: npx playwright install
      - run: npm run test:e2e
```

---

## Deployment Architecture

### Build Process

```
[Source Code] → [Docusaurus Build] → [Static HTML/CSS/JS] → [GitHub Pages]
     ↓               ↓                      ↓
  docs/*.mdx    Webpack bundling      build/ directory
  src/          MDX → React → HTML    Optimized assets
  static/       Code splitting        Sitemap generated
```

**Build Command**: `npm run build`

**Output**: `build/` directory containing:
- Pre-rendered HTML files for all pages
- Bundled JavaScript chunks (code-split by route)
- Optimized CSS (Tailwind purged of unused classes)
- Static assets (images, fonts, robots.txt)
- Sitemap.xml

### Deployment Workflow

```
[Developer] → [Push to main] → [GitHub Actions] → [Build] → [Deploy to gh-pages] → [GitHub Pages]
                                      ↓
                              [Run Tests + Audit]
                                      ↓
                              [Fail if errors]
```

**Deployment Steps** (automated in `.github/workflows/deploy.yml`):
1. Checkout code
2. Setup Node.js 20
3. Install dependencies (`npm ci`)
4. Run tests and coverage checks
5. Run security audit (`npm audit`)
6. Build site (`npm run build`)
7. Upload build artifacts
8. Deploy to GitHub Pages

**Deployment Time**: 3-5 minutes typical

**Rollback**: Revert commit in `main` branch, trigger re-deploy via push

---

## Risk Analysis

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| **Algolia Search Setup Delay** | Medium | Medium | Use local search plugin as temporary fallback |
| **Tailwind CSS Learning Curve** | Low | Low | Team has prior experience; extensive docs available |
| **GitHub Pages Outage** | Low | High | Document fallback: Netlify or Vercel deployment |
| **Build Time Exceeds 5 Min** | Low | Medium | Optimize bundle, disable non-essential plugins |
| **Accessibility Violations** | Medium | High | Automate axe-core tests in CI; manual testing with screen readers |
| **Content Migration Complexity** | Low | Low | Content is new (not migrating from existing system) |
| **Mobile Performance Issues** | Low | Medium | Test on real devices; use Lighthouse mobile audit |

**Highest Priority Risks**:
1. **Accessibility violations** → Mitigate with automated tests + manual audits
2. **Algolia setup delay** → Mitigate with local search fallback

---

## Implementation Phases (for /sp.tasks)

### Phase 1: Project Setup & Configuration
- Initialize Docusaurus project
- Install and configure Tailwind CSS
- Set up TypeScript
- Configure ESLint, Prettier, Husky
- Set up GitHub Actions workflows (CI + deployment)

### Phase 2: Content Structure & Navigation
- Create 4 module directories under `docs/`
- Write initial index pages for each module
- Configure sidebar navigation in `sidebars.ts`
- Customize navbar and footer

### Phase 3: Custom Components
- Build `Accordion`, `Tabs`, `Callout`, `CodeBlock`, `VideoEmbed` components
- Add Tailwind styling with dark mode variants
- Ensure WCAG 2.1 AA compliance (ARIA labels, keyboard nav)
- Write unit tests for each component

### Phase 4: Content Population
- Author content for Module 1 (Introduction)
- Author content for Module 2 (Setup)
- Author content for Module 3 (Content Creation)
- Author content for Module 4 (Deployment + RAG placeholder)
- Add code examples, diagrams, callouts

### Phase 5: Search & SEO
- Apply for Algolia DocSearch
- Configure Algolia integration
- Add meta tags to all pages (frontmatter)
- Create Open Graph images for social sharing
- Add `robots.txt` and verify sitemap generation

### Phase 6: RAG Chatbot Placeholder
- Create placeholder page explaining future feature
- Add floating button (disabled) in footer
- Add `<div id="chatbot-container">` to layout
- Add right-click context menu placeholder

### Phase 7: Testing & Accessibility
- Write unit tests for all components (80% coverage)
- Write integration tests for navigation and search
- Write Playwright e2e tests for critical journeys
- Run axe-core accessibility audits
- Manual testing with screen readers (NVDA, VoiceOver)

### Phase 8: Performance Optimization
- Analyze bundle size with Webpack analyzer
- Optimize images (WebP format, responsive sizes)
- Configure lazy loading for heavy components
- Run Lighthouse audits, achieve 90+ in all categories

### Phase 9: Deployment & Documentation
- Test GitHub Actions deployment to staging branch
- Deploy to production (GitHub Pages)
- Write developer documentation (README, CONTRIBUTING)
- Create release notes

---

## Success Criteria (from Spec)

| ID | Criterion | Verification Method |
|----|-----------|---------------------|
| SC-001 | Any page reachable in <3 clicks | Manual navigation testing |
| SC-002 | Search returns results in <1s (95% of queries) | Performance testing with sample queries |
| SC-003 | Pages load in <2s on 3G | WebPageTest with 3G throttling |
| SC-004 | Lighthouse 90+ perf, 95+ a11y, 100 SEO, 90+ best practices | CI pipeline Lighthouse audit |
| SC-005 | Interactive elements work on all devices | Manual testing on desktop, tablet, mobile |
| SC-006 | Dark/light mode maintain WCAG AA contrast | Automated contrast checker + manual review |
| SC-007 | Automated deployment completes in <5 min | GitHub Actions workflow monitoring |
| SC-008 | 100% of pages responsive (320px-2560px) | Browser DevTools responsive testing |
| SC-009 | Common tasks complete without errors | E2E testing with Playwright |
| SC-010 | Architecture supports RAG chatbot with <10% refactoring | Code review of component structure |

---

## Architectural Decision Records (ADRs)

📋 **Architectural decisions detected**:

1. **Docusaurus as Primary Framework**
   - Decision: Use Docusaurus 3.x over alternatives (VitePress, Gatsby, Next.js)
   - Rationale: Documentation-first design, React-based, MDX support, SSG performance
   - Alternatives: VitePress (Vue-based), Gatsby (heavy), Next.js (requires server config)

2. **Tailwind CSS for Styling**
   - Decision: Integrate Tailwind CSS via plugin
   - Rationale: Utility-first rapid development, dark mode support, minimal bundle size
   - Alternatives: CSS Modules (verbose), Styled Components (runtime overhead)

3. **Static Site Generation (SSG) Architecture**
   - Decision: Use SSG (no server-side runtime)
   - Rationale: Optimal performance, SEO benefits, free hosting, meets Lighthouse targets
   - Alternatives: SSR (unnecessary complexity), CSR (poor SEO)

4. **Algolia DocSearch for Search**
   - Decision: Use Algolia DocSearch for production search
   - Rationale: Superior relevance, typo tolerance, external indexing, free for OSS
   - Alternatives: Local search (less powerful), custom search API (more complexity)

5. **GitHub Actions for CI/CD**
   - Decision: Use GitHub Actions for automated deployment
   - Rationale: Native GitHub integration, free for public repos, mature ecosystem
   - Alternatives: CircleCI, Travis CI (require external accounts)

**Document these ADRs?** Run `/sp.adr <decision-title>` to create formal ADR records.

---

## Appendices

### A. Dependency List

**Core Dependencies**:
```json
{
  "@docusaurus/core": "^3.5.2",
  "@docusaurus/preset-classic": "^3.5.2",
  "@docusaurus/theme-mermaid": "^3.5.2",
  "docusaurus-plugin-tailwindcss": "^0.2.0",
  "tailwindcss": "^3.4.0",
  "react": "^18.2.0",
  "react-dom": "^18.2.0"
}
```

**Dev Dependencies**:
```json
{
  "@types/react": "^18.2.0",
  "@types/node": "^20.0.0",
  "typescript": "^5.3.0",
  "eslint": "^8.55.0",
  "prettier": "^3.1.0",
  "jest": "^29.7.0",
  "@testing-library/react": "^14.1.0",
  "@testing-library/jest-dom": "^6.1.0",
  "@playwright/test": "^1.40.0",
  "@axe-core/playwright": "^4.8.0",
  "husky": "^8.0.0",
  "lint-staged": "^15.2.0"
}
```

### B. Configuration Templates

See `contracts/` directory for:
- TypeScript interfaces (`entities.ts`)
- JSON schemas (`docusaurus-config.schema.json`, `page-frontmatter.schema.json`)

### C. Related Documents

- **Feature Spec**: `spec.md`
- **Research**: `research.md`
- **Data Model**: `data-model.md`
- **Quickstart Guide**: `quickstart.md`
- **Constitution**: `.specify/memory/constitution.md`

---

**Plan Status**: ✅ Complete (Phase 0 + Phase 1 artifacts generated)

**Next Command**: `/sp.tasks` to generate implementation tasks from this plan

**Branch**: `001-docusaurus-docs-site`

**Approval Required**: Yes (awaiting user review of architecture)
