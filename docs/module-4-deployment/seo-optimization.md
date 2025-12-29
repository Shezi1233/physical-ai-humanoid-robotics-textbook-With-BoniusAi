---
sidebar_position: 4
title: SEO Optimization
description: Optimize your documentation site for search engines and social sharing
keywords: [SEO, search engine optimization, meta tags, Open Graph, sitemap]
---

# SEO Optimization

Search Engine Optimization ensures your documentation is discoverable and ranks well in search results.

## SEO Fundamentals

### Why SEO Matters for Documentation

| Benefit | Description |
|---------|-------------|
| **Discoverability** | Users find your docs via search |
| **Traffic** | More organic visitors |
| **Authority** | Higher rankings build trust |
| **Accessibility** | Good SEO often means better UX |

### Key SEO Factors

```mermaid
pie title SEO Ranking Factors
    "Content Quality" : 30
    "Technical SEO" : 25
    "Page Speed" : 20
    "Mobile Experience" : 15
    "Links & Authority" : 10
```

## Meta Tags Configuration

### Docusaurus SEO Plugin

```typescript title="docusaurus.config.ts"
const config: Config = {
  // Site-wide metadata
  title: 'AI-Driven Development Guide',
  tagline: 'Build documentation with AI assistance',

  themeConfig: {
    // Default meta image for social sharing
    image: 'img/social-card.png',

    metadata: [
      { name: 'keywords', content: 'AI, documentation, development, Claude Code' },
      { name: 'author', content: 'Your Name' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
  },
};
```

### Page-Level Metadata

```mdx title="docs/intro.md"
---
title: Welcome to AI-Driven Development
description: A comprehensive guide to building documentation using AI tools like Claude Code
keywords: [AI, Claude Code, documentation, guide, getting started]
image: /img/intro-social.png
---
```

### Open Graph Tags

```typescript title="docusaurus.config.ts"
const config: Config = {
  themeConfig: {
    metadata: [
      // Open Graph
      { property: 'og:type', content: 'website' },
      { property: 'og:locale', content: 'en_US' },
      { property: 'og:site_name', content: 'AI-Driven Development Guide' },

      // Twitter
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:site', content: '@yourusername' },
      { name: 'twitter:creator', content: '@yourusername' },
    ],
  },
};
```

## Sitemap Configuration

### Enable Sitemap Plugin

```typescript title="docusaurus.config.ts"
const config: Config = {
  presets: [
    [
      'classic',
      {
        sitemap: {
          changefreq: 'weekly',
          priority: 0.5,
          ignorePatterns: ['/tags/**'],
          filename: 'sitemap.xml',
        },
      },
    ],
  ],
};
```

### Custom Priority

```typescript
const config: Config = {
  presets: [
    [
      'classic',
      {
        sitemap: {
          // Custom priority function
          priority: (page) => {
            if (page.includes('/docs/intro')) return 1.0;
            if (page.includes('/docs/')) return 0.8;
            return 0.5;
          },
        },
      },
    ],
  ],
};
```

## robots.txt Configuration

```text title="static/robots.txt"
# Allow all crawlers
User-agent: *
Allow: /

# Sitemap location
Sitemap: https://yourusername.github.io/your-repo/sitemap.xml

# Disallow admin/search pages
Disallow: /search
Disallow: /404
```

## Structured Data

### Add JSON-LD Schema

```tsx title="src/theme/Root.tsx"
import React from 'react';

export default function Root({ children }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: 'AI-Driven Development Guide',
            description: 'Comprehensive guide to AI-assisted development',
            url: 'https://yourusername.github.io/your-repo/',
            author: {
              '@type': 'Person',
              name: 'Your Name',
            },
          }),
        }}
      />
      {children}
    </>
  );
}
```

### Documentation Page Schema

```tsx title="src/theme/DocItem/Metadata/index.tsx"
import React from 'react';
import { useDoc } from '@docusaurus/theme-common/internal';
import Head from '@docusaurus/Head';

export default function DocItemMetadata() {
  const { metadata } = useDoc();

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: metadata.title,
    description: metadata.description,
    datePublished: metadata.lastUpdatedAt,
    dateModified: metadata.lastUpdatedAt,
    author: {
      '@type': 'Person',
      name: metadata.lastUpdatedBy || 'Author',
    },
  };

  return (
    <Head>
      <script type="application/ld+json">
        {JSON.stringify(schema)}
      </script>
    </Head>
  );
}
```

## Content Optimization

### Title Optimization

```markdown
<!-- Good titles -->
# Getting Started with AI-Driven Development
# How to Deploy Docusaurus to GitHub Pages
# Complete Guide to Claude Code Setup

<!-- Avoid -->
# Introduction
# Page 1
# Welcome
```

### Description Best Practices

```yaml
# Good: Specific, includes keywords, 150-160 characters
description: Learn how to set up Claude Code for AI-assisted documentation. Step-by-step guide with code examples and best practices.

# Avoid: Too short or generic
description: Learn about setup.
```

### Heading Hierarchy

```markdown
# H1: Page Title (only one per page)

## H2: Major Sections

### H3: Subsections

#### H4: Details (use sparingly)
```

### Internal Linking

```markdown
<!-- Good: Descriptive link text -->
Learn more about [Claude Code configuration](./claude-code-setup).

<!-- Avoid: Generic link text -->
Click [here](./claude-code-setup) to learn more.
```

## Performance Optimization

### Image Optimization

```jsx
// Use next-gen formats and lazy loading
<img
  src="/img/diagram.webp"
  alt="Architecture diagram showing the deployment pipeline"
  loading="lazy"
  width={800}
  height={600}
/>
```

### Code Splitting

```typescript
// Lazy load heavy components
import { lazy, Suspense } from 'react';

const HeavyComponent = lazy(() => import('./HeavyComponent'));

function Page() {
  return (
    <Suspense fallback={<Loading />}>
      <HeavyComponent />
    </Suspense>
  );
}
```

### Bundle Analysis

```bash
# Analyze bundle size
npm run build -- --bundle-analyzer

# Or use source-map-explorer
npx source-map-explorer build/assets/js/*.js
```

## SEO Checklist

### Technical SEO

- [ ] Sitemap generated and submitted
- [ ] robots.txt configured
- [ ] Canonical URLs set
- [ ] HTTPS enabled
- [ ] Mobile responsive
- [ ] Fast loading (< 3s)
- [ ] No broken links

### Content SEO

- [ ] Unique titles for each page
- [ ] Meta descriptions set
- [ ] Keywords in headings
- [ ] Alt text for images
- [ ] Internal links
- [ ] Structured headings

### Schema Markup

- [ ] Website schema
- [ ] Article/TechArticle schema
- [ ] Breadcrumb schema
- [ ] Organization schema

## Monitoring SEO

### Google Search Console

1. Verify your site ownership
2. Submit sitemap
3. Monitor:
   - Index coverage
   - Search performance
   - Core Web Vitals

### Key Metrics

| Metric | Target | Tool |
|--------|--------|------|
| Indexed Pages | 100% | Search Console |
| Core Web Vitals | Pass | PageSpeed Insights |
| Mobile Usability | No errors | Search Console |
| Crawl Errors | 0 | Search Console |

### Search Console Setup

```bash
# Verify domain via DNS
# Add TXT record:
google-site-verification=your-verification-code
```

## Common SEO Issues

### Duplicate Content

```typescript
// Use canonical URLs
const config: Config = {
  themeConfig: {
    metadata: [
      { name: 'canonical', content: 'https://yourdomain.com/docs/page' },
    ],
  },
};
```

### Missing Alt Text

```markdown
<!-- Always include descriptive alt text -->
![Architecture diagram showing CI/CD pipeline with GitHub Actions](/img/architecture.png)
```

### Slow Page Load

```typescript
// Optimize images
import useBaseUrl from '@docusaurus/useBaseUrl';

function OptimizedImage() {
  return (
    <picture>
      <source srcSet={useBaseUrl('/img/hero.webp')} type="image/webp" />
      <img
        src={useBaseUrl('/img/hero.png')}
        alt="Hero image"
        loading="lazy"
      />
    </picture>
  );
}
```

## Next Steps

Explore future possibilities with [RAG Chatbot](./future-rag-chatbot).
