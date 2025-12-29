# API Contracts & Configuration Schemas

This directory contains TypeScript interfaces and JSON schemas that define the structure of data and configuration files for the Docusaurus documentation site.

## Files

### `entities.ts`
TypeScript type definitions for all core entities used throughout the site:
- **Content Entities**: `Module`, `Page`, `PageFrontmatter`
- **Navigation Entities**: `NavigationItem`, `SidebarConfig`
- **Theme & Preferences**: `Theme`, `ThemePreference`
- **Search Entities**: `SearchIndexRecord`, `SearchQuery`, `SearchHit`
- **Interactive Components**: `AccordionProps`, `TabsProps`, `CalloutProps`, etc.
- **Configuration Entities**: `DocusaurusConfig`, `ThemeConfig`, `NavbarConfig`, `FooterConfig`, `AlgoliaConfig`
- **Metadata Entities**: `Metadata`, `OpenGraphMetadata`, `TwitterCardMetadata`
- **Future Entities**: `Conversation`, `Message`, `RAGQueryRequest`, `RAGQueryResponse` (for RAG chatbot)

### `docusaurus-config.schema.json`
JSON Schema for `docusaurus.config.ts` validation. Use this schema to:
- Validate configuration files during development
- Enable IDE autocomplete and validation
- Document required and optional configuration fields
- Enforce constraints (e.g., URL format, enum values)

**Usage in VS Code**:
Add to `docusaurus.config.json` (if using JSON config):
```json
{
  "$schema": "./specs/001-docusaurus-docs-site/contracts/docusaurus-config.schema.json"
}
```

### `page-frontmatter.schema.json`
JSON Schema for MDX page frontmatter validation. Use this schema to:
- Validate frontmatter in `.md` and `.mdx` files
- Ensure required fields (`title`) are present
- Enforce SEO best practices (description length, keywords count)
- Document available frontmatter options

**Usage in VS Code**:
Install the [YAML extension](https://marketplace.visualstudio.com/items?itemName=redhat.vscode-yaml) and configure in `.vscode/settings.json`:
```json
{
  "yaml.schemas": {
    "./specs/001-docusaurus-docs-site/contracts/page-frontmatter.schema.json": "docs/**/*.{md,mdx}"
  }
}
```

## Usage Examples

### Importing TypeScript Types

```typescript
import type {
  Module,
  Page,
  NavigationItem,
  DocusaurusConfig,
  AccordionProps,
} from '@site/specs/001-docusaurus-docs-site/contracts/entities';

const module1: Module = {
  id: 'module-1-introduction',
  label: 'Introduction to AI',
  position: 1,
  pages: [
    {
      id: 'index',
      title: 'Overview',
      path: 'index.md',
      content: '# Overview\n\nWelcome to the guide.',
    },
  ],
};
```

### Using Page Frontmatter

```mdx
---
title: AI in Book Writing - Complete Guide
description: Learn how AI tools like Claude Code revolutionize content creation for technical books and documentation.
keywords: [AI, book writing, Claude Code, automation]
tags: [ai, introduction]
sidebar_position: 2
image: /img/social-cards/ai-book-writing.png
author: Jane Doe
---

# AI in Book Writing

Content goes here...
```

### Creating Interactive Components

```tsx
import React from 'react';
import type { AccordionProps } from '@site/specs/001-docusaurus-docs-site/contracts/entities';

const Accordion: React.FC<AccordionProps> = ({ title, defaultOpen = false, children }) => {
  const [isOpen, setIsOpen] = React.useState(defaultOpen);

  return (
    <div className="accordion">
      <button onClick={() => setIsOpen(!isOpen)} aria-expanded={isOpen}>
        {title}
      </button>
      {isOpen && <div className="accordion-content">{children}</div>}
    </div>
  );
};

export default Accordion;
```

### Configuring Docusaurus

```typescript
import type { DocusaurusConfig } from '@site/specs/001-docusaurus-docs-site/contracts/entities';

const config: DocusaurusConfig = {
  title: 'AI-Driven Development Guide',
  tagline: 'Learn Spec-Driven Development with Claude Code',
  url: 'https://yourdomain.com',
  baseUrl: '/',
  organizationName: 'yourorg',
  projectName: 'yourrepo',

  themeConfig: {
    navbar: {
      title: 'AI Dev Guide',
      logo: {
        src: 'img/logo.svg',
        alt: 'Logo',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          label: 'Docs',
        },
      ],
    },
  },

  presets: [
    [
      '@docusaurus/preset-classic',
      {
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.ts',
        },
      },
    ],
  ],
};

export default config;
```

## Validation

### TypeScript Type Checking

Run TypeScript type checking to validate code against contracts:
```bash
npx tsc --noEmit
```

### JSON Schema Validation

For JSON configuration files, use a validator like `ajv-cli`:
```bash
npm install -g ajv-cli
ajv validate -s contracts/docusaurus-config.schema.json -d docusaurus.config.json
```

### Frontmatter Validation

Validate MDX frontmatter using a custom script or IDE extension. Example validation script:
```typescript
import Ajv from 'ajv';
import schema from './contracts/page-frontmatter.schema.json';

const ajv = new Ajv();
const validate = ajv.compile(schema);

const frontmatter = {
  title: 'AI in Book Writing',
  description: 'Learn about AI tools for content creation',
  keywords: ['AI', 'book writing'],
};

if (!validate(frontmatter)) {
  console.error('Invalid frontmatter:', validate.errors);
}
```

## Contract Evolution

### Versioning Strategy
- Contracts follow semantic versioning
- Breaking changes require MAJOR version bump
- New optional fields require MINOR version bump
- Documentation updates require PATCH version bump

### Backward Compatibility
- Existing fields must not change type or validation rules without MAJOR version
- New required fields must provide default values for backward compatibility
- Deprecated fields should be marked with `@deprecated` JSDoc comments

### Change Documentation
When updating contracts:
1. Update TypeScript interfaces in `entities.ts`
2. Update corresponding JSON schemas
3. Document changes in this README
4. Update implementation code to match new contracts
5. Run tests to ensure backward compatibility

## Future Enhancements

### Planned Additions
- **Version Control Entities**: `Version`, `VersionedDoc` (for documentation versioning)
- **Analytics Entities**: `PageView`, `SearchQuery`, `UserSession` (for usage tracking)
- **Content Management**: `DraftPage`, `ReviewComment`, `ContentApproval` (for editorial workflow)
- **RAG Chatbot**: Full implementation of `Conversation`, `Message`, `RAGQueryRequest`, `RAGQueryResponse`

### Validation Enhancements
- Add runtime validation using `zod` or `io-ts` for stricter type safety
- Create custom ESLint rules to enforce contract usage
- Add pre-commit hooks to validate frontmatter and configuration files

## References

- [Docusaurus Configuration](https://docusaurus.io/docs/configuration)
- [MDX Frontmatter](https://docusaurus.io/docs/api/plugins/@docusaurus/plugin-content-docs#markdown-frontmatter)
- [JSON Schema](https://json-schema.org/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/)
