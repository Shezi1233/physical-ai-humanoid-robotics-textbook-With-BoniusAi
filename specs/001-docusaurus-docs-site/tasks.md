# Tasks: Docusaurus Documentation Site

**Input**: Design documents from `/specs/001-docusaurus-docs-site/`
**Prerequisites**: plan.md ✅, spec.md ✅, data-model.md ✅, contracts/ ✅, research.md ✅, quickstart.md ✅

**Tests**: Testing framework setup included as foundational. Unit tests for components included per Constitution Principle II (80% coverage requirement). E2E tests included per spec success criteria.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1, US2, US3, US4)
- Exact file paths included in descriptions

## Path Conventions (from plan.md)

- Documentation content: `docs/`
- Custom components: `src/components/`
- Theme overrides: `src/theme/`
- Custom pages: `src/pages/`
- Styles: `src/css/`
- Static assets: `static/`
- Tests: `tests/`
- Config: Repository root

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Initialize Docusaurus project with TypeScript, Tailwind CSS, and development tooling

- [ ] T001 Initialize Docusaurus project with TypeScript template in repository root using `npx create-docusaurus@latest . classic --typescript`
- [ ] T002 Install Tailwind CSS and plugin dependencies: `tailwindcss`, `postcss`, `autoprefixer`, `docusaurus-plugin-tailwindcss`
- [ ] T003 [P] Create tailwind.config.js with content paths for src/ and docs/, darkMode config for Docusaurus data-theme attribute
- [ ] T004 [P] Create src/css/custom.css with Tailwind directives (@tailwind base, components, utilities) and custom CSS variables
- [ ] T005 [P] Configure TypeScript in tsconfig.json extending @docusaurus/tsconfig with path aliases for @site/*
- [ ] T006 [P] Create .eslintrc.js with ESLint config for React/TypeScript and Docusaurus-specific rules
- [ ] T007 [P] Create .prettierrc with formatting rules (2-space indent, single quotes, trailing commas)
- [ ] T008 [P] Install and configure Husky + lint-staged for pre-commit hooks in package.json
- [ ] T009 Configure docusaurus.config.ts with site metadata (title, url, baseUrl, organizationName, projectName)
- [ ] T010 [P] Create .github/workflows/ci.yml with test, lint, audit, and build steps for pull requests
- [ ] T011 [P] Create .github/workflows/deploy.yml with GitHub Pages deployment workflow for pushes to main

**Checkpoint**: Project initialized with TypeScript, Tailwind CSS, linting, and CI/CD pipelines ready

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T012 Create docs/ directory structure with 4 module subdirectories: module-1-introduction/, module-2-setup/, module-3-content-creation/, module-4-deployment/
- [ ] T013 [P] Create docs/intro.md as landing page with frontmatter (title, sidebar_position: 1) and placeholder content
- [ ] T014 Configure sidebars.ts with tutorialSidebar containing 4 category entries for each module
- [ ] T015 [P] Configure themeConfig.navbar in docusaurus.config.ts with title, logo, docs link, and GitHub repository link
- [ ] T016 [P] Configure themeConfig.footer in docusaurus.config.ts with copyright, GitHub link, and credits
- [ ] T017 [P] Configure themeConfig.colorMode in docusaurus.config.ts for dark mode toggle with localStorage persistence
- [ ] T018 Install Jest and React Testing Library: `jest`, `@testing-library/react`, `@testing-library/jest-dom`, `ts-jest`
- [ ] T019 [P] Create jest.config.js with moduleNameMapper for @site/ alias, transform for TypeScript, and 80% coverage threshold
- [ ] T020 [P] Create tests/ directory structure with unit/, integration/, e2e/ subdirectories
- [ ] T021 Install Playwright for E2E tests: `@playwright/test`, `@axe-core/playwright`
- [ ] T022 [P] Create playwright.config.ts with baseURL, browser configs, and axe integration

**Checkpoint**: Foundation ready - module structure created, navigation configured, testing frameworks installed

---

## Phase 3: User Story 1 - Browse Documentation Content (Priority: P1) 🎯 MVP

**Goal**: Users can visit the site, browse 4 modules via sidebar, use search, view content on mobile, and toggle dark mode

**Independent Test**: Navigate to deployed site, click through all 4 modules, search for "Claude Code", test on mobile viewport, toggle dark mode

### Implementation for User Story 1

#### Module 1: Introduction to AI-Driven Development

- [ ] T023 [P] [US1] Create docs/module-1-introduction/index.md with module overview, frontmatter (title, sidebar_label, sidebar_position: 1)
- [ ] T024 [P] [US1] Create docs/module-1-introduction/ai-in-book-writing.md explaining AI tools for content creation
- [ ] T025 [P] [US1] Create docs/module-1-introduction/benefits.md covering benefits of AI-driven development
- [ ] T026 [P] [US1] Create docs/module-1-introduction/spec-driven-principles.md explaining spec-driven methodology

#### Module 2: Spec-Kit Plus Fundamentals

- [ ] T027 [P] [US1] Create docs/module-2-setup/index.md with module overview and getting started links
- [ ] T028 [P] [US1] Create docs/module-2-setup/installing-speckit.md with installation instructions
- [ ] T029 [P] [US1] Create docs/module-2-setup/configuration.md covering configuration options
- [ ] T030 [P] [US1] Create docs/module-2-setup/templates.md explaining template system

#### Module 3: Integrating Claude Code for Book Writing

- [ ] T031 [P] [US1] Create docs/module-3-content-creation/index.md with module overview
- [ ] T032 [P] [US1] Create docs/module-3-content-creation/claude-code-setup.md with Claude Code CLI setup
- [ ] T033 [P] [US1] Create docs/module-3-content-creation/workflows.md explaining content workflows
- [ ] T034 [P] [US1] Create docs/module-3-content-creation/code-snippets.md with code example patterns
- [ ] T035 [P] [US1] Create docs/module-3-content-creation/interactive-components.md explaining MDX components

#### Module 4: Deployment and Best Practices

- [ ] T036 [P] [US1] Create docs/module-4-deployment/index.md with module overview
- [ ] T037 [P] [US1] Create docs/module-4-deployment/building-testing.md with build and test instructions
- [ ] T038 [P] [US1] Create docs/module-4-deployment/github-pages-deployment.md with deployment guide
- [ ] T039 [P] [US1] Create docs/module-4-deployment/seo-optimization.md with SEO best practices

#### Search Configuration

- [ ] T040 [US1] Install @docusaurus/plugin-search-local for development search in package.json
- [ ] T041 [US1] Configure search plugin in docusaurus.config.ts with indexDocs: true, indexBlog: false, indexPages: false
- [ ] T042 [US1] Add search bar configuration to themeConfig.navbar in docusaurus.config.ts

#### Responsive and Dark Mode Verification

- [ ] T043 [US1] Update src/css/custom.css with responsive breakpoints and Tailwind dark: variants for all custom styles
- [ ] T044 [US1] Test sidebar collapse behavior on mobile viewports and verify hamburger menu in docusaurus.config.ts

### Tests for User Story 1

- [ ] T045 [P] [US1] Create tests/e2e/browse-content.spec.ts testing navigation from home to each module
- [ ] T046 [P] [US1] Create tests/e2e/search.spec.ts testing search for "Claude Code" returns relevant results
- [ ] T047 [P] [US1] Create tests/e2e/dark-mode.spec.ts testing dark mode toggle and persistence
- [ ] T048 [P] [US1] Create tests/e2e/responsive.spec.ts testing mobile viewport navigation and sidebar collapse

**Checkpoint**: User Story 1 complete - users can browse all 4 modules, search content, view on mobile, and toggle dark mode

---

## Phase 4: User Story 2 - Navigate and Discover Content (Priority: P1)

**Goal**: Users can use breadcrumbs to track location, click footer links to GitHub, and see helpful 404 page

**Independent Test**: Start at any page, use breadcrumbs to navigate, click footer GitHub link, visit invalid URL to see 404

### Implementation for User Story 2

- [ ] T049 [US2] Verify breadcrumbs are enabled in docusaurus.config.ts preset-classic docs config (breadcrumbs: true)
- [ ] T050 [US2] Update sidebars.ts with proper category links to enable breadcrumb hierarchy: Home > Module > Page
- [ ] T051 [P] [US2] Create src/pages/404.tsx custom 404 page with search suggestions and link to home
- [ ] T052 [P] [US2] Style 404.tsx with Tailwind classes including dark mode variants and responsive layout
- [ ] T053 [US2] Update footer links in docusaurus.config.ts with GitHub repository URL opening in new tab (target: _blank)
- [ ] T054 [US2] Add noopener noreferrer to external footer links for security in docusaurus.config.ts

### Tests for User Story 2

- [ ] T055 [P] [US2] Create tests/e2e/breadcrumbs.spec.ts testing breadcrumb navigation from deep page to parent
- [ ] T056 [P] [US2] Create tests/e2e/footer-links.spec.ts testing GitHub link opens in new tab
- [ ] T057 [P] [US2] Create tests/e2e/404-page.spec.ts testing 404 page content and navigation back to home

**Checkpoint**: User Story 2 complete - breadcrumbs, footer links, and 404 page working independently

---

## Phase 5: User Story 3 - View Interactive Examples (Priority: P2)

**Goal**: Users can interact with accordions, tabs, code snippets with copy button, and Mermaid diagrams

**Independent Test**: Navigate to pages with interactive elements, click accordion to expand, switch tabs, copy code, view diagram

### Implementation for User Story 3

#### Interactive Components

- [ ] T058 [P] [US3] Create src/components/Accordion.tsx with title prop, defaultOpen prop, ARIA attributes, keyboard navigation
- [ ] T059 [P] [US3] Create src/components/Tabs.tsx with items prop, ARIA tabs pattern, keyboard arrow navigation
- [ ] T060 [P] [US3] Create src/components/Callout.tsx with type prop (info/warning/danger/success), title prop, icon display
- [ ] T061 [P] [US3] Create src/components/VideoEmbed.tsx with src and title props, responsive iframe wrapper
- [ ] T062 [US3] Install @docusaurus/theme-mermaid for Mermaid diagram support
- [ ] T063 [US3] Configure Mermaid theme in docusaurus.config.ts with markdown.mermaid: true and themes.mermaid

#### Component Styling

- [ ] T064 [P] [US3] Add Tailwind styles to Accordion.tsx with dark: variants, transition animations, focus ring
- [ ] T065 [P] [US3] Add Tailwind styles to Tabs.tsx with dark: variants, active tab indicator, hover states
- [ ] T066 [P] [US3] Add Tailwind styles to Callout.tsx with type-specific colors and dark: variants
- [ ] T067 [P] [US3] Add Tailwind styles to VideoEmbed.tsx with aspect-ratio container and dark mode border

#### Demo Content with Interactive Components

- [ ] T068 [US3] Update docs/module-3-content-creation/interactive-components.md with Accordion examples
- [ ] T069 [US3] Add Tabs component examples to docs/module-3-content-creation/interactive-components.md
- [ ] T070 [US3] Add Callout component examples (all 4 types) to docs/module-3-content-creation/interactive-components.md
- [ ] T071 [US3] Add Mermaid diagram example to docs/module-3-content-creation/code-snippets.md
- [ ] T072 [US3] Add VideoEmbed example to docs/module-4-deployment/index.md

### Unit Tests for User Story 3 (Constitution: 80% coverage)

- [ ] T073 [P] [US3] Create tests/unit/components/Accordion.test.tsx testing expand/collapse, ARIA states, keyboard nav
- [ ] T074 [P] [US3] Create tests/unit/components/Tabs.test.tsx testing tab switching, ARIA attributes, keyboard nav
- [ ] T075 [P] [US3] Create tests/unit/components/Callout.test.tsx testing all type variants and accessibility
- [ ] T076 [P] [US3] Create tests/unit/components/VideoEmbed.test.tsx testing iframe rendering and title attribute

### E2E Tests for User Story 3

- [ ] T077 [P] [US3] Create tests/e2e/accordion.spec.ts testing click to expand, icon rotation, content visibility
- [ ] T078 [P] [US3] Create tests/e2e/tabs.spec.ts testing tab click, content switch, active styling
- [ ] T079 [P] [US3] Create tests/e2e/code-copy.spec.ts testing built-in code block copy button functionality
- [ ] T080 [P] [US3] Create tests/e2e/mermaid.spec.ts testing Mermaid diagram renders without JS errors

**Checkpoint**: User Story 3 complete - interactive components working and accessible on all devices

---

## Phase 6: User Story 4 - Access Future RAG Chatbot (Priority: P3)

**Goal**: Users see placeholder for future RAG chatbot with clear messaging, container elements for future integration

**Independent Test**: Navigate to chatbot page, verify placeholder message, inspect DOM for container element

### Implementation for User Story 4

- [ ] T081 [P] [US4] Create docs/module-4-deployment/future-rag-chatbot.md with placeholder content explaining upcoming feature
- [ ] T082 [P] [US4] Create src/components/ChatbotPlaceholder.tsx with disabled floating button and "Coming soon" tooltip
- [ ] T083 [US4] Style ChatbotPlaceholder.tsx with Tailwind fixed positioning, disabled state, hover tooltip
- [ ] T084 [US4] Swizzle Footer component: `npx docusaurus swizzle @docusaurus/theme-classic Footer -- --wrap`
- [ ] T085 [US4] Update src/theme/Footer/index.tsx to include ChatbotPlaceholder component and chatbot-container div
- [ ] T086 [P] [US4] Create src/components/ChatbotContextProvider.tsx React Context for future conversation state

### Tests for User Story 4

- [ ] T087 [P] [US4] Create tests/e2e/chatbot-placeholder.spec.ts testing placeholder page content and messaging
- [ ] T088 [P] [US4] Create tests/e2e/chatbot-container.spec.ts testing DOM contains #chatbot-container element
- [ ] T089 [P] [US4] Create tests/unit/components/ChatbotPlaceholder.test.tsx testing disabled state and tooltip

**Checkpoint**: User Story 4 complete - RAG chatbot placeholder ready for future integration

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: SEO optimization, accessibility audits, performance optimization, and final documentation

### SEO and Meta Tags

- [ ] T090 [P] Add frontmatter description and keywords to all 17 docs/*.md files (50-160 chars description)
- [ ] T091 [P] Create static/img/social-cards/ directory with Open Graph images for social sharing
- [ ] T092 Configure themeConfig.image in docusaurus.config.ts with default social card image
- [ ] T093 [P] Create static/robots.txt allowing all crawlers with sitemap reference
- [ ] T094 Verify @docusaurus/plugin-sitemap generates sitemap.xml during build

### Accessibility Audit

- [ ] T095 Run axe-core accessibility audit on all pages and fix any WCAG 2.1 AA violations
- [ ] T096 [P] Create tests/e2e/accessibility.spec.ts with axe-core integration testing all page routes
- [ ] T097 Verify keyboard navigation works on all interactive components (Tab, Enter, Escape, Arrow keys)
- [ ] T098 Verify color contrast ratios meet 4.5:1 for text and 3:1 for UI in both light and dark modes

### Performance Optimization

- [ ] T099 Run `npm run build -- --bundle-analyzer` and verify JS bundle <300KB initial load
- [ ] T100 [P] Optimize images in static/img/ to WebP format with responsive sizes
- [ ] T101 Verify Lighthouse scores: Performance 90+, Accessibility 95+, SEO 100, Best Practices 90+
- [ ] T102 Configure @docusaurus/plugin-ideal-image in docusaurus.config.ts for automatic image optimization

### Final Documentation

- [ ] T103 [P] Update README.md with project overview, setup instructions, and contribution guidelines
- [ ] T104 [P] Create CONTRIBUTING.md with code style, PR process, and testing requirements
- [ ] T105 [P] Create LICENSE file with appropriate open source license (MIT recommended)
- [ ] T106 [P] Create SECURITY.md with security reporting instructions
- [ ] T107 Run quickstart.md validation: follow steps and verify site builds and runs locally

### Final Verification

- [ ] T108 Run full test suite: `npm test -- --coverage` and verify 80% coverage threshold
- [ ] T109 Run E2E tests: `npm run test:e2e` and verify all pass
- [ ] T110 Run `npm audit --audit-level=high` and resolve any vulnerabilities
- [ ] T111 Deploy to GitHub Pages and verify production site loads correctly

**Checkpoint**: All user stories complete, tests passing, performance targets met, ready for production

---

## Dependencies & Execution Order

### Phase Dependencies

```
Phase 1: Setup
    └── Phase 2: Foundational (BLOCKS all user stories)
            ├── Phase 3: User Story 1 (P1) 🎯 MVP
            │       Can start immediately after Phase 2
            │
            ├── Phase 4: User Story 2 (P1)
            │       Can start immediately after Phase 2
            │       OR after US1 (if sequential)
            │
            ├── Phase 5: User Story 3 (P2)
            │       Can start immediately after Phase 2
            │       OR after US1+US2 (if sequential)
            │
            └── Phase 6: User Story 4 (P3)
                    Can start immediately after Phase 2
                    OR after US1+US2+US3 (if sequential)
                            │
                            └── Phase 7: Polish
                                    Depends on all desired user stories
```

### User Story Dependencies

| User Story | Priority | Dependencies | Can Start After |
|------------|----------|--------------|-----------------|
| **US1 - Browse Content** | P1 | Phase 2 only | Foundational complete |
| **US2 - Navigate & Discover** | P1 | Phase 2 only | Foundational complete |
| **US3 - Interactive Examples** | P2 | Phase 2 only | Foundational complete |
| **US4 - RAG Chatbot Placeholder** | P3 | Phase 2 only | Foundational complete |

**Note**: All user stories are independently implementable after Phase 2 (Foundational). They can be worked on in parallel by different developers or sequentially in priority order.

### Within Each User Story

1. **Content/Structure first** (docs, pages, config)
2. **Components second** (if story requires custom components)
3. **Styling third** (Tailwind classes, dark mode)
4. **Tests last** (unit tests, E2E tests)

### Parallel Opportunities

**Phase 1 Setup (8 parallel tasks):**
- T003, T004, T005, T006, T007, T008, T010, T011 can all run in parallel

**Phase 2 Foundational (6 parallel tasks):**
- T013, T015, T016, T017, T019, T020, T022 can all run in parallel

**Phase 3 US1 Content (17 parallel tasks):**
- All T023-T039 (module content) can run in parallel
- T045-T048 (E2E tests) can run in parallel

**Phase 5 US3 Components (8 parallel tasks):**
- T058, T059, T060, T061 (component creation) can run in parallel
- T064, T065, T066, T067 (styling) can run in parallel after components
- T073-T076 (unit tests) can run in parallel
- T077-T080 (E2E tests) can run in parallel

---

## Parallel Example: User Story 1 Module Content

```bash
# Launch all module content creation in parallel:
Task: "Create docs/module-1-introduction/index.md" (T023)
Task: "Create docs/module-1-introduction/ai-in-book-writing.md" (T024)
Task: "Create docs/module-1-introduction/benefits.md" (T025)
Task: "Create docs/module-1-introduction/spec-driven-principles.md" (T026)
Task: "Create docs/module-2-setup/index.md" (T027)
Task: "Create docs/module-2-setup/installing-speckit.md" (T028)
# ... all 17 content files can be created in parallel

# Then launch all E2E tests in parallel:
Task: "Create tests/e2e/browse-content.spec.ts" (T045)
Task: "Create tests/e2e/search.spec.ts" (T046)
Task: "Create tests/e2e/dark-mode.spec.ts" (T047)
Task: "Create tests/e2e/responsive.spec.ts" (T048)
```

---

## Parallel Example: User Story 3 Components

```bash
# Launch all component creation in parallel:
Task: "Create src/components/Accordion.tsx" (T058)
Task: "Create src/components/Tabs.tsx" (T059)
Task: "Create src/components/Callout.tsx" (T060)
Task: "Create src/components/VideoEmbed.tsx" (T061)

# After components created, launch styling in parallel:
Task: "Add Tailwind styles to Accordion.tsx" (T064)
Task: "Add Tailwind styles to Tabs.tsx" (T065)
Task: "Add Tailwind styles to Callout.tsx" (T066)
Task: "Add Tailwind styles to VideoEmbed.tsx" (T067)

# Launch all unit tests in parallel:
Task: "Create tests/unit/components/Accordion.test.tsx" (T073)
Task: "Create tests/unit/components/Tabs.test.tsx" (T074)
Task: "Create tests/unit/components/Callout.test.tsx" (T075)
Task: "Create tests/unit/components/VideoEmbed.test.tsx" (T076)
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. **Complete Phase 1: Setup** (T001-T011)
2. **Complete Phase 2: Foundational** (T012-T022) - CRITICAL
3. **Complete Phase 3: User Story 1** (T023-T048)
4. **STOP and VALIDATE**: Test US1 independently
   - Browse all 4 modules
   - Search for topics
   - Test on mobile
   - Toggle dark mode
5. **Deploy to GitHub Pages** (T111)

**MVP Deliverable**: Fully functional documentation site with 4 modules, search, responsive design, and dark mode.

### Incremental Delivery

| Increment | User Stories | Value Delivered |
|-----------|--------------|-----------------|
| **MVP** | US1 (Browse Content) | Users can read documentation |
| **+Navigation** | US1 + US2 | Better navigation with breadcrumbs, 404 |
| **+Interactivity** | US1 + US2 + US3 | Enhanced learning with interactive examples |
| **+Future Ready** | All 4 Stories | Architecture ready for RAG chatbot |

### Parallel Team Strategy

With multiple developers after Phase 2 is complete:

| Developer | Assignment | Tasks |
|-----------|------------|-------|
| Dev A | User Story 1 (Content) | T023-T048 |
| Dev B | User Story 2 (Navigation) + US3 Components | T049-T057, T058-T067 |
| Dev C | User Story 3 (Tests) + US4 | T068-T080, T081-T089 |

---

## Task Summary

| Phase | Tasks | Parallel Tasks | Story |
|-------|-------|----------------|-------|
| Phase 1: Setup | 11 | 8 | - |
| Phase 2: Foundational | 11 | 7 | - |
| Phase 3: US1 Browse Content | 26 | 21 | US1 |
| Phase 4: US2 Navigate | 9 | 5 | US2 |
| Phase 5: US3 Interactive | 23 | 16 | US3 |
| Phase 6: US4 RAG Chatbot | 9 | 5 | US4 |
| Phase 7: Polish | 22 | 7 | - |
| **TOTAL** | **111** | **69 (62%)** | - |

### Tasks Per User Story

| User Story | Priority | Task Count | MVP Scope |
|------------|----------|------------|-----------|
| US1 - Browse Documentation Content | P1 | 26 | ✅ Yes |
| US2 - Navigate and Discover Content | P1 | 9 | Optional |
| US3 - View Interactive Examples | P2 | 23 | Optional |
| US4 - Access Future RAG Chatbot | P3 | 9 | No |

### Suggested MVP Scope

**Minimum**: Phase 1 + Phase 2 + Phase 3 (US1) = **48 tasks**
- Users can browse all documentation
- Search works
- Mobile responsive
- Dark mode toggle

**Recommended**: Add Phase 4 (US2) = **57 tasks**
- Adds breadcrumbs and 404 page
- Completes both P1 priorities

---

## Notes

- **[P] tasks** = different files, no dependencies, can run concurrently
- **[Story] label** = maps task to user story for traceability (US1, US2, US3, US4)
- **Each user story is independently testable** after Phase 2 is complete
- **Constitution compliance**: 80% test coverage, WCAG 2.1 AA, TypeScript, Lighthouse 90+
- **Commit after each task** or logical group for clean git history
- **Stop at any checkpoint** to validate story works independently before proceeding

---

**Generated**: 2025-12-29
**Feature Branch**: `001-docusaurus-docs-site`
**Plan Reference**: `specs/001-docusaurus-docs-site/plan.md`
**Spec Reference**: `specs/001-docusaurus-docs-site/spec.md`
