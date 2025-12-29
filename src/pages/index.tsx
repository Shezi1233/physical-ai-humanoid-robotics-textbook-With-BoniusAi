import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import styles from './index.module.css';

interface FeatureItem {
  title: string;
  icon: string;
  description: string;
}

const FeatureList: FeatureItem[] = [
  {
    title: 'AI-Powered Development',
    icon: '🤖',
    description:
      'Leverage AI tools like Claude Code to accelerate your documentation and development workflow.',
  },
  {
    title: 'Spec-Driven Approach',
    icon: '📋',
    description:
      'Start with clear specifications, then iterate with AI assistance for faster, more consistent results.',
  },
  {
    title: 'Interactive Documentation',
    icon: '✨',
    description:
      'Create engaging documentation with custom React components, code examples, and interactive elements.',
  },
  {
    title: 'Easy Deployment',
    icon: '🚀',
    description:
      'Deploy to GitHub Pages with automated CI/CD pipelines. Your docs are always up to date.',
  },
];

function Feature({ title, icon, description }: FeatureItem) {
  return (
    <div className={clsx('col col--3')}>
      <div className={styles.featureCard}>
        <div className={styles.featureIcon}>{icon}</div>
        <Heading as="h3" className={styles.featureTitle}>
          {title}
        </Heading>
        <p className={styles.featureDescription}>{description}</p>
      </div>
    </div>
  );
}

function HomepageHeader() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <header className={clsx('hero', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className={styles.heroTitle}>
          {siteConfig.title}
        </Heading>
        <p className={styles.heroSubtitle}>{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link
            className="button button--primary button--lg"
            to="/docs/intro"
          >
            Get Started
          </Link>
          <Link
            className="button button--secondary button--lg"
            to="/docs/module-1-introduction/"
          >
            Learn the Basics
          </Link>
        </div>
      </div>
    </header>
  );
}

function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}

function HomepageModules() {
  const modules = [
    {
      number: '01',
      title: 'Introduction to AI',
      description: 'Understanding AI-driven development and its benefits',
      link: '/docs/module-1-introduction/',
    },
    {
      number: '02',
      title: 'Setup & Configuration',
      description: 'Install and configure your development environment',
      link: '/docs/module-2-setup/',
    },
    {
      number: '03',
      title: 'Content Creation',
      description: 'Create documentation with Claude Code and AI workflows',
      link: '/docs/module-3-content-creation/',
    },
    {
      number: '04',
      title: 'Deployment',
      description: 'Build, test, and deploy to production',
      link: '/docs/module-4-deployment/',
    },
  ];

  return (
    <section className={styles.modules}>
      <div className="container">
        <Heading as="h2" className={styles.sectionTitle}>
          Learning Path
        </Heading>
        <p className={styles.sectionSubtitle}>
          Follow our structured modules to master AI-driven development
        </p>
        <div className={styles.moduleGrid}>
          {modules.map((module, idx) => (
            <Link key={idx} to={module.link} className={styles.moduleCard}>
              <span className={styles.moduleNumber}>{module.number}</span>
              <Heading as="h3" className={styles.moduleTitle}>
                {module.title}
              </Heading>
              <p className={styles.moduleDescription}>{module.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home(): JSX.Element {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout
      title="Welcome"
      description={siteConfig.tagline}
    >
      <HomepageHeader />
      <main>
        <HomepageFeatures />
        <HomepageModules />
      </main>
    </Layout>
  );
}
