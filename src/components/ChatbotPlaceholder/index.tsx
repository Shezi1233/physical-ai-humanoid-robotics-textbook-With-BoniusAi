import React from 'react';
import styles from './styles.module.css';

interface ChatbotPlaceholderProps {
  title?: string;
  description?: string;
}

export default function ChatbotPlaceholder({
  title = 'AI Assistant Coming Soon',
  description = "We're building an AI-powered chatbot to help you find answers in our documentation faster.",
}: ChatbotPlaceholderProps): JSX.Element {
  return (
    <div className={styles.placeholder} role="region" aria-label="AI Chatbot placeholder">
      <div className={styles.icon} aria-hidden="true">
        🤖
      </div>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>
      <div className={styles.features}>
        <div className={styles.feature}>
          <span className={styles.featureIcon} aria-hidden="true">
            💬
          </span>
          <span>Ask questions naturally</span>
        </div>
        <div className={styles.feature}>
          <span className={styles.featureIcon} aria-hidden="true">
            🔍
          </span>
          <span>Semantic search</span>
        </div>
        <div className={styles.feature}>
          <span className={styles.featureIcon} aria-hidden="true">
            📚
          </span>
          <span>Sourced answers</span>
        </div>
      </div>
      <p className={styles.cta}>
        In the meantime, use the search bar above or browse the documentation.
      </p>
      <div className={styles.mockChat}>
        <div className={styles.mockInput}>
          <input
            type="text"
            placeholder="Ask a question..."
            disabled
            aria-label="Chat input (disabled - coming soon)"
          />
          <button
            disabled
            aria-label="Send message (disabled - coming soon)"
            className={styles.sendButton}
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
