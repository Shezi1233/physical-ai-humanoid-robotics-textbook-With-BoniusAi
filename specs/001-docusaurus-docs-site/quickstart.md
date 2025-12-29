# Quickstart Guide: Docusaurus Documentation Site

**Feature**: `001-docusaurus-docs-site`
**Date**: 2025-12-29
**Audience**: Developers setting up local development environment

## Overview

This guide walks you through setting up the Docusaurus documentation site locally, making your first changes, and deploying to GitHub Pages.

**Time to complete**: 15-20 minutes

---

## Prerequisites

Before starting, ensure you have:

| Requirement | Version | Check Command | Install Link |
|-------------|---------|---------------|--------------|
| Node.js | 20.x or 22.x | `node --version` | [nodejs.org](https://nodejs.org/) |
| npm | 10.x+ | `npm --version` | Bundled with Node.js |
| Git | 2.x+ | `git --version` | [git-scm.com](https://git-scm.com/) |
| Code Editor | Any | N/A | [VS Code](https://code.visualstudio.com/) recommended |

**Optional but Recommended**:
- [GitHub CLI](https://cli.github.com/) for easier repository management
- [VS Code Extensions](https://code.visualstudio.com/docs/editor/extension-marketplace):
  - ESLint
  - Prettier
  - Tailwind CSS IntelliSense
  - MDX

---

## Quick Start (5 minutes)

### 1. Clone Repository

```bash
git clone https://github.com/yourorg/yourrepo.git
cd yourrepo
```

### 2. Install Dependencies

```bash
npm install
```

This will install:
- Docusaurus 3.x
- Tailwind CSS
- TypeScript
- All required plugins

**Expected output**:
```
added 1234 packages in 45s
```

### 3. Start Development Server

```bash
npm start
```

**Expected output**:
```
[INFO] Starting the development server...
[SUCCESS] Docusaurus website is running at http://localhost:3000/
```

Open your browser to `http://localhost:3000`. You should see the documentation site home page.

**Hot Reload**: The development server automatically reloads when you save changes to files.

---

## Project Structure

```text
yourrepo/
├── .github/
│   └── workflows/
│       └── deploy.yml           # CI/CD workflow for GitHub Pages
├── .specify/                     # Spec-Kit Plus templates and scripts
│   ├── memory/
│   │   └── constitution.md      # Project principles and standards
│   └── templates/
├── docs/                         # Documentation content (MDX files)
│   ├── intro.md                 # Home page
│   ├── module-1-introduction/
│   ├── module-2-setup/
│   ├── module-3-content-creation/
│   └── module-4-deployment/
├── specs/                        # Feature specifications
│   └── 001-docusaurus-docs-site/
│       ├── spec.md
│       ├── plan.md
│       ├── research.md
│       ├── data-model.md
│       ├── contracts/
│       └── quickstart.md        # This file
├── src/
│   ├── components/              # Custom React components
│   │   ├── Accordion.tsx
│   │   ├── Tabs.tsx
│   │   └── Callout.tsx
│   ├── css/
│   │   └── custom.css           # Tailwind imports + custom styles
│   └── pages/                   # Custom pages (index.tsx, 404.tsx)
├── static/                      # Static assets (images, robots.txt, favicon)
│   ├── img/
│   └── robots.txt
├── .eslintrc.js                 # ESLint configuration
├── .prettierrc                  # Prettier configuration
├── docusaurus.config.ts         # Main Docusaurus configuration
├── sidebars.ts                  # Sidebar navigation structure
├── tailwind.config.js           # Tailwind CSS configuration
├── tsconfig.json                # TypeScript configuration
├── package.json
└── README.md
```

---

## Configuration Files

### `docusaurus.config.ts`
Main configuration file for site metadata, theme, plugins, and deployment settings.

**Key sections**:
- `title`, `tagline`, `url`, `baseUrl`: Site metadata
- `themeConfig.navbar`: Navigation bar configuration
- `themeConfig.footer`: Footer links and copyright
- `themeConfig.algolia`: Search configuration (if Algolia is set up)
- `presets`: Docusaurus plugins and themes

**Example**:
```typescript
const config: DocusaurusConfig = {
  title: 'AI-Driven Development Guide',
  url: 'https://yourdomain.com',
  baseUrl: '/',
  // ... more config
};
```

### `sidebars.ts`
Defines the sidebar navigation structure for documentation pages.

**Example**:
```typescript
const sidebars = {
  tutorialSidebar: [
    {
      type: 'category',
      label: 'Introduction to AI',
      items: ['module-1-introduction/index', 'module-1-introduction/ai-in-book-writing'],
    },
  ],
};
```

### `tailwind.config.js`
Tailwind CSS configuration for custom themes, colors, and utilities.

**Example**:
```javascript
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}', './docs/**/*.{md,mdx}'],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        primary: '#007bff',
      },
    },
  },
};
```

---

## Development Workflow

### Making Your First Edit

#### 1. Edit Home Page Content

Open `docs/intro.md` and modify the content:

```mdx
---
title: Welcome to AI-Driven Development
description: Learn how to build documentation with AI tools
sidebar_position: 1
---

# Welcome to AI-Driven Development

This guide teaches you how to use **Claude Code** and **Spec-Kit Plus** to build comprehensive documentation sites.

## What You'll Learn

- AI-powered content creation
- Spec-Driven Development principles
- Docusaurus best practices
```

**Save the file**. The dev server automatically reloads. Check `http://localhost:3000` to see your changes.

#### 2. Create a New Page

Create `docs/module-1-introduction/getting-started.md`:

```mdx
---
title: Getting Started with AI Tools
description: Set up your AI-powered development environment
sidebar_position: 1
---

# Getting Started with AI Tools

This page covers initial setup for Claude Code and Spec-Kit Plus.

## Prerequisites

- Node.js 20+
- Git
- Text editor

## Installation

Run the following command:

\`\`\`bash
npm install -g @anthropic/claude-code
\`\`\`
```

#### 3. Add Page to Sidebar

Update `sidebars.ts` to include your new page:

```typescript
const sidebars = {
  tutorialSidebar: [
    {
      type: 'category',
      label: 'Introduction to AI',
      items: [
        'module-1-introduction/index',
        'module-1-introduction/getting-started', // Add this line
      ],
    },
  ],
};
```

**Save and check sidebar** - your new page should appear in the navigation.

---

## Using Interactive Components

### Importing Components in MDX

```mdx
import Accordion from '@site/src/components/Accordion';
import Tabs from '@site/src/components/Tabs';
import Callout from '@site/src/components/Callout';

# My Documentation Page

<Callout type="info" title="Important Note">
  This is an informational callout box.
</Callout>

<Accordion title="Click to expand">
  Hidden content goes here.
</Accordion>

<Tabs items={[
  { label: 'JavaScript', value: 'js', content: <code>console.log('Hello');</code> },
  { label: 'Python', value: 'py', content: <code>print('Hello')</code> },
]} />
```

### Component Prop Reference

| Component | Required Props | Optional Props | Description |
|-----------|----------------|----------------|-------------|
| `Accordion` | `title`, `children` | `defaultOpen` | Expandable section |
| `Tabs` | `items` | `defaultValue`, `groupId` | Tabbed content switcher |
| `Callout` | `type`, `children` | `title` | Styled callout box |
| `CodeBlock` | `language`, `children` | `title`, `showLineNumbers` | Syntax-highlighted code |

---

## Building for Production

### Local Production Build

Test the production build locally before deploying:

```bash
npm run build
```

**Expected output**:
```
[SUCCESS] Generated static files in "build".
[INFO] Use `npm run serve` to test the build locally.
```

### Serve Production Build

```bash
npm run serve
```

Open `http://localhost:3000` to test the production build. This simulates the deployed site.

### Build Validation Checklist

- [ ] No broken links (check terminal output for warnings)
- [ ] All images load correctly
- [ ] Search works (if Algolia configured)
- [ ] Dark mode toggle works
- [ ] Mobile responsive (test with browser DevTools)
- [ ] Lighthouse scores meet thresholds (90+ performance, 95+ accessibility)

---

## Deployment

### GitHub Pages Deployment

Deployment to GitHub Pages is automated via GitHub Actions. Every push to `main` triggers a build and deploy.

#### 1. Configure GitHub Repository

1. Go to **Settings → Pages**
2. Set **Source** to **GitHub Actions**
3. Set **Branch** to `gh-pages` (if using legacy deployment) OR leave as "GitHub Actions" (recommended)

#### 2. Update `docusaurus.config.ts`

Set your organization and project name:

```typescript
const config: DocusaurusConfig = {
  url: 'https://yourorg.github.io',
  baseUrl: '/yourrepo/',
  organizationName: 'yourorg',
  projectName: 'yourrepo',
  deploymentBranch: 'gh-pages',
};
```

#### 3. Push to Main Branch

```bash
git add .
git commit -m "Update documentation"
git push origin main
```

#### 4. Monitor Deployment

1. Go to **Actions** tab in GitHub repository
2. Click on the latest workflow run
3. Wait for "Deploy to GitHub Pages" step to complete (typically 2-5 minutes)
4. Visit `https://yourorg.github.io/yourrepo/` to see deployed site

### Manual Deployment (Fallback)

If GitHub Actions deployment fails, deploy manually:

```bash
GIT_USER=<your-github-username> npm run deploy
```

This builds the site and pushes to `gh-pages` branch.

---

## Common Tasks

### Running Tests

```bash
npm test
```

Run tests in watch mode during development:

```bash
npm test -- --watch
```

### Linting and Formatting

Run ESLint to check for code issues:

```bash
npm run lint
```

Auto-fix linting issues:

```bash
npm run lint:fix
```

Format code with Prettier:

```bash
npm run format
```

### Type Checking

Run TypeScript type checking:

```bash
npx tsc --noEmit
```

### Bundle Analysis

Analyze JavaScript bundle size:

```bash
npm run build -- --bundle-analyzer
```

This opens a visualization of bundle composition in your browser.

---

## Development Tips

### Hot Reload Not Working?

- **Check terminal** for error messages
- **Restart dev server**: Stop (`Ctrl+C`) and run `npm start` again
- **Clear cache**: Delete `.docusaurus/` directory and restart

### Port Already in Use?

If port 3000 is occupied, specify a different port:

```bash
npm start -- --port 3001
```

### Slow Build Times?

- **Disable unnecessary plugins** in `docusaurus.config.ts`
- **Use incremental builds** (already enabled by default in dev mode)
- **Reduce image sizes** in `static/img/` directory

### Dark Mode Not Working?

Ensure `data-theme` attribute is set correctly. Check Tailwind config:

```javascript
darkMode: ['class', '[data-theme="dark"]'],
```

---

## Troubleshooting

### Build Errors

**Error: "Module not found"**

Solution: Run `npm install` to ensure all dependencies are installed.

**Error: "Cannot find module 'X'"**

Solution: Check import paths. Use `@site/` alias for absolute imports:
```typescript
import Component from '@site/src/components/Component';
```

**Error: "Invalid frontmatter"**

Solution: Validate frontmatter YAML syntax. Use the schema in `contracts/page-frontmatter.schema.json`.

### Deployment Errors

**Error: "Failed to deploy to GitHub Pages"**

Solution:
1. Check GitHub Actions logs for detailed error messages
2. Verify `organizationName` and `projectName` in `docusaurus.config.ts`
3. Ensure repository has GitHub Pages enabled in settings
4. Check if `gh-pages` branch exists and has write permissions

**Error: "404 Not Found after deployment"**

Solution:
- Verify `baseUrl` in `docusaurus.config.ts` matches repository name (e.g., `/yourrepo/`)
- Clear browser cache or try incognito mode
- Wait 5-10 minutes for DNS propagation

---

## Next Steps

### 1. Content Creation
- [ ] Review Module 1-4 content structure in `docs/`
- [ ] Customize home page (`docs/intro.md`)
- [ ] Add custom pages in `src/pages/`

### 2. Customization
- [ ] Update site title, tagline, and logo in `docusaurus.config.ts`
- [ ] Customize Tailwind theme in `tailwind.config.js`
- [ ] Add custom components in `src/components/`

### 3. Search Setup
- [ ] Apply for Algolia DocSearch: https://docsearch.algolia.com/apply/
- [ ] Add Algolia config to `docusaurus.config.ts` when approved

### 4. SEO Optimization
- [ ] Add meta tags to pages via frontmatter
- [ ] Create `static/robots.txt` and `static/sitemap.xml`
- [ ] Add Open Graph images for social sharing

### 5. Advanced Features
- [ ] Set up RAG chatbot placeholder page
- [ ] Add analytics (Google Analytics, Plausible, etc.)
- [ ] Configure versioning for documentation
- [ ] Add multilingual support (i18n)

---

## Resources

### Documentation
- [Docusaurus Official Docs](https://docusaurus.io/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [MDX Documentation](https://mdxjs.com/docs/)
- [React Documentation](https://react.dev/)

### Spec-Kit Plus Resources
- Constitution: `.specify/memory/constitution.md`
- Feature Spec: `specs/001-docusaurus-docs-site/spec.md`
- Architecture Plan: `specs/001-docusaurus-docs-site/plan.md`
- Data Model: `specs/001-docusaurus-docs-site/data-model.md`

### Support
- GitHub Issues: https://github.com/yourorg/yourrepo/issues
- Docusaurus Discord: https://discord.gg/docusaurus
- Stack Overflow: Tag `docusaurus`

---

**Happy Documenting!** 🚀

For questions or issues, refer to the [Troubleshooting](#troubleshooting) section or open a GitHub issue.
