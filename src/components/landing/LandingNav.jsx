import React, { useState } from 'react';

const LandingNav = ({ setCurrentTab }) => {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  return (
    <>
      {/* Floating Logo (Top Left) */}
      <div style={{
        position: 'fixed',
        top: isMobile ? '16px' : '20px',
        left: isMobile ? '16px' : '24px',
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        pointerEvents: 'auto'
      }}>
        <span style={{ fontSize: '28px' }}>🪷</span>
        <span style={{
          fontFamily: "'Inter', sans-serif",
          fontWeight: 900,
          fontSize: isMobile ? '1rem' : '1.25rem',
          letterSpacing: '-0.04em',
          textShadow: '0 2px 20px rgba(0,0,0,0.8)'
        }}>
          <span style={{ color: '#F0F6FC' }}>Vote</span>
          <span style={{ color: '#63B3ED' }}>Map</span>
        </span>
      </div>

      {/* Floating Buttons (Top Right) */}
      <div style={{
        position: 'fixed',
        top: isMobile ? '12px' : '16px',
        right: isMobile ? '12px' : '24px',
        zIndex: 100,
        display: 'flex',
        gap: '12px',
        alignItems: 'center',
        pointerEvents: 'auto'
      }}>
        <button 
          onClick={() => setCurrentTab?.('chat')}
          style={{
            padding: isMobile ? '8px 14px' : '10px 22px',
            borderRadius: '12px',
            border: '1.5px solid rgba(99,179,237,0.55)',
            background: 'rgba(8,11,16,0.45)',
            backdropFilter: 'blur(16px) saturate(180%)',
            WebkitBackdropFilter: 'blur(16px) saturate(180%)',
            color: '#63B3ED',
            fontFamily: "'Inter', sans-serif",
            fontWeight: 600,
            fontSize: isMobile ? '0.8rem' : '0.875rem',
            letterSpacing: '-0.01em',
            cursor: 'pointer',
            transition: 'all 0.2s ease'
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.background = 'rgba(99,179,237,0.15)';
            e.currentTarget.style.borderColor = 'rgba(99,179,237,0.85)';
            e.currentTarget.style.boxShadow = '0 0 24px rgba(99,179,237,0.30)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.background = 'rgba(8,11,16,0.45)';
            e.currentTarget.style.borderColor = 'rgba(99,179,237,0.55)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >Ask AI</button>
        <button 
          onClick={() => setCurrentTab?.('journey')}
          style={{
            padding: isMobile ? '8px 14px' : '10px 22px',
            borderRadius: '12px',
            border: 'none',
            background: 'linear-gradient(135deg, #3182CE 0%, #63B3ED 100%)',
            color: '#000000',
            fontFamily: "'Inter', sans-serif",
            fontWeight: 700,
            fontSize: isMobile ? '0.8rem' : '0.875rem',
            letterSpacing: '-0.01em',
            cursor: 'pointer',
            boxShadow: '0 0 28px rgba(99,179,237,0.40), 0 4px 16px rgba(0,0,0,0.50)',
            transition: 'all 0.2s ease'
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.background = 'linear-gradient(135deg, #63B3ED 0%, #90CDF4 100%)';
            e.currentTarget.style.boxShadow = '0 0 44px rgba(99,179,237,0.60), 0 6px 20px rgba(0,0,0,0.5)';
            e.currentTarget.style.transform = 'translateY(-1px)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.background = 'linear-gradient(135deg, #3182CE 0%, #63B3ED 100%)';
            e.currentTarget.style.boxShadow = '0 0 28px rgba(99,179,237,0.40), 0 4px 16px rgba(0,0,0,0.50)';
            e.currentTarget.style.transform = 'translateY(0)';
          }}
        >Start My Journey</button>
      </div>
    </>
  );
};

export default LandingNav;
