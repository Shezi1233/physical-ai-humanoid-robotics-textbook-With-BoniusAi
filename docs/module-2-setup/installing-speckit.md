---
sidebar_position: 2
title: Installing Spec-Kit Plus
description: Step-by-step guide to installing Spec-Kit Plus for AI-driven development
keywords: [installation, Spec-Kit Plus, setup, npm, node]
---

# Installing Spec-Kit Plus

This guide walks you through installing Spec-Kit Plus and its dependencies for AI-driven development.

## System Requirements

### Minimum Requirements

| Component | Minimum | Recommended |
|-----------|---------|-------------|
| Node.js | 18.x | 20.x LTS |
| npm | 9.x | 10.x |
| RAM | 4GB | 8GB+ |
| Disk Space | 500MB | 2GB |

### Operating System Support

- **macOS** 12+ (Monterey or later)
- **Windows** 10/11 with WSL2 or native
- **Linux** Ubuntu 20.04+, Debian 11+

## Installation Methods

### Method 1: npx (Recommended)

The fastest way to get started:

```bash
# Create new Docusaurus project
npx create-docusaurus@latest my-ai-docs classic --typescript

# Navigate to project
cd my-ai-docs

# Install Spec-Kit Plus
npm install spec-kit-plus --save-dev
```

### Method 2: Global Installation

For frequent use across multiple projects:

```bash
# Install globally
npm install -g spec-kit-plus

# Initialize in any project
cd your-project
spec-kit init
```

### Method 3: Manual Setup

For complete control over the installation:

```bash
# Create project directory
mkdir my-ai-docs && cd my-ai-docs

# Initialize npm project
npm init -y

# Install Docusaurus
npm install @docusaurus/core @docusaurus/preset-classic

# Install development dependencies
npm install -D typescript @docusaurus/types @docusaurus/tsconfig

# Install Spec-Kit Plus
npm install -D spec-kit-plus
```

## Project Initialization

After installation, initialize your project:

```bash
# Initialize Spec-Kit Plus configuration
npx spec-kit init

# This creates:
# - .specify/ directory with templates
# - specs/ directory for specifications
# - history/ directory for prompt records
```

### Directory Structure Created

```
my-ai-docs/
├── .specify/
│   ├── memory/
│   │   └── constitution.md
│   ├── templates/
│   │   ├── spec-template.md
│   │   ├── plan-template.md
│   │   └── task-template.md
│   └── scripts/
├── specs/
│   └── .gitkeep
├── history/
│   ├── prompts/
│   └── adr/
├── docs/
│   └── intro.md
├── src/
│   └── css/
│       └── custom.css
├── docusaurus.config.ts
├── sidebars.ts
├── package.json
└── tsconfig.json
```

## Verifying Installation

### Check Node and npm

```bash
# Verify Node.js version
node --version
# Expected: v20.x.x

# Verify npm version
npm --version
# Expected: 10.x.x
```

### Check Docusaurus

```bash
# Verify Docusaurus installation
npx docusaurus --version
# Expected: 3.x.x

# Start development server
npm start
# Should open http://localhost:3000
```

### Check Spec-Kit Plus

```bash
# Verify Spec-Kit Plus
npx spec-kit --version
# Expected: latest version

# List available commands
npx spec-kit --help
```

## Installing Additional Dependencies

### Tailwind CSS

```bash
# Install Tailwind and dependencies
npm install -D tailwindcss postcss autoprefixer

# Initialize Tailwind config
npx tailwindcss init
```

Create `tailwind.config.js`:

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
    extend: {},
  },
  corePlugins: {
    preflight: false,
  },
  plugins: [],
};
```

### Mermaid for Diagrams

```bash
# Install Mermaid theme
npm install @docusaurus/theme-mermaid
```

Update `docusaurus.config.ts`:

```typescript
const config: Config = {
  // ... other config
  markdown: {
    mermaid: true,
  },
  themes: ['@docusaurus/theme-mermaid'],
};
```

### Testing Dependencies

```bash
# Install Jest and React Testing Library
npm install -D jest @types/jest ts-jest
npm install -D @testing-library/react @testing-library/jest-dom

# Install Playwright for E2E
npm install -D @playwright/test
npx playwright install
```

## Configuration Files

### package.json Scripts

Add these scripts to `package.json`:

```json
{
  "scripts": {
    "start": "docusaurus start",
    "build": "docusaurus build",
    "serve": "docusaurus serve",
    "clear": "docusaurus clear",
    "typecheck": "tsc --noEmit",
    "lint": "eslint src --ext .ts,.tsx",
    "lint:fix": "eslint src --ext .ts,.tsx --fix",
    "format": "prettier --write \"src/**/*.{ts,tsx,js,jsx,json,md,mdx}\"",
    "test": "jest",
    "test:e2e": "playwright test",
    "spec:init": "spec-kit init",
    "spec:plan": "spec-kit plan",
    "spec:tasks": "spec-kit tasks"
  }
}
```

### TypeScript Configuration

Ensure `tsconfig.json` is properly configured:

```json
{
  "$schema": "https://json.schemastore.org/tsconfig",
  "extends": "@docusaurus/tsconfig",
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@site/*": ["./*"],
      "@components/*": ["./src/components/*"]
    },
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true
  },
  "include": ["src/", "docs/", "sidebars.ts", "docusaurus.config.ts"]
}
```

## Post-Installation Checklist

Verify your installation is complete:

- [ ] Node.js 20.x installed
- [ ] npm 10.x installed
- [ ] Docusaurus 3.x installed
- [ ] Spec-Kit Plus initialized
- [ ] Tailwind CSS configured
- [ ] TypeScript configured
- [ ] Development server runs successfully
- [ ] No console errors

## Troubleshooting

### Error: EACCES permission denied

```bash
# Fix npm permissions
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'
export PATH=~/.npm-global/bin:$PATH
```

### Error: Module not found

```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Error: Port 3000 already in use

```bash
# Find and kill the process
lsof -i :3000
kill -9 <PID>

# Or use a different port
npm start -- --port 3001
```

## Next Steps

With Spec-Kit Plus installed, continue to [Configuration](./configuration) to customize your project settings.
