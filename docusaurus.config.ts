import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

/**
 * AI-Driven Development Documentation Site
 * Docusaurus Configuration
 *
 * This configuration follows Constitution principles:
 * - TypeScript for type safety
 * - WCAG 2.1 AA accessibility compliance
 * - Performance optimization (SSG, code splitting)
 * - Dark mode with localStorage persistence
 */

const config: Config = {
  // Site Metadata
  title: 'AI-Driven Development Guide',
  tagline: 'Learn Spec-Driven Development with Claude Code and AI Tools',
  favicon: 'img/favicon.ico',

  // Production URL
  url: 'https://yourusername.github.io',
  baseUrl: '/physical-ai-humanoid-robotics-textbook-With-BoniusAi/',

  // GitHub Pages Deployment
  organizationName: 'yourusername',
  projectName: 'BoniusAI',
  deploymentBranch: 'gh-pages',
  trailingSlash: false,

  // Broken Links Handling
  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  // Docusaurus v4 Future Flags
  future: {
    v4: true,
  },

  // Internationalization
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  // Plugins
  plugins: [
    // Tailwind CSS plugin will be added when available
    // For now, Tailwind is configured via custom.css
  ],

  // Presets
  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          routeBasePath: 'docs',
          breadcrumbs: true,
          showLastUpdateAuthor: true,
          showLastUpdateTime: true,
          editUrl:
            'https://github.com/yourusername/BoniusAI/edit/main/',
        },
        blog: false, // Disable blog for documentation-focused site
        theme: {
          customCss: './src/css/custom.css',
        },
        sitemap: {
          changefreq: 'weekly',
          priority: 0.5,
          ignorePatterns: ['/tags/**'],
          filename: 'sitemap.xml',
        },
      } satisfies Preset.Options,
    ],
  ],

  // Theme Configuration
  themeConfig: {
    // Social Card Image
    image: 'img/social-card.png',

    // Metadata for SEO
    metadata: [
      {
        name: 'keywords',
        content:
          'AI development, Claude Code, Spec-Driven Development, documentation, book writing, content creation',
      },
      {
        name: 'description',
        content:
          'Comprehensive guide to AI-driven development using Claude Code and Spec-Kit Plus for creating technical documentation and books.',
      },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],

    // Color Mode (Dark/Light Theme)
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },

    // Announcement Bar (optional)
    announcementBar: {
      id: 'beta_announcement',
      content:
        'This documentation site is in beta. <a href="https://github.com/yourusername/BoniusAI/issues">Report issues</a> to help us improve!',
      backgroundColor: '#3b82f6',
      textColor: '#ffffff',
      isCloseable: true,
    },

    // Navbar Configuration
    navbar: {
      title: 'AI Dev Guide',
      hideOnScroll: false,
      logo: {
        alt: 'AI-Driven Development Guide Logo',
        src: 'img/logo.svg',
        srcDark: 'img/logo-dark.svg',
        width: 32,
        height: 32,
      },
      items: [
        // Documentation Link
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Documentation',
        },
        // Module Quick Links
        {
          type: 'dropdown',
          label: 'Modules',
          position: 'left',
          items: [
            {
              label: 'Introduction to AI',
              to: '/docs/module-1-introduction/',
            },
            {
              label: 'Setup & Configuration',
              to: '/docs/module-2-setup/',
            },
            {
              label: 'Content Creation',
              to: '/docs/module-3-content-creation/',
            },
            {
              label: 'Deployment',
              to: '/docs/module-4-deployment/',
            },
          ],
        },
        // Search (will be configured later)
        {
          type: 'search',
          position: 'right',
        },
        // GitHub Repository Link
        {
          href: 'https://github.com/yourusername/BoniusAI',
          label: 'GitHub',
          position: 'right',
          'aria-label': 'GitHub repository',
        },
      ],
    },

    // Footer Configuration
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Documentation',
          items: [
            {
              label: 'Getting Started',
              to: '/docs/intro',
            },
            {
              label: 'Module 1: Introduction',
              to: '/docs/module-1-introduction/',
            },
            {
              label: 'Module 2: Setup',
              to: '/docs/module-2-setup/',
            },
            {
              label: 'Module 3: Content Creation',
              to: '/docs/module-3-content-creation/',
            },
            {
              label: 'Module 4: Deployment',
              to: '/docs/module-4-deployment/',
            },
          ],
        },
        {
          title: 'Resources',
          items: [
            {
              label: 'Claude Code',
              href: 'https://claude.ai/code',
            },
            {
              label: 'Anthropic Documentation',
              href: 'https://docs.anthropic.com/',
            },
            {
              label: 'Docusaurus',
              href: 'https://docusaurus.io/',
            },
          ],
        },
        {
          title: 'Community',
          items: [
            {
              label: 'GitHub',
              href: 'https://github.com/yourusername/BoniusAI',
            },
            {
              label: 'Issues',
              href: 'https://github.com/yourusername/BoniusAI/issues',
            },
            {
              label: 'Discussions',
              href: 'https://github.com/yourusername/BoniusAI/discussions',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} AI-Driven Development Guide. Built with Docusaurus.`,
    },

    // Prism Code Highlighting
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: [
        'bash',
        'json',
        'yaml',
        'typescript',
        'python',
        'markdown',
        'jsx',
        'tsx',
        'css',
        'toml',
      ],
    },

    // Table of Contents
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 4,
    },

    // Docs Configuration
    docs: {
      sidebar: {
        hideable: true,
        autoCollapseCategories: true,
      },
    },
  } satisfies Preset.ThemeConfig,

  // Head Tags for SEO and Performance
  headTags: [
    // Preconnect to external resources
    {
      tagName: 'link',
      attributes: {
        rel: 'preconnect',
        href: 'https://fonts.googleapis.com',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossorigin: 'anonymous',
      },
    },
    // Inter font for body text
    {
      tagName: 'link',
      attributes: {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap',
      },
    },
    // JetBrains Mono for code
    {
      tagName: 'link',
      attributes: {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&display=swap',
      },
    },
  ],

  // Scripts (analytics, etc.)
  scripts: [],

  // Stylesheets
  stylesheets: [],

  // Custom Fields (accessible via useDocusaurusContext)
  customFields: {
    description:
      'A comprehensive guide to AI-driven development using Claude Code and Spec-Kit Plus.',
    version: '1.0.0',
  },
};

export default config;
