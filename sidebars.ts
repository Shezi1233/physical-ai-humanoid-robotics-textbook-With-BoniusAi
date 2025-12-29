import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';

/**
 * AI-Driven Development Documentation Site
 * Sidebar Configuration
 *
 * Organizes documentation into 4 main modules:
 * 1. Introduction to AI-Driven Development
 * 2. Setup & Configuration
 * 3. Content Creation
 * 4. Deployment & Best Practices
 */
const sidebars: SidebarsConfig = {
  tutorialSidebar: [
    // Home / Getting Started
    {
      type: 'doc',
      id: 'intro',
      label: 'Getting Started',
    },

    // Module 1: Introduction to AI-Driven Development
    {
      type: 'category',
      label: 'Introduction to AI',
      collapsed: false,
      link: {
        type: 'doc',
        id: 'module-1-introduction/index',
      },
      items: [
        'module-1-introduction/ai-in-book-writing',
        'module-1-introduction/benefits',
        'module-1-introduction/spec-driven-principles',
      ],
    },

    // Module 2: Setup & Configuration
    {
      type: 'category',
      label: 'Setup & Configuration',
      collapsed: true,
      link: {
        type: 'doc',
        id: 'module-2-setup/index',
      },
      items: [
        'module-2-setup/installing-speckit',
        'module-2-setup/configuration',
        'module-2-setup/templates',
      ],
    },

    // Module 3: Content Creation
    {
      type: 'category',
      label: 'Content Creation',
      collapsed: true,
      link: {
        type: 'doc',
        id: 'module-3-content-creation/index',
      },
      items: [
        'module-3-content-creation/claude-code-setup',
        'module-3-content-creation/workflows',
        'module-3-content-creation/code-snippets',
        'module-3-content-creation/interactive-components',
      ],
    },

    // Module 4: Deployment & Best Practices
    {
      type: 'category',
      label: 'Deployment',
      collapsed: true,
      link: {
        type: 'doc',
        id: 'module-4-deployment/index',
      },
      items: [
        'module-4-deployment/building-testing',
        'module-4-deployment/github-pages-deployment',
        'module-4-deployment/seo-optimization',
        'module-4-deployment/future-rag-chatbot',
      ],
    },
  ],
};

export default sidebars;
