---
sidebar_position: 1
sidebar_label: Overview
title: Setup & Configuration
description: Complete guide to setting up your AI-driven development environment
keywords: [setup, configuration, installation, environment, development]
---

# Setup & Configuration

This module guides you through setting up your development environment for AI-driven documentation and book writing.

## What You'll Set Up

By the end of this module, you'll have:

- **Spec-Kit Plus** installed and configured
- **Project structure** organized for content creation
- **Templates** ready for consistent documentation
- **Development workflow** optimized for AI collaboration

## Prerequisites

Before starting, ensure you have:

| Requirement | Version | Check Command |
|-------------|---------|---------------|
| Node.js | 20.x+ | `node --version` |
| npm | 10.x+ | `npm --version` |
| Git | 2.x+ | `git --version` |
| VS Code | Latest | - |

### Recommended VS Code Extensions

```json
{
  "recommendations": [
    "dbaeumer.vscode-eslint",
    "esbenp.prettier-vscode",
    "bradlc.vscode-tailwindcss",
    "unifiedjs.vscode-mdx",
    "bierner.markdown-mermaid"
  ]
}
```

## Module Overview

```mermaid
flowchart LR
    A[Install<br/>Spec-Kit Plus] --> B[Configure<br/>Project]
    B --> C[Set Up<br/>Templates]
    C --> D[Ready to<br/>Create]
```

### 1. Installing Spec-Kit Plus

Learn how to install and initialize Spec-Kit Plus:

- Global vs local installation
- Project initialization
- Verifying installation

### 2. Configuration

Configure your project for optimal development:

- `docusaurus.config.ts` settings
- Tailwind CSS setup
- TypeScript configuration
- ESLint and Prettier

### 3. Templates

Set up templates for consistent content:

- Chapter templates
- Code snippet templates
- Component templates
- Documentation templates

## Quick Setup

For the impatient, here's the quick setup:

```bash
# Clone the starter template
npx create-docusaurus@latest my-docs classic --typescript

# Navigate to project
cd my-docs

# Install additional dependencies
npm install tailwindcss postcss autoprefixer
npm install @docusaurus/theme-mermaid

# Initialize Tailwind
npx tailwindcss init

# Start development server
npm start
```

## Environment Configuration

### Development vs Production

| Setting | Development | Production |
|---------|-------------|------------|
| `baseUrl` | `/` | `/repo-name/` |
| Source maps | Enabled | Disabled |
| Minification | Disabled | Enabled |
| Service worker | Disabled | Enabled |

### Environment Variables

Create a `.env` file for sensitive configuration:

```bash
# .env.example
GITHUB_TOKEN=your_github_token
ALGOLIA_APP_ID=your_app_id
ALGOLIA_API_KEY=your_api_key
```

:::caution Security
Never commit `.env` files to version control. Add them to `.gitignore`.
:::

## In This Section

- [Installing Spec-Kit Plus](/docs/module-2-setup/installing-speckit) - Step-by-step installation guide
- [Configuration](/docs/module-2-setup/configuration) - Detailed configuration options
- [Templates](/docs/module-2-setup/templates) - Setting up content templates

## Troubleshooting

### Common Issues

**Node version mismatch:**
```bash
# Use nvm to switch Node versions
nvm install 20
nvm use 20
```

**Permission errors:**
```bash
# Fix npm permissions (Linux/Mac)
sudo chown -R $USER ~/.npm
```

**Port already in use:**
```bash
# Start on different port
npm start -- --port 3001
```

## Next Steps

Ready to begin? Start with [Installing Spec-Kit Plus](/docs/module-2-setup/installing-speckit).
