---
sidebar_position: 4
title: Code Snippets
description: Best practices for creating effective code examples in documentation
keywords: [code snippets, examples, syntax highlighting, documentation]
---

# Code Snippets

Effective code examples are the backbone of technical documentation. This guide covers best practices for creating clear, useful code snippets.

## Code Block Basics

### Syntax Highlighting

Docusaurus supports syntax highlighting via Prism:

````markdown
```javascript
const greeting = 'Hello, World!';
console.log(greeting);
```
````

**Supported Languages:**

| Language | Code | Language | Code |
|----------|------|----------|------|
| JavaScript | `js`, `javascript` | TypeScript | `ts`, `typescript` |
| JSX | `jsx` | TSX | `tsx` |
| Python | `python`, `py` | Bash | `bash`, `shell` |
| JSON | `json` | YAML | `yaml` |
| CSS | `css` | HTML | `html` |
| Markdown | `md`, `markdown` | SQL | `sql` |

### Title and Metadata

Add titles to code blocks:

````markdown
```typescript title="src/utils/validation.ts"
export function validateEmail(email: string): boolean {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}
```
````

Result:

```typescript title="src/utils/validation.ts"
export function validateEmail(email: string): boolean {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}
```

### Line Highlighting

Highlight specific lines:

````markdown
```typescript {2,4-5}
function processUser(user: User) {
  // This line is highlighted
  const name = user.name;
  // These lines
  // are also highlighted
  return name.toUpperCase();
}
```
````

```typescript {2,4-5}
function processUser(user: User) {
  // This line is highlighted
  const name = user.name;
  // These lines
  // are also highlighted
  return name.toUpperCase();
}
```

### Line Numbers

Show line numbers:

````markdown
```typescript showLineNumbers
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount(c => c + 1)}>
      Count: {count}
    </button>
  );
}
```
````

```typescript showLineNumbers
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount(c => c + 1)}>
      Count: {count}
    </button>
  );
}
```

## Best Practices

### 1. Complete, Runnable Examples

```typescript title="Complete Example"
// Good: Complete and runnable
import { useState, useEffect } from 'react';

interface User {
  id: number;
  name: string;
  email: string;
}

function UserProfile({ userId }: { userId: number }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/users/${userId}`)
      .then(res => res.json())
      .then(data => {
        setUser(data);
        setLoading(false);
      });
  }, [userId]);

  if (loading) return <div>Loading...</div>;
  if (!user) return <div>User not found</div>;

  return (
    <div>
      <h1>{user.name}</h1>
      <p>{user.email}</p>
    </div>
  );
}
```

### 2. Progressive Disclosure

Start simple, add complexity:

```typescript title="Step 1: Basic Usage"
// Start with the simplest case
const [count, setCount] = useState(0);
```

```typescript title="Step 2: With Initial Value"
// Add initial value
const [count, setCount] = useState(10);
```

```typescript title="Step 3: With TypeScript"
// Add TypeScript types
const [count, setCount] = useState<number>(0);
```

```typescript title="Step 4: With Callback"
// Use callback for complex updates
setCount(prevCount => prevCount + 1);
```

### 3. Show Don't Tell

```typescript title="Bad: Just Telling"
// useState manages state in functional components
// It returns an array with the current state and a setter function
```

```typescript title="Good: Showing with Comments"
// useState returns [currentValue, setterFunction]
const [count, setCount] = useState(0);
//     ^^^^^  ^^^^^^^^             ^
//     |      |                    └── Initial value
//     |      └── Function to update state
//     └── Current state value
```

### 4. Error Handling Examples

Always show error handling:

```typescript title="With Error Handling"
async function fetchUser(id: number): Promise<User> {
  try {
    const response = await fetch(`/api/users/${id}`);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Failed to fetch user:', error);
    throw error; // Re-throw for caller to handle
  }
}
```

### 5. Before/After Comparisons

```typescript title="Before: Direct Mutation (Wrong)"
// This won't trigger a re-render!
const addItem = () => {
  items.push(newItem); // ❌ Direct mutation
  setItems(items);     // ❌ Same reference
};
```

```typescript title="After: Immutable Update (Correct)"
// This correctly triggers a re-render
const addItem = () => {
  setItems([...items, newItem]); // ✅ New array reference
};
```

## Multi-File Examples

### Tabs for Related Files

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>
  <TabItem value="component" label="Component" default>

```tsx title="Button.tsx"
import React from 'react';
import styles from './Button.module.css';

interface ButtonProps {
  variant?: 'primary' | 'secondary';
  children: React.ReactNode;
  onClick?: () => void;
}

export function Button({
  variant = 'primary',
  children,
  onClick
}: ButtonProps) {
  return (
    <button
      className={`${styles.button} ${styles[variant]}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
```

  </TabItem>
  <TabItem value="styles" label="Styles">

```css title="Button.module.css"
.button {
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 0.25rem;
  cursor: pointer;
  font-size: 1rem;
  transition: background-color 0.2s;
}

.primary {
  background-color: #3b82f6;
  color: white;
}

.secondary {
  background-color: #e5e7eb;
  color: #374151;
}
```

  </TabItem>
  <TabItem value="usage" label="Usage">

```tsx title="App.tsx"
import { Button } from './Button';

function App() {
  return (
    <div>
      <Button variant="primary" onClick={() => alert('Clicked!')}>
        Primary Button
      </Button>
      <Button variant="secondary">
        Secondary Button
      </Button>
    </div>
  );
}
```

  </TabItem>
</Tabs>

## Code Snippet Patterns

### Pattern: API Request/Response

```typescript title="Request"
const response = await fetch('/api/users', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`,
  },
  body: JSON.stringify({
    name: 'John Doe',
    email: 'john@example.com',
  }),
});
```

```json title="Response (Success)"
{
  "id": 123,
  "name": "John Doe",
  "email": "john@example.com",
  "createdAt": "2024-01-15T10:30:00Z"
}
```

```json title="Response (Error)"
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Email already exists",
    "details": {
      "field": "email"
    }
  }
}
```

### Pattern: Configuration

```typescript title="Full Configuration with Comments"
const config = {
  // Required: API base URL
  baseUrl: 'https://api.example.com',

  // Optional: Request timeout in milliseconds (default: 30000)
  timeout: 5000,

  // Optional: Retry configuration
  retry: {
    attempts: 3,        // Number of retry attempts
    delay: 1000,        // Delay between retries (ms)
    backoff: 'exponential', // 'linear' | 'exponential'
  },

  // Optional: Headers sent with every request
  headers: {
    'X-API-Version': '2024-01',
  },
};
```

### Pattern: Type Definitions

```typescript title="Type Definition with JSDoc"
/**
 * User object returned from the API
 */
interface User {
  /** Unique identifier */
  id: number;

  /** User's display name */
  name: string;

  /** User's email address */
  email: string;

  /** Account creation timestamp */
  createdAt: Date;

  /** User's role in the system */
  role: 'admin' | 'user' | 'guest';

  /** Optional profile information */
  profile?: {
    avatar?: string;
    bio?: string;
  };
}
```

## Testing Code Examples

### Validate Examples Run

```bash
# Extract and run code examples
npm run validate-snippets
```

### Example Test Setup

```typescript title="__tests__/snippets.test.ts"
import { extractCodeBlocks } from '../utils/docs';

describe('Documentation Code Examples', () => {
  const blocks = extractCodeBlocks('docs/**/*.md');

  blocks.forEach((block, index) => {
    it(`Example ${index + 1} should be valid`, () => {
      expect(() => {
        // Validate syntax
        new Function(block.code);
      }).not.toThrow();
    });
  });
});
```

## Common Mistakes to Avoid

### 1. Incomplete Examples

```typescript title="Bad: Missing Imports"
// Missing: import { useState } from 'react';
function Counter() {
  const [count, setCount] = useState(0); // ❌ useState not defined
}
```

### 2. Outdated Syntax

```typescript title="Bad: Class Components (Outdated)"
class Counter extends React.Component {
  state = { count: 0 };
  // Prefer functional components with hooks
}
```

### 3. No Error Handling

```typescript title="Bad: No Error Handling"
// This will crash if the fetch fails
const data = await fetch('/api/data').then(r => r.json());
```

### 4. Magic Values

```typescript title="Bad: Magic Numbers"
setTimeout(callback, 86400000); // What does this number mean?
```

```typescript title="Good: Named Constants"
const ONE_DAY_MS = 24 * 60 * 60 * 1000;
setTimeout(callback, ONE_DAY_MS);
```

## Next Steps

Learn how to create [Interactive Components](./interactive-components) to enhance your documentation.
