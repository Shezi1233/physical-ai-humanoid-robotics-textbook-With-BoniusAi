---
sidebar_position: 4
title: Templates
description: Pre-built templates for consistent content creation in your documentation project
keywords: [templates, content, documentation, MDX, components]
---

# Templates

Templates ensure consistency across your documentation. This guide covers the templates available for AI-driven development.

## Why Use Templates?

| Benefit | Description |
|---------|-------------|
| **Consistency** | Same structure across all content |
| **Speed** | Faster content creation |
| **Quality** | Built-in best practices |
| **AI-Friendly** | Easier for AI to understand and generate |

## Documentation Templates

### Page Template

Basic template for documentation pages:

```text
---
sidebar_position: 1
title: Page Title
description: Brief description for SEO (150-160 characters)
keywords: [keyword1, keyword2, keyword3]
---

# Page Title

Introduction paragraph explaining what this page covers.

## Section 1

Content for section 1.

### Subsection 1.1

More detailed content.

## Section 2

Content for section 2.

## Summary

Key takeaways from this page.

## Next Steps

Links to related content or next pages in the sequence.
```

### Tutorial Template

For step-by-step guides:

```text
---
sidebar_position: 1
title: Tutorial Title
description: Learn how to accomplish a specific task
keywords: [tutorial, guide, how-to]
---

# Tutorial: [Task Name]

**Time:** 15 minutes
**Prerequisites:** List what's needed
**Outcome:** What you'll build/learn

## Overview

Brief description of what this tutorial covers.

## Prerequisites

Before starting, ensure you have:

- [ ] Prerequisite 1
- [ ] Prerequisite 2
- [ ] Prerequisite 3

## Step 1: [First Step]

Explanation of the first step.

## Step 2: [Second Step]

Continue with next steps...

## Verification

How to verify the tutorial was successful.

## Troubleshooting

### Common Issue 1

**Problem:** Description
**Solution:** How to fix

### Common Issue 2

**Problem:** Description
**Solution:** How to fix

## Summary

What was accomplished:

- Accomplishment 1
- Accomplishment 2
- Accomplishment 3

## Next Steps

- Link to next tutorial
- Link to related content
```

### API Reference Template

For documenting APIs:

```text
---
sidebar_position: 1
title: API Name
description: Reference documentation for API Name
keywords: [API, reference, documentation]
---

# API Name

Brief description of the API.

## Overview

| Property | Value |
|----------|-------|
| Base URL | https://api.example.com/v1 |
| Authentication | Bearer Token |
| Rate Limit | 100 requests/minute |

## Authentication

Include authentication code examples here.

## Endpoints

### GET /resource

Retrieves a list of resources.

**Parameters:**

| Name | Type | Required | Description |
|------|------|----------|-------------|
| limit | number | No | Max items (default: 10) |
| offset | number | No | Pagination offset |

**Response:**

Include response examples here.

### POST /resource

Creates a new resource.

**Request Body:** Include schema here.

**Response:** Include response here.

## Error Responses

| Code | Description |
|------|-------------|
| 400 | Bad Request |
| 401 | Unauthorized |
| 404 | Not Found |
| 500 | Server Error |
```

## Component Templates

### React Component Template

```typescript
// src/components/ComponentName/index.tsx
import React from 'react';
import styles from './styles.module.css';

interface ComponentNameProps {
  /** Description of prop */
  title: string;
  /** Optional prop with default */
  variant?: 'primary' | 'secondary';
  /** Children content */
  children: React.ReactNode;
}

/**
 * ComponentName - Brief description of the component
 */
export default function ComponentName({
  title,
  variant = 'primary',
  children,
}: ComponentNameProps): JSX.Element {
  return (
    <div className={`${styles.container} ${styles[variant]}`}>
      <h3 className={styles.title}>{title}</h3>
      <div className={styles.content}>{children}</div>
    </div>
  );
}
```

### Component Styles Template

```css
/* src/components/ComponentName/styles.module.css */
.container {
  padding: 1rem;
  border-radius: 0.5rem;
  margin: 1rem 0;
}

.primary {
  background-color: var(--ifm-color-primary-lightest);
  border: 1px solid var(--ifm-color-primary);
}

.secondary {
  background-color: var(--ifm-background-surface-color);
  border: 1px solid var(--ifm-color-emphasis-300);
}

.title {
  margin: 0 0 0.5rem;
  font-size: 1.1rem;
}

.content {
  font-size: 0.95rem;
}

/* Dark mode */
[data-theme='dark'] .primary {
  background-color: rgba(59, 130, 246, 0.1);
}
```

## Specification Templates

### Feature Specification

```text
# Feature: [Feature Name]

## Overview

Brief description of the feature.

## User Stories

### US1: [Story Title]

**As a** [user type]
**I want** [functionality]
**So that** [benefit]

#### Acceptance Criteria

- [ ] Criterion 1
- [ ] Criterion 2
- [ ] Criterion 3

## Requirements

### Functional Requirements

| ID | Requirement | Priority |
|----|-------------|----------|
| FR1 | Description | Must |
| FR2 | Description | Should |

### Non-Functional Requirements

| ID | Requirement | Target |
|----|-------------|--------|
| NFR1 | Performance | Under 3s load |
| NFR2 | Accessibility | WCAG 2.1 AA |

## Out of Scope

- Item 1
- Item 2

## Dependencies

- Dependency 1
- Dependency 2
```

### Task Template

```text
## Task: [Task ID] - [Task Title]

**Status:** [ ] Not Started | [ ] In Progress | [ ] Done
**Priority:** High | Medium | Low
**Estimate:** [time]

### Description

What needs to be done.

### Acceptance Criteria

- [ ] Criterion 1
- [ ] Criterion 2

### Test Cases

| Test | Input | Expected Output |
|------|-------|-----------------|
| TC1 | input | output |
| TC2 | input | output |

### Notes

Additional context or considerations.
```

## Using Templates with AI

### Effective Prompts

When using AI to generate content from templates:

```text
Using the Tutorial Template, create a guide for:
- Topic: Setting up ESLint in a React project
- Audience: Intermediate developers
- Include: Code examples, common issues
- Length: ~1000 words
```

### Template Customization

Ask AI to adapt templates:

```text
Modify the API Reference Template to include:
- GraphQL queries instead of REST
- TypeScript type definitions
- Error handling examples
```

## Template Best Practices

### 1. Keep Templates Simple

Use clear, predictable structures without excessive nesting.

### 2. Include Examples

Always provide concrete examples alongside template placeholders.

### 3. Document Placeholders

Clearly mark what needs to be replaced:

- `[TITLE]` - Replace with your page title
- `[DESCRIPTION]` - 150-160 character description
- `[CONTENT]` - Main page content

## Next Steps

With templates ready, continue to [Module 3: Content Creation](/docs/module-3-content-creation/) to start creating content with AI assistance.
