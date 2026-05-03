import React from 'react';

const LoadingScreen = ({ progress }) => {
  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      backgroundColor: '#000000',
      zIndex: 9999,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      transition: 'opacity 0.5s ease',
      opacity: progress >= 100 ? 0 : 1,
      pointerEvents: progress >= 100 ? 'none' : 'auto'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '32px' }}>
        <span style={{ fontSize: '2rem' }}>🗳️</span>
        <span style={{
          fontFamily: 'Inter, sans-serif',
          fontWeight: 900,
          fontSize: '1.8rem',
          letterSpacing: '-0.04em',
          color: 'var(--text-primary)',
        }}>
          Vote<span style={{ color: 'var(--blue-glow)' }}>Map</span>
        </span>
      </div>

      <div style={{ width: '240px', height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px', overflow: 'hidden' }}>
        <div style={{
          width: `${progress}%`,
          height: '100%',
          background: 'var(--blue-glow)',
          transition: 'width 0.2s ease-out'
        }} />
      </div>

      <p style={{
        marginTop: '16px',
        color: 'var(--text-secondary)',
        fontFamily: 'JetBrains Mono, monospace',
        fontSize: '0.85rem'
      }}>
        Loading experience... {progress}%
      </p>
    </div>
  );
};

export default LoadingScreen;
