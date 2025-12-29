---
sidebar_position: 2
title: Claude Code Setup
description: Complete guide to setting up Claude Code for AI-assisted content creation
keywords: [Claude Code, setup, configuration, AI assistant, CLI]
---

# Claude Code Setup

Claude Code is a powerful CLI tool that enables AI-assisted development and content creation. This guide covers setup and configuration.

## What is Claude Code?

Claude Code is Anthropic's official CLI for Claude, designed for:

- **Code assistance** - Generate, review, and refactor code
- **Documentation** - Create and maintain technical documentation
- **Project understanding** - Navigate and understand codebases
- **Task automation** - Automate repetitive development tasks

## Installation

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- API key from Anthropic (or Claude Pro subscription)

### Install via npm

```bash
# Install globally
npm install -g @anthropic-ai/claude-code

# Verify installation
claude --version
```

### Alternative: Use npx

```bash
# Run without installing
npx @anthropic-ai/claude-code
```

## Initial Configuration

### API Key Setup

```bash
# Set API key (Linux/Mac)
export ANTHROPIC_API_KEY="your-api-key-here"

# Set API key (Windows PowerShell)
$env:ANTHROPIC_API_KEY="your-api-key-here"

# Or use Claude Pro authentication
claude auth login
```

### Project Configuration

Create a `CLAUDE.md` file in your project root:

```markdown
# Project Context

This is a documentation site built with Docusaurus.

## Tech Stack
- Docusaurus 3.x
- TypeScript
- Tailwind CSS
- React 18

## Conventions
- Use TypeScript for all code
- Follow ESLint and Prettier rules
- Component files use PascalCase
- Markdown files use kebab-case

## Documentation Style
- Write for intermediate developers
- Include code examples for every concept
- Use clear, concise language
- Include troubleshooting sections
```

## Using Claude Code

### Starting a Session

```bash
# Start in current directory
claude

# Start in specific directory
claude --directory /path/to/project

# Start with specific context
claude --context "Writing React documentation"
```

### Basic Commands

```bash
# Within Claude Code session

# Ask questions
> What does the Modal component do?

# Generate content
> Create documentation for the Button component

# Edit files
> Update the README with installation instructions

# Run commands
> Run the tests and fix any failures
```

### Content Creation Workflow

```mermaid
sequenceDiagram
    participant You
    participant Claude
    participant Files

    You->>Claude: Describe content needs
    Claude->>You: Ask clarifying questions
    You->>Claude: Provide details
    Claude->>Files: Generate draft
    You->>Claude: Request refinements
    Claude->>Files: Update content
    You->>Files: Review and approve
```

## Effective Prompting

### For Documentation

```markdown
# Good prompts for docs

"Create a getting started guide for the authentication module.
- Audience: developers new to the project
- Include: installation, basic usage, common errors
- Length: ~500 words with code examples"

"Document the useAuth hook:
- Parameters and return values
- Usage examples (basic and advanced)
- TypeScript types
- Common pitfalls"
```

### For Code Examples

```markdown
# Good prompts for code

"Create a React component example that:
- Shows a login form
- Handles validation
- Displays error messages
- Uses TypeScript
- Follows our coding conventions"

"Generate test cases for the validateEmail function:
- Valid email formats
- Invalid formats
- Edge cases
- Include both unit and integration tests"
```

### For Refining Content

```markdown
# Refinement prompts

"Make this explanation simpler for beginners"

"Add more code examples to the API section"

"Include error handling in all examples"

"Convert this to a step-by-step tutorial format"
```

## Project-Specific Settings

### .claude Directory

Create project-specific configurations:

```
.claude/
├── settings.json     # Project settings
├── prompts/          # Saved prompts
│   ├── doc-template.md
│   └── code-review.md
└── memory/           # Persistent context
    └── constitution.md
```

### settings.json

```json
{
  "model": "claude-sonnet-4-20250514",
  "context": {
    "includeFiles": [
      "README.md",
      "CLAUDE.md",
      "docs/**/*.md"
    ],
    "excludeFiles": [
      "node_modules/**",
      "build/**"
    ]
  },
  "defaults": {
    "temperature": 0.7,
    "maxTokens": 4096
  }
}
```

## Integration with Development Workflow

### Pre-commit Hook

```bash
#!/bin/bash
# .husky/pre-commit

# Run Claude for documentation check
claude --check "Verify all new code has documentation"
```

### VS Code Integration

Install the Claude Code extension:

1. Open VS Code Extensions
2. Search "Claude Code"
3. Install and configure

```json
// .vscode/settings.json
{
  "claude.apiKey": "${env:ANTHROPIC_API_KEY}",
  "claude.defaultModel": "claude-sonnet-4-20250514",
  "claude.autoSuggest": true
}
```

## Best Practices

### 1. Provide Rich Context

```markdown
# Before asking Claude to write docs

1. Share existing documentation style
2. Explain the target audience
3. Reference similar pages
4. Mention any constraints
```

### 2. Iterate in Steps

```mermaid
flowchart LR
    A[Outline] --> B[Draft]
    B --> C[Review]
    C --> D[Refine]
    D --> E[Polish]
```

### 3. Validate Output

Always verify:

- [ ] Code examples compile/run
- [ ] Links work
- [ ] Facts are accurate
- [ ] Style matches project

### 4. Save Effective Prompts

```markdown
<!-- .claude/prompts/component-doc.md -->
# Component Documentation Prompt

Generate documentation for the {ComponentName} component.

Include:
1. Overview (2-3 sentences)
2. Props table with types
3. Basic usage example
4. Advanced usage with all props
5. Accessibility notes
6. Related components

Style: Technical but approachable
Audience: React developers
Length: 400-600 words
```

## Troubleshooting

### Connection Issues

```bash
# Check API status
curl https://api.anthropic.com/v1/messages \
  -H "x-api-key: $ANTHROPIC_API_KEY" \
  -H "content-type: application/json"

# Reset authentication
claude auth logout
claude auth login
```

### Performance Tips

```markdown
1. Keep context focused - don't include entire codebase
2. Use specific file references
3. Break large tasks into smaller requests
4. Clear session periodically for fresh context
```

### Common Errors

| Error | Cause | Solution |
|-------|-------|----------|
| `API key invalid` | Wrong or expired key | Re-authenticate |
| `Rate limited` | Too many requests | Wait and retry |
| `Context too long` | Too much input | Reduce context |
| `Model unavailable` | Service issue | Check status page |

## Next Steps

With Claude Code configured, learn about [AI-assisted Workflows](./workflows).
