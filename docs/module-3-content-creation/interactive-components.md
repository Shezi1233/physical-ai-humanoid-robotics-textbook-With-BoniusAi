---
sidebar_position: 5
title: Interactive Components
description: Build engaging documentation with custom React components
keywords: [interactive, components, React, MDX, documentation]
---

# Interactive Components

Interactive components transform static documentation into engaging, hands-on learning experiences. This guide covers building custom components for Docusaurus.

## Why Interactive Components?

| Benefit | Description |
|---------|-------------|
| **Engagement** | Users actively interact with content |
| **Understanding** | Complex concepts become tangible |
| **Retention** | Interactive learning improves memory |
| **Accessibility** | Multiple ways to consume content |

## Built-in Docusaurus Components

### Admonitions

```markdown
:::note
This is a note admonition.
:::

:::tip Pro Tip
Use tips for helpful suggestions.
:::

:::info
Informational content goes here.
:::

:::warning
Warnings alert users to potential issues.
:::

:::danger Critical
Danger alerts for critical information.
:::
```

:::note
This is a note admonition.
:::

:::tip Pro Tip
Use tips for helpful suggestions.
:::

:::warning
Warnings alert users to potential issues.
:::

### Tabs

```jsx
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>
  <TabItem value="npm" label="npm" default>
    npm install package-name
  </TabItem>
  <TabItem value="yarn" label="yarn">
    yarn add package-name
  </TabItem>
  <TabItem value="pnpm" label="pnpm">
    pnpm add package-name
  </TabItem>
</Tabs>
```

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>
  <TabItem value="npm" label="npm" default>

```bash
npm install package-name
```

  </TabItem>
  <TabItem value="yarn" label="yarn">

```bash
yarn add package-name
```

  </TabItem>
  <TabItem value="pnpm" label="pnpm">

```bash
pnpm add package-name
```

  </TabItem>
</Tabs>

### Details/Collapsible

```markdown
<details>
  <summary>Click to expand</summary>

  Hidden content here. This can include:
  - Lists
  - Code blocks
  - Any markdown content

</details>
```

<details>
  <summary>Click to expand</summary>

  Hidden content here. This can include:
  - Lists
  - Code blocks
  - Any markdown content

</details>

## Custom Components

### Accordion Component

Create reusable accordion for FAQs:

```tsx title="src/components/Accordion/index.tsx"
import React, { useState } from 'react';
import styles from './styles.module.css';

interface AccordionItem {
  title: string;
  content: React.ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
  allowMultiple?: boolean;
}

export default function Accordion({
  items,
  allowMultiple = false
}: AccordionProps) {
  const [openItems, setOpenItems] = useState<Set<number>>(new Set());

  const toggleItem = (index: number) => {
    setOpenItems(prev => {
      const next = new Set(allowMultiple ? prev : []);
      if (prev.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

  return (
    <div className={styles.accordion}>
      {items.map((item, index) => (
        <div key={index} className={styles.item}>
          <button
            className={styles.trigger}
            onClick={() => toggleItem(index)}
            aria-expanded={openItems.has(index)}
          >
            <span>{item.title}</span>
            <span className={styles.icon}>
              {openItems.has(index) ? '−' : '+'}
            </span>
          </button>
          {openItems.has(index) && (
            <div className={styles.content}>
              {item.content}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
```

```css title="src/components/Accordion/styles.module.css"
.accordion {
  border: 1px solid var(--ifm-color-emphasis-300);
  border-radius: 0.5rem;
  overflow: hidden;
}

.item {
  border-bottom: 1px solid var(--ifm-color-emphasis-300);
}

.item:last-child {
  border-bottom: none;
}

.trigger {
  width: 100%;
  padding: 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: var(--ifm-background-surface-color);
  border: none;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 500;
  text-align: left;
}

.trigger:hover {
  background: var(--ifm-color-emphasis-100);
}

.icon {
  font-size: 1.25rem;
  font-weight: bold;
}

.content {
  padding: 1rem;
  background: var(--ifm-background-color);
}
```

**Usage in MDX:**

```mdx
import Accordion from '@site/src/components/Accordion';

<Accordion
  items={[
    {
      title: "What is Docusaurus?",
      content: "Docusaurus is a static site generator for documentation."
    },
    {
      title: "How do I deploy?",
      content: "Use GitHub Pages, Vercel, or Netlify."
    }
  ]}
/>
```

### Callout Component

Custom callout with icons:

```tsx title="src/components/Callout/index.tsx"
import React from 'react';
import styles from './styles.module.css';

type CalloutType = 'info' | 'success' | 'warning' | 'error';

interface CalloutProps {
  type?: CalloutType;
  title?: string;
  children: React.ReactNode;
}

const icons: Record<CalloutType, string> = {
  info: 'ℹ️',
  success: '✅',
  warning: '⚠️',
  error: '❌',
};

export default function Callout({
  type = 'info',
  title,
  children
}: CalloutProps) {
  return (
    <div className={`${styles.callout} ${styles[type]}`} role="alert">
      <div className={styles.header}>
        <span className={styles.icon}>{icons[type]}</span>
        {title && <span className={styles.title}>{title}</span>}
      </div>
      <div className={styles.content}>{children}</div>
    </div>
  );
}
```

```css title="src/components/Callout/styles.module.css"
.callout {
  padding: 1rem;
  border-radius: 0.5rem;
  margin: 1rem 0;
  border-left: 4px solid;
}

.info {
  background-color: rgba(59, 130, 246, 0.1);
  border-color: #3b82f6;
}

.success {
  background-color: rgba(34, 197, 94, 0.1);
  border-color: #22c55e;
}

.warning {
  background-color: rgba(234, 179, 8, 0.1);
  border-color: #eab308;
}

.error {
  background-color: rgba(239, 68, 68, 0.1);
  border-color: #ef4444;
}

.header {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
}

.icon {
  font-size: 1.25rem;
}

.title {
  font-weight: 600;
}

.content {
  font-size: 0.95rem;
}
```

### Video Embed Component

Responsive video player:

```tsx title="src/components/VideoEmbed/index.tsx"
import React from 'react';
import styles from './styles.module.css';

interface VideoEmbedProps {
  src: string;
  title: string;
  provider?: 'youtube' | 'vimeo' | 'custom';
}

export default function VideoEmbed({
  src,
  title,
  provider = 'youtube'
}: VideoEmbedProps) {
  const getEmbedUrl = () => {
    if (provider === 'youtube') {
      // Convert youtube.com/watch?v=ID to embed URL
      const videoId = src.match(/(?:v=|\/)([\w-]+)(?:\?|$)/)?.[1];
      return `https://www.youtube.com/embed/${videoId}`;
    }
    if (provider === 'vimeo') {
      const videoId = src.match(/vimeo\.com\/(\d+)/)?.[1];
      return `https://player.vimeo.com/video/${videoId}`;
    }
    return src;
  };

  return (
    <div className={styles.container}>
      <iframe
        className={styles.video}
        src={getEmbedUrl()}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
}
```

```css title="src/components/VideoEmbed/styles.module.css"
.container {
  position: relative;
  width: 100%;
  padding-bottom: 56.25%; /* 16:9 aspect ratio */
  margin: 1rem 0;
  border-radius: 0.5rem;
  overflow: hidden;
}

.video {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border: none;
}
```

### Copy Button for Code

Add copy functionality to code blocks:

```tsx title="src/components/CopyButton/index.tsx"
import React, { useState } from 'react';
import styles from './styles.module.css';

interface CopyButtonProps {
  text: string;
}

export default function CopyButton({ text }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      className={styles.button}
      onClick={handleCopy}
      aria-label={copied ? 'Copied!' : 'Copy to clipboard'}
    >
      {copied ? '✓ Copied!' : 'Copy'}
    </button>
  );
}
```

## Accessibility Best Practices

### Keyboard Navigation

```tsx
// Ensure all interactive elements are keyboard accessible
<button
  onClick={handleClick}
  onKeyDown={(e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      handleClick();
    }
  }}
  tabIndex={0}
>
  Interactive Element
</button>
```

### ARIA Attributes

```tsx
// Add proper ARIA attributes
<div
  role="tablist"
  aria-label="Code examples"
>
  <button
    role="tab"
    aria-selected={activeTab === 'js'}
    aria-controls="panel-js"
    id="tab-js"
  >
    JavaScript
  </button>
</div>
<div
  role="tabpanel"
  id="panel-js"
  aria-labelledby="tab-js"
>
  {/* Content */}
</div>
```

### Focus Management

```tsx
// Manage focus for dynamic content
const contentRef = useRef<HTMLDivElement>(null);

useEffect(() => {
  if (isOpen && contentRef.current) {
    contentRef.current.focus();
  }
}, [isOpen]);
```

## Performance Considerations

### Lazy Loading

```tsx
import React, { lazy, Suspense } from 'react';

// Lazy load heavy components
const VideoEmbed = lazy(() => import('./VideoEmbed'));

function Documentation() {
  return (
    <Suspense fallback={<div>Loading video...</div>}>
      <VideoEmbed src="..." title="Tutorial" />
    </Suspense>
  );
}
```

### Memoization

```tsx
import React, { memo, useMemo } from 'react';

// Memoize expensive components
const ExpensiveComponent = memo(({ data }) => {
  const processed = useMemo(() => {
    return data.map(item => /* expensive operation */);
  }, [data]);

  return <div>{/* render */}</div>;
});
```

## Component Library Structure

```
src/components/
├── Accordion/
│   ├── index.tsx
│   └── styles.module.css
├── Callout/
│   ├── index.tsx
│   └── styles.module.css
├── VideoEmbed/
│   ├── index.tsx
│   └── styles.module.css
├── CopyButton/
│   ├── index.tsx
│   └── styles.module.css
└── index.ts  # Re-export all components
```

```ts title="src/components/index.ts"
export { default as Accordion } from './Accordion';
export { default as Callout } from './Callout';
export { default as VideoEmbed } from './VideoEmbed';
export { default as CopyButton } from './CopyButton';
```

## Next Steps

Continue to [Module 4: Deployment](/docs/module-4-deployment/) to learn how to deploy your interactive documentation.
