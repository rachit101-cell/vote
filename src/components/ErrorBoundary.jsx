import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error('[VoteMap ErrorBoundary]', error, info);
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    return (
      <div style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        justifyContent: 'center', minHeight: '40vh', gap: 16, padding: 24,
        color: 'var(--text-secondary)', textAlign: 'center',
      }}>
        <span style={{ fontSize: '2.5rem' }}>⚠️</span>
        <p style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
          Something went wrong in this section.
        </p>
        <p style={{ fontSize: '0.85rem', maxWidth: 320 }}>
          {this.state.error?.message ?? 'An unexpected error occurred.'}
        </p>
        <button
          className="glow-btn"
          onClick={() => this.setState({ hasError: false, error: null })}
        >
          Try Again
        </button>
      </div>
    );
  }
}
