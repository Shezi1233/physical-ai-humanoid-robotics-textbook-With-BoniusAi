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

const ariaLabels: Record<CalloutType, string> = {
  info: 'Information',
  success: 'Success',
  warning: 'Warning',
  error: 'Error',
};

export default function Callout({
  type = 'info',
  title,
  children,
}: CalloutProps): JSX.Element {
  return (
    <div
      className={`${styles.callout} ${styles[type]}`}
      role="alert"
      aria-label={ariaLabels[type]}
    >
      <div className={styles.header}>
        <span className={styles.icon} aria-hidden="true">
          {icons[type]}
        </span>
        {title && <span className={styles.title}>{title}</span>}
      </div>
      <div className={styles.content}>{children}</div>
    </div>
  );
}
