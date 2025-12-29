---
sidebar_position: 3
title: Configuration
description: Complete guide to configuring your Docusaurus project for AI-driven development
keywords: [configuration, docusaurus, tailwind, typescript, eslint]
---

# Configuration

This guide covers all the configuration options for your AI-driven documentation project.

## Docusaurus Configuration

The main configuration file is `docusaurus.config.ts`:

### Site Metadata

```typescript
import type { Config } from '@docusaurus/types';

const config: Config = {
  // Basic site information
  title: 'AI-Driven Development Guide',
  tagline: 'Build documentation and books with AI assistance',
  favicon: 'img/favicon.ico',

  // Deployment settings
  url: 'https://yourusername.github.io',
  baseUrl: '/your-repo-name/',
  organizationName: 'yourusername',
  projectName: 'your-repo-name',
  deploymentBranch: 'gh-pages',
  trailingSlash: false,

  // Build behavior
  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',
};
```

### Internationalization

```typescript
const config: Config = {
  // ... other config
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
    localeConfigs: {
      en: {
        label: 'English',
        htmlLang: 'en-US',
      },
    },
  },
};
```

### Presets

```typescript
const config: Config = {
  // ... other config
  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/yourusername/your-repo/tree/main/',
          showLastUpdateAuthor: true,
          showLastUpdateTime: true,
          remarkPlugins: [],
          rehypePlugins: [],
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
        },
        theme: {
          customCss: './src/css/custom.css',
        },
        sitemap: {
          changefreq: 'weekly',
          priority: 0.5,
          filename: 'sitemap.xml',
        },
      },
    ],
  ],
};
```

### Theme Configuration

```typescript
const config: Config = {
  // ... other config
  themeConfig: {
    // Color mode settings
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },

    // Navbar
    navbar: {
      title: 'AI-Driven Dev',
      logo: {
        alt: 'Site Logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Documentation',
        },
        {
          href: 'https://github.com/yourusername/your-repo',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },

    // Footer
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Documentation',
          items: [
            { label: 'Getting Started', to: '/docs/intro' },
            { label: 'Setup Guide', to: '/docs/module-2-setup' },
          ],
        },
        {
          title: 'Community',
          items: [
            { label: 'GitHub', href: 'https://github.com/yourusername' },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()}. Built with Docusaurus.`,
    },

    // Prism syntax highlighting
    prism: {
      theme: require('prism-react-renderer').themes.github,
      darkTheme: require('prism-react-renderer').themes.dracula,
      additionalLanguages: ['bash', 'json', 'yaml', 'typescript'],
    },
  },
};
```

## Tailwind CSS Configuration

### tailwind.config.js

```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
    './docs/**/*.{md,mdx}',
    './blog/**/*.{md,mdx}',
  ],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        },
        secondary: {
          50: '#faf5ff',
          100: '#f3e8ff',
          200: '#e9d5ff',
          300: '#d8b4fe',
          400: '#c084fc',
          500: '#a855f7',
          600: '#9333ea',
          700: '#7e22ce',
          800: '#6b21a8',
          900: '#581c87',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Consolas', 'monospace'],
      },
      spacing: {
        '128': '32rem',
        '144': '36rem',
      },
    },
  },
  corePlugins: {
    preflight: false, // Disable Tailwind's reset to avoid conflicts
  },
  plugins: [],
};
```

### Custom CSS Integration

Update `src/css/custom.css`:

```css
/* Tailwind directives */
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Docusaurus CSS variables */
:root {
  --ifm-color-primary: #2563eb;
  --ifm-color-primary-dark: #1d4ed8;
  --ifm-color-primary-darker: #1e40af;
  --ifm-color-primary-darkest: #1e3a8a;
  --ifm-color-primary-light: #3b82f6;
  --ifm-color-primary-lighter: #60a5fa;
  --ifm-color-primary-lightest: #93c5fd;
  --ifm-code-font-size: 95%;
  --docusaurus-highlighted-code-line-bg: rgba(0, 0, 0, 0.1);
}

[data-theme='dark'] {
  --ifm-color-primary: #60a5fa;
  --ifm-color-primary-dark: #3b82f6;
  --ifm-color-primary-darker: #2563eb;
  --ifm-color-primary-darkest: #1d4ed8;
  --ifm-color-primary-light: #93c5fd;
  --ifm-color-primary-lighter: #bfdbfe;
  --ifm-color-primary-lightest: #dbeafe;
  --docusaurus-highlighted-code-line-bg: rgba(255, 255, 255, 0.1);
}

/* Tailwind utilities for Docusaurus */
@layer utilities {
  .text-balance {
    text-wrap: balance;
  }
}
```

## TypeScript Configuration

### tsconfig.json

```json
{
  "$schema": "https://json.schemastore.org/tsconfig",
  "extends": "@docusaurus/tsconfig",
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@site/*": ["./*"],
      "@components/*": ["./src/components/*"],
      "@theme/*": ["./src/theme/*"]
    },
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "strictFunctionTypes": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noImplicitReturns": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "react-jsx"
  },
  "include": [
    "src/",
    "docs/",
    "blog/",
    "sidebars.ts",
    "docusaurus.config.ts"
  ],
  "exclude": [
    "node_modules",
    "build",
    ".docusaurus"
  ]
}
```

## ESLint Configuration

### .eslintrc.js

```javascript
module.exports = {
  root: true,
  env: {
    browser: true,
    es2021: true,
    node: true,
  },
  extends: [
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:react-hooks/recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:jsx-a11y/recommended',
  ],
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaFeatures: { jsx: true },
    ecmaVersion: 'latest',
    sourceType: 'module',
  },
  plugins: ['react', '@typescript-eslint', 'jsx-a11y'],
  settings: {
    react: { version: 'detect' },
  },
  rules: {
    'react/react-in-jsx-scope': 'off',
    'react/prop-types': 'off',
    '@typescript-eslint/explicit-module-boundary-types': 'off',
    '@typescript-eslint/no-explicit-any': 'warn',
    'jsx-a11y/anchor-is-valid': 'warn',
  },
  ignorePatterns: [
    'build/',
    '.docusaurus/',
    'node_modules/',
  ],
};
```

## Prettier Configuration

### .prettierrc

```json
{
  "semi": true,
  "singleQuote": true,
  "tabWidth": 2,
  "trailingComma": "es5",
  "printWidth": 80,
  "bracketSpacing": true,
  "arrowParens": "avoid",
  "endOfLine": "lf",
  "overrides": [
    {
      "files": "*.md",
      "options": {
        "proseWrap": "preserve"
      }
    }
  ]
}
```

### .prettierignore

```
build/
.docusaurus/
node_modules/
*.min.js
*.min.css
```

## Sidebar Configuration

### sidebars.ts

```typescript
import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  tutorialSidebar: [
    {
      type: 'doc',
      id: 'intro',
      label: 'Getting Started',
    },
    {
      type: 'category',
      label: 'Introduction to AI',
      collapsed: false,
      link: {
        type: 'doc',
        id: 'module-1-introduction/index',
      },
      items: [
        'module-1-introduction/ai-in-book-writing',
        'module-1-introduction/benefits',
        'module-1-introduction/spec-driven-principles',
      ],
    },
    // ... more categories
  ],
};

export default sidebars;
```

## Environment Variables

### .env.example

```bash
# GitHub Configuration
GITHUB_TOKEN=your_github_token

# Algolia Search (optional)
ALGOLIA_APP_ID=your_app_id
ALGOLIA_API_KEY=your_api_key
ALGOLIA_INDEX_NAME=your_index

# Analytics (optional)
GA_TRACKING_ID=G-XXXXXXXXXX
```

### Using Environment Variables

```typescript
// docusaurus.config.ts
const config: Config = {
  // ... other config
  customFields: {
    algoliaAppId: process.env.ALGOLIA_APP_ID,
  },
};
```

## Configuration Best Practices

### 1. Keep Secrets Secure

```bash
# Add to .gitignore
.env
.env.local
.env.*.local
```

### 2. Use TypeScript

```typescript
// Prefer typed configuration
import type { Config } from '@docusaurus/types';

const config: Config = {
  // TypeScript will catch configuration errors
};
```

### 3. Modularize Configuration

```typescript
// config/navbar.ts
export const navbar = {
  title: 'AI-Driven Dev',
  // ... navbar config
};

// docusaurus.config.ts
import { navbar } from './config/navbar';

const config: Config = {
  themeConfig: { navbar },
};
```

## Next Steps

With your configuration complete, continue to [Templates](./templates) to set up content templates.
