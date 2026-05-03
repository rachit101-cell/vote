import React, { useState } from 'react';

export default function FloatingAIButton({ setCurrentTab }) {
  const [isHovered, setIsHovered] = useState(false);
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 640;

  return (
    <div style={{
      position: 'fixed',
      bottom: isMobile ? '20px' : '28px',
      right: isMobile ? '16px' : '28px',
      zIndex: 200
    }}>
      <style>{`
        @keyframes aiPulse {
          0%, 100% { transform: scale(1); opacity: 0.5; }
          50% { transform: scale(1.15); opacity: 0; }
        }
      `}</style>
      
      {/* Tooltip */}
      <div style={{
        position: 'absolute',
        bottom: 'calc(100% + 10px)',
        right: 0,
        whiteSpace: 'nowrap',
        padding: '7px 14px',
        borderRadius: '10px',
        background: 'rgba(13,17,23,0.95)',
        border: '1px solid rgba(99,179,237,0.25)',
        fontFamily: "'Inter', sans-serif",
        fontSize: '0.78rem',
        fontWeight: 600,
        color: '#F0F6FC',
        letterSpacing: '-0.01em',
        pointerEvents: 'none',
        opacity: isHovered ? 1 : 0,
        transform: isHovered ? 'translateY(0)' : 'translateY(4px)',
        transition: 'all 0.2s ease',
        zIndex: 201
      }}>
        🤖 Ask AI Guide
        <div style={{
          position: 'absolute',
          top: '100%',
          right: '20px',
          borderLeft: '6px solid transparent',
          borderRight: '6px solid transparent',
          borderTop: '6px solid rgba(99,179,237,0.25)'
        }} />
      </div>

      <button
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={() => setCurrentTab('chat')}
        style={{
          width: isMobile ? '52px' : '58px',
          height: isMobile ? '52px' : '58px',
          borderRadius: '50%',
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #3182CE 0%, #63B3ED 100%)',
          boxShadow: isHovered 
            ? '0 0 0 0 rgba(99,179,237,0.4), 0 12px 32px rgba(0,0,0,0.5), 0 0 48px rgba(99,179,237,0.40)'
            : '0 0 0 0 rgba(99,179,237,0.4), 0 8px 24px rgba(0,0,0,0.5), 0 0 32px rgba(99,179,237,0.25)',
          transform: isHovered ? 'scale(1.10) translateY(-2px)' : 'scale(1) translateY(0)',
          transition: 'all 0.3s ease',
          position: 'relative',
          padding: 0
        }}
        onMouseDown={e => e.currentTarget.style.transform = 'scale(0.95)'}
        onMouseUp={e => e.currentTarget.style.transform = 'scale(1.10) translateY(-2px)'}
        aria-label="Ask AI Guide"
      >
        <div style={{
          position: 'absolute',
          inset: '-4px',
          borderRadius: '50%',
          border: '2px solid rgba(99,179,237,0.45)',
          animation: 'aiPulse 2.5s ease-in-out infinite',
          pointerEvents: 'none'
        }} />
        <span style={{ fontSize: '26px' }}>🤖</span>
      </button>
    </div>
  );
}
