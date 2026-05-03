import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Analytics } from '../utils/analytics';

const TABS = Object.freeze([
  { id: 'home',     label: 'Home',     icon: '🏠' },
  { id: 'journey',  label: 'Journey',  icon: '🗺️' },
  { id: 'chat',     label: 'AI Guide', icon: '🤖' },
  { id: 'evm',      label: 'EVM Sim',  icon: '🖥️' },
  { id: 'myths',    label: 'Myths',    icon: '💡' },
  { id: 'checklist',label: 'Checklist',icon: '✅' },
  { id: 'quiz',     label: 'Quiz',     icon: '🎯' },
  { id: 'timeline', label: 'Timeline', icon: '📅' },
]);

export function Header({ currentTab, setCurrentTab }) {
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isTablet = windowWidth < 900;
  const isMobile = windowWidth < 640;

  const headerTabs = TABS.filter(t => t.id !== 'chat');
  const visibleTabs = isMobile ? headerTabs.filter(t => ['home', 'journey', 'myths', 'checklist', 'quiz'].includes(t.id)) : headerTabs;
  const overflowTabs = isMobile ? headerTabs.filter(t => ['evm', 'timeline'].includes(t.id)) : [];

  const handleTab = (id) => {
    setCurrentTab(id);
    Analytics.tabChange(id);
    setDropdownOpen(false);
  };

  return (
    <header
      role="banner"
      style={{
        position: 'fixed', top: 0, left: 0, right: 0,
        height: '60px', zIndex: 100,
        background: 'rgba(8,11,16,0.88)',
        backdropFilter: 'blur(24px) saturate(180%)',
        WebkitBackdropFilter: 'blur(24px) saturate(180%)',
        borderBottom: '1px solid rgba(255,255,255,0.07)',
        display: 'flex', alignItems: 'center',
        padding: '0 24px', gap: 0,
      }}
    >
      {/* LEFT SECTION — Logo */}
      <div style={{ flexShrink: 0, display: 'flex', alignItems: 'center', gap: '10px', marginRight: '32px' }}>
        <span style={{ fontSize: '28px', lineHeight: 1 }}>🗳️</span>
        {!isMobile && (
          <span style={{ fontFamily: "'Inter', sans-serif", fontWeight: 900, fontSize: '1.15rem', letterSpacing: '-0.04em' }}>
            <span style={{ color: '#F0F6FC' }}>Vote</span>
            <span style={{ color: '#63B3ED' }}>Map</span>
          </span>
        )}
      </div>

      {/* CENTER SECTION — Nav Tabs */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: isTablet ? '0' : '2px' }}>
        {visibleTabs.map(tab => {
          const active = currentTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => handleTab(tab.id)}
              style={{
                display: 'flex', alignItems: 'center', gap: '6px',
                padding: isTablet ? '8px 10px' : '6px 14px',
                borderRadius: '10px', cursor: 'pointer',
                background: active ? 'rgba(99,179,237,0.10)' : 'transparent',
                border: active ? '1px solid rgba(99,179,237,0.18)' : '1px solid transparent',
                color: active ? '#F0F6FC' : 'rgba(139,148,158,0.75)',
                transition: 'all 0.2s ease', whiteSpace: 'nowrap', position: 'relative'
              }}
              onMouseOver={e => {
                if (!active) {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
                  e.currentTarget.style.color = '#F0F6FC';
                }
              }}
              onMouseOut={e => {
                if (!active) {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.color = 'rgba(139,148,158,0.75)';
                }
              }}
            >
              <span style={{ fontSize: isTablet ? '18px' : '15px' }}>{tab.icon}</span>
              {!isTablet && (
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.8rem', fontWeight: 500, letterSpacing: '-0.01em' }}>
                  {tab.label}
                </span>
              )}
              {active && (
                <div style={{
                  position: 'absolute', bottom: '-1px', left: '50%', transform: 'translateX(-50%)',
                  width: '16px', height: '2px', borderRadius: '2px 2px 0 0',
                  background: '#63B3ED', boxShadow: '0 0 8px rgba(99,179,237,0.8)'
                }} />
              )}
            </button>
          );
        })}

        {isMobile && overflowTabs.length > 0 && (
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              aria-label="More pages"
              aria-expanded={dropdownOpen}
              aria-haspopup="true"
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                padding: '8px 10px', borderRadius: '10px', border: 'none', cursor: 'pointer',
                background: dropdownOpen ? 'rgba(255,255,255,0.06)' : 'transparent',
                color: '#F0F6FC', transition: 'all 0.2s ease'
              }}
            >
              •••
            </button>
            
            <AnimatePresence>
              {dropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  style={{
                    position: 'absolute', top: '48px', right: '8px',
                    background: 'rgba(13,17,23,0.98)', border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '12px', padding: '8px', display: 'flex', flexDirection: 'column', gap: '4px',
                    minWidth: '140px', boxShadow: '0 10px 40px rgba(0,0,0,0.5)'
                  }}
                >
                  {overflowTabs.map(tab => {
                    const active = currentTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => handleTab(tab.id)}
                        style={{
                          display: 'flex', alignItems: 'center', gap: '8px',
                          padding: '10px 12px', borderRadius: '8px', border: 'none', cursor: 'pointer',
                          background: active ? 'rgba(99,179,237,0.10)' : 'transparent',
                          color: active ? '#63B3ED' : '#F0F6FC', textAlign: 'left',
                          fontFamily: "'Inter', sans-serif", fontSize: '0.85rem', fontWeight: 500
                        }}
                        onMouseOver={e => !active && (e.currentTarget.style.background = 'rgba(255,255,255,0.06)')}
                        onMouseOut={e => !active && (e.currentTarget.style.background = 'transparent')}
                      >
                        <span style={{ fontSize: '16px' }}>{tab.icon}</span>
                        {tab.label}
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* RIGHT SECTION — Badge */}
      <div style={{ flexShrink: 0, minWidth: '100px', display: 'flex', justifyContent: 'flex-end' }}>
        <div style={{
          padding: '5px 12px', borderRadius: '100px',
          background: 'rgba(99,179,237,0.06)', border: '1px solid rgba(99,179,237,0.15)',
          fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase',
          color: 'rgba(99,179,237,0.60)'
        }}>
          🇮🇳 ECI
        </div>
      </div>
    </header>
  );
}

/** Reusable glow button */
export function GlowButton({ children, onClick, variant = 'blue', style = {}, ...props }) {
  const variantClass = variant === 'gold' ? 'glow-btn-gold' : variant === 'green' ? 'glow-btn-green' : '';
  return (
    <button
      className={`glow-btn ${variantClass}`}
      onClick={onClick}
      style={style}
      {...props}
    >
      {children}
    </button>
  );
}

/** Toast notification */
export function Toast({ toast, onDismiss }) {
  const colors = { success: 'var(--green-glow)', error: 'var(--red-glow)', info: 'var(--blue-glow)', gold: 'var(--gold-glow)' };
  const c = colors[toast.type] ?? colors.info;

  return (
    <motion.div
      key={toast.id}
      initial={{ opacity: 0, y: 60, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 40, scale: 0.88 }}
      role="alert"
      aria-live="polite"
      onClick={onDismiss}
      style={{
        position: 'fixed', bottom: 84, left: '50%',
        transform: 'translateX(-50%)',
        background: 'var(--bg-elevated)',
        border: `1px solid ${c}40`,
        boxShadow: `0 0 20px ${c}30`,
        color: 'var(--text-primary)',
        borderRadius: 12,
        padding: '12px 20px',
        fontSize: '0.875rem',
        fontWeight: 600,
        maxWidth: 'min(340px, 90vw)',
        cursor: 'pointer',
        zIndex: 200,
        display: 'flex', alignItems: 'center', gap: 10,
        whiteSpace: 'nowrap',
      }}
    >
      <span style={{ color: c }}>●</span>
      {toast.message}
    </motion.div>
  );
}

/** Progress ring for readiness score */
export function ProgressRing({ value, max = 100, size = 80, stroke = 6, color = 'var(--blue-glow)' }) {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const pct = Math.min(value / max, 1);
  return (
    <svg width={size} height={size} aria-label={`${Math.round(pct * 100)}% complete`}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--border-subtle)" strokeWidth={stroke} />
      <circle
        cx={size / 2} cy={size / 2} r={r} fill="none"
        stroke={color} strokeWidth={stroke}
        strokeDasharray={circ}
        strokeDashoffset={circ * (1 - pct)}
        strokeLinecap="round"
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
        style={{ transition: 'stroke-dashoffset 0.8s cubic-bezier(0.16,1,0.3,1)' }}
      />
      <text
        x="50%" y="50%" dominantBaseline="middle" textAnchor="middle"
        fill="var(--text-primary)" fontSize={size * 0.2} fontFamily="var(--font-mono)" fontWeight="600"
      >
        {Math.round(pct * 100)}%
      </text>
    </svg>
  );
}
