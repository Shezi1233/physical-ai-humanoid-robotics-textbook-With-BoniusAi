import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

export default function NotFound(): JSX.Element {
  return (
    <Layout
      title="Page Not Found"
      description="The page you're looking for doesn't exist."
    >
      <main
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '60vh',
          padding: '2rem',
          textAlign: 'center',
        }}
      >
        <h1
          style={{
            fontSize: '6rem',
            fontWeight: 'bold',
            margin: '0',
            color: 'var(--ifm-color-primary)',
          }}
        >
          404
        </h1>
        <h2 style={{ marginTop: '0.5rem', marginBottom: '1rem' }}>
          Page Not Found
        </h2>
        <p
          style={{
            color: 'var(--ifm-font-color-secondary)',
            maxWidth: '400px',
            marginBottom: '2rem',
          }}
        >
          The page you're looking for doesn't exist or has been moved.
          Try using the search or navigation to find what you need.
        </p>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link
            className="button button--primary button--lg"
            to="/"
          >
            Go Home
          </Link>
          <Link
            className="button button--secondary button--lg"
            to="/docs/intro"
          >
            Browse Documentation
          </Link>
        </div>
      </main>
    </Layout>
  );
}
