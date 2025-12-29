---
sidebar_position: 3
title: GitHub Pages Deployment
description: Deploy your Docusaurus site to GitHub Pages with automated CI/CD
keywords: [GitHub Pages, deployment, CI/CD, GitHub Actions, hosting]
---

# GitHub Pages Deployment

GitHub Pages provides free, reliable hosting for your documentation site with automated deployment through GitHub Actions.

## Prerequisites

Before deploying, ensure you have:

- [ ] GitHub repository created
- [ ] Code pushed to main branch
- [ ] Build passing locally (`npm run build`)
- [ ] Repository visibility set correctly

## Configuration

### Docusaurus Configuration

Update `docusaurus.config.ts` for GitHub Pages:

```typescript title="docusaurus.config.ts"
const config: Config = {
  // Your GitHub username or organization
  organizationName: 'yourusername',

  // Repository name
  projectName: 'your-repo-name',

  // Deployment branch
  deploymentBranch: 'gh-pages',

  // Production URL
  url: 'https://yourusername.github.io',

  // Base URL - IMPORTANT: include repo name for project sites
  baseUrl: '/your-repo-name/',

  // Trailing slash configuration
  trailingSlash: false,
};
```

### GitHub Repository Settings

1. Go to **Settings** → **Pages**
2. Set **Source** to "GitHub Actions"
3. (Optional) Configure custom domain

```mermaid
flowchart LR
    A[Settings] --> B[Pages]
    B --> C[Source: GitHub Actions]
    C --> D[Optional: Custom Domain]
```

## GitHub Actions Workflow

### Complete Deployment Workflow

```yaml title=".github/workflows/deploy.yml"
name: Deploy to GitHub Pages

on:
  push:
    branches:
      - main
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4
        with:
          fetch-depth: 0

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Build website
        run: npm run build
        env:
          NODE_ENV: production

      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: build

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

### Workflow with Testing

```yaml title=".github/workflows/deploy-with-tests.yml"
name: Build, Test & Deploy

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Type check
        run: npm run typecheck

      - name: Lint
        run: npm run lint

      - name: Unit tests
        run: npm run test

      - name: Build
        run: npm run build

      - name: Install Playwright
        run: npx playwright install --with-deps chromium

      - name: E2E tests
        run: npm run test:e2e

  deploy:
    if: github.ref == 'refs/heads/main'
    needs: test
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Build website
        run: npm run build

      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: build

      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

## Manual Deployment

### Using Docusaurus Deploy Command

```bash
# Set environment variables
export GIT_USER=yourusername
export GIT_PASS=your-personal-access-token  # Or use SSH

# Deploy
npm run deploy

# Or with yarn
USE_SSH=true yarn deploy
```

### Package.json Scripts

```json title="package.json"
{
  "scripts": {
    "deploy": "docusaurus deploy",
    "build": "docusaurus build",
    "serve": "docusaurus serve"
  }
}
```

## Custom Domain Setup

### Configure Custom Domain

1. **Add CNAME file** to `static/` directory:

```text title="static/CNAME"
docs.yourdomain.com
```

2. **Update DNS records** at your domain registrar:

```
Type: CNAME
Name: docs
Value: yourusername.github.io
```

3. **Update Docusaurus config**:

```typescript title="docusaurus.config.ts"
const config: Config = {
  url: 'https://docs.yourdomain.com',
  baseUrl: '/',  // No repo name needed with custom domain
};
```

### Verify Domain

```bash
# Check DNS propagation
dig docs.yourdomain.com

# Should return:
# docs.yourdomain.com. CNAME yourusername.github.io.
```

## Troubleshooting

### Common Issues

#### 404 on Subpages

**Problem:** Homepage works but subpages show 404.

**Solution:** Ensure `trailingSlash` is configured correctly:

```typescript
const config: Config = {
  trailingSlash: false,  // or true, be consistent
};
```

#### Broken Assets

**Problem:** CSS/JS files not loading.

**Solution:** Check `baseUrl` configuration:

```typescript
// For https://username.github.io/repo-name/
const config: Config = {
  baseUrl: '/repo-name/',  // Include trailing slash
};
```

#### Build Fails on GitHub

**Problem:** Build works locally but fails on GitHub.

**Solution:** Check Node.js version:

```yaml
- name: Setup Node.js
  uses: actions/setup-node@v4
  with:
    node-version: '20'  # Match your local version
```

#### Deployment Permissions

**Problem:** "Permission denied" error during deployment.

**Solution:** Check repository permissions:

```yaml
permissions:
  contents: read
  pages: write
  id-token: write
```

### Debug Checklist

- [ ] `baseUrl` matches repository name
- [ ] `url` is correct GitHub Pages URL
- [ ] GitHub Pages source set to "GitHub Actions"
- [ ] Workflow has correct permissions
- [ ] Build succeeds locally
- [ ] No broken links

## Monitoring Deployments

### GitHub Actions Dashboard

View deployment status:

1. Go to repository **Actions** tab
2. Select workflow run
3. Check job logs for errors

### Deployment History

```bash
# View recent deployments
gh run list --workflow=deploy.yml

# View specific run
gh run view <run-id>
```

## Best Practices

### 1. Use Branch Protection

```yaml
# .github/branch-protection.yml (example)
branches:
  - name: main
    protection:
      required_status_checks:
        strict: true
        contexts:
          - test
      required_pull_request_reviews:
        required_approving_review_count: 1
```

### 2. Preview Deployments

```yaml title=".github/workflows/preview.yml"
name: Deploy Preview

on:
  pull_request:

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'

      - name: Install & Build
        run: |
          npm ci
          npm run build

      # Deploy to preview URL (using Vercel, Netlify, etc.)
```

### 3. Cache Dependencies

```yaml
- name: Setup Node.js
  uses: actions/setup-node@v4
  with:
    node-version: '20'
    cache: 'npm'  # Automatically caches node_modules
```

### 4. Environment Secrets

```yaml
- name: Build
  run: npm run build
  env:
    ALGOLIA_API_KEY: ${{ secrets.ALGOLIA_API_KEY }}
```

## Next Steps

With deployment configured, optimize your site with [SEO Optimization](./seo-optimization).
