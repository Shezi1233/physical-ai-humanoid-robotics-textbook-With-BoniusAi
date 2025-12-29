---
sidebar_position: 2
title: Building & Testing
description: Build your documentation site and ensure quality with comprehensive testing
keywords: [build, test, Jest, Playwright, Lighthouse, quality assurance]
---

# Building & Testing

A robust build and test strategy ensures your documentation is reliable, accessible, and performant.

## Build Process

### Development Build

```bash
# Start development server with hot reload
npm start

# Development server features:
# - Hot module replacement
# - Fast refresh
# - Error overlay
# - Source maps
```

### Production Build

```bash
# Create optimized production build
npm run build

# Build output:
# - Minified HTML, CSS, JS
# - Optimized images
# - Generated sitemap
# - Service worker (if enabled)
```

### Build Configuration

```typescript title="docusaurus.config.ts"
const config: Config = {
  // Production settings
  url: 'https://yourusername.github.io',
  baseUrl: '/your-repo/',

  // Build behavior
  onBrokenLinks: 'throw',      // Fail build on broken links
  onBrokenMarkdownLinks: 'warn',
  onDuplicateRoutes: 'throw',

  // Future flags for optimization
  future: {
    experimental_faster: true,
  },
};
```

### Serve Production Build

```bash
# Test production build locally
npm run serve

# Options
npm run serve -- --port 3001
npm run serve -- --host 0.0.0.0  # Allow network access
```

## Testing Strategy

```mermaid
flowchart TD
    A[Testing Pyramid] --> B[Unit Tests]
    A --> C[Integration Tests]
    A --> D[E2E Tests]
    A --> E[Visual Tests]
    A --> F[Accessibility Tests]
    A --> G[Performance Tests]
```

### Test Types

| Type | Scope | Tools | Speed |
|------|-------|-------|-------|
| **Unit** | Components, utils | Jest, RTL | Fast |
| **Integration** | Multiple components | Jest, RTL | Medium |
| **E2E** | Full user flows | Playwright | Slow |
| **Visual** | UI appearance | Percy, Chromatic | Medium |
| **A11y** | Accessibility | axe-core, pa11y | Fast |
| **Performance** | Load time, metrics | Lighthouse | Medium |

## Unit Testing

### Setup Jest

```bash
npm install -D jest @types/jest ts-jest @testing-library/react @testing-library/jest-dom
```

```javascript title="jest.config.js"
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  moduleNameMapper: {
    '^@site/(.*)$': '<rootDir>/$1',
    '^@components/(.*)$': '<rootDir>/src/components/$1',
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
  },
  testMatch: ['**/__tests__/**/*.test.{ts,tsx}'],
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    '!src/**/*.d.ts',
  ],
};
```

```typescript title="jest.setup.ts"
import '@testing-library/jest-dom';
```

### Component Test Example

```typescript title="src/components/Accordion/__tests__/Accordion.test.tsx"
import { render, screen, fireEvent } from '@testing-library/react';
import Accordion from '../index';

describe('Accordion', () => {
  const items = [
    { title: 'Item 1', content: 'Content 1' },
    { title: 'Item 2', content: 'Content 2' },
  ];

  it('renders all items', () => {
    render(<Accordion items={items} />);

    expect(screen.getByText('Item 1')).toBeInTheDocument();
    expect(screen.getByText('Item 2')).toBeInTheDocument();
  });

  it('expands item on click', () => {
    render(<Accordion items={items} />);

    const button = screen.getByText('Item 1');
    fireEvent.click(button);

    expect(screen.getByText('Content 1')).toBeVisible();
  });

  it('collapses other items when allowMultiple is false', () => {
    render(<Accordion items={items} allowMultiple={false} />);

    fireEvent.click(screen.getByText('Item 1'));
    expect(screen.getByText('Content 1')).toBeVisible();

    fireEvent.click(screen.getByText('Item 2'));
    expect(screen.queryByText('Content 1')).not.toBeVisible();
    expect(screen.getByText('Content 2')).toBeVisible();
  });

  it('has correct ARIA attributes', () => {
    render(<Accordion items={items} />);

    const button = screen.getByText('Item 1');
    expect(button).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'true');
  });
});
```

### Utility Test Example

```typescript title="src/utils/__tests__/validation.test.ts"
import { validateEmail, validateUrl } from '../validation';

describe('validateEmail', () => {
  it('accepts valid emails', () => {
    expect(validateEmail('user@example.com')).toBe(true);
    expect(validateEmail('user+tag@example.co.uk')).toBe(true);
  });

  it('rejects invalid emails', () => {
    expect(validateEmail('invalid')).toBe(false);
    expect(validateEmail('missing@domain')).toBe(false);
    expect(validateEmail('@nodomain.com')).toBe(false);
  });

  it('handles edge cases', () => {
    expect(validateEmail('')).toBe(false);
    expect(validateEmail(null as any)).toBe(false);
  });
});
```

## End-to-End Testing

### Setup Playwright

```bash
npm install -D @playwright/test
npx playwright install
```

```typescript title="playwright.config.ts"
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
    {
      name: 'Mobile Chrome',
      use: { ...devices['Pixel 5'] },
    },
  ],
  webServer: {
    command: 'npm run serve',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
  },
});
```

### E2E Test Examples

```typescript title="e2e/navigation.spec.ts"
import { test, expect } from '@playwright/test';

test.describe('Documentation Navigation', () => {
  test('homepage loads correctly', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveTitle(/AI-Driven Development/);
    await expect(page.locator('h1')).toContainText('Welcome');
  });

  test('navigates to module pages', async ({ page }) => {
    await page.goto('/');

    // Click on documentation link
    await page.click('text=Documentation');

    // Verify navigation
    await expect(page).toHaveURL(/\/docs/);
  });

  test('sidebar navigation works', async ({ page }) => {
    await page.goto('/docs/intro');

    // Click sidebar link
    await page.click('text=Introduction to AI');

    // Verify navigation
    await expect(page).toHaveURL(/module-1-introduction/);
  });

  test('search works', async ({ page }) => {
    await page.goto('/docs/intro');

    // Open search
    await page.keyboard.press('Control+k');

    // Type search query
    await page.fill('[placeholder*="Search"]', 'deployment');

    // Verify results appear
    await expect(page.locator('.search-result')).toBeVisible();
  });
});
```

```typescript title="e2e/accessibility.spec.ts"
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Accessibility', () => {
  test('homepage has no accessibility violations', async ({ page }) => {
    await page.goto('/');

    const results = await new AxeBuilder({ page }).analyze();

    expect(results.violations).toEqual([]);
  });

  test('documentation pages are accessible', async ({ page }) => {
    await page.goto('/docs/intro');

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa'])
      .analyze();

    expect(results.violations).toEqual([]);
  });

  test('keyboard navigation works', async ({ page }) => {
    await page.goto('/docs/intro');

    // Tab through interactive elements
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');

    // Verify focus is visible
    const focusedElement = page.locator(':focus');
    await expect(focusedElement).toBeVisible();
  });
});
```

## Performance Testing

### Lighthouse CI

```bash
npm install -D @lhci/cli
```

```javascript title="lighthouserc.js"
module.exports = {
  ci: {
    collect: {
      url: [
        'http://localhost:3000/',
        'http://localhost:3000/docs/intro',
        'http://localhost:3000/docs/module-1-introduction/',
      ],
      startServerCommand: 'npm run serve',
      numberOfRuns: 3,
    },
    assert: {
      assertions: {
        'categories:performance': ['warn', { minScore: 0.9 }],
        'categories:accessibility': ['error', { minScore: 0.9 }],
        'categories:best-practices': ['warn', { minScore: 0.9 }],
        'categories:seo': ['warn', { minScore: 0.9 }],
      },
    },
    upload: {
      target: 'temporary-public-storage',
    },
  },
};
```

### Run Lighthouse

```bash
# Run Lighthouse CI
npx lhci autorun

# Or manually
npx lighthouse http://localhost:3000 --output=html --output-path=./lighthouse-report.html
```

## Test Scripts

```json title="package.json"
{
  "scripts": {
    "test": "jest",
    "test:watch": "jest --watch",
    "test:coverage": "jest --coverage",
    "test:e2e": "playwright test",
    "test:e2e:ui": "playwright test --ui",
    "test:a11y": "pa11y-ci",
    "test:lighthouse": "lhci autorun",
    "test:all": "npm run test && npm run test:e2e && npm run test:lighthouse"
  }
}
```

## Continuous Integration

```yaml title=".github/workflows/test.yml"
name: Test

on: [push, pull_request]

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

      - name: Run unit tests
        run: npm run test:coverage

      - name: Build
        run: npm run build

      - name: Install Playwright
        run: npx playwright install --with-deps

      - name: Run E2E tests
        run: npm run test:e2e

      - name: Run Lighthouse
        run: npm run test:lighthouse

      - name: Upload coverage
        uses: codecov/codecov-action@v3
```

## Next Steps

With testing in place, continue to [GitHub Pages Deployment](./github-pages-deployment).
