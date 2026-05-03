import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { TIMELINE } from '../data/timeline.jsx';
import { Analytics } from '../utils/analytics';

export default function TimelinePage() {
  const reduced = useReducedMotion();
  const [activePhase, setActivePhase] = useState(0);

  const phase = TIMELINE[activePhase];

  const handlePhase = (i) => {
    setActivePhase(i);
    Analytics.timelineViewed(TIMELINE[i].phase);
  };

  return (
    <div style={{ paddingBottom: 24, isolation: 'isolate' }}>
      {/* 1. The Fixed Background Container */}
      <div 
        className="fixed inset-0 overflow-hidden pointer-events-none"
        style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: -1, overflow: 'hidden', pointerEvents: 'none' }}
      >
        {/* 2. The Background Image */}
        <img 
          src="/Timeline_Background.jpeg" 
          alt="Timeline Cinematic Background" 
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 1 }}
        />
        {/* 3. The Dark Vignette */}
        <div 
          style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.85) 100%)' }}
        />
      </div>

      {/* 4. Main Content Wrapper */}
      <div className="relative z-10" style={{ position: 'relative', zIndex: 10 }}>
        {/* Header */}
      <div className="page-container" style={{ paddingBottom: 0 }}>
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ marginBottom: 24, paddingTop: 20 }}
        >
          <h1 style={{ fontSize: '2.5rem', fontWeight: 900, marginBottom: 8, letterSpacing: '-0.02em' }}>
            <span style={{ background: 'linear-gradient(to right, #f0fdfa, #fde68a, #f59e0b)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Election Timeline
            </span>
          </h1>
          <p style={{ color: '#94a3b8', fontWeight: 300, letterSpacing: '0.025em', fontSize: '1.125rem' }}>
            3 phases of the democratic process.
          </p>
        </motion.div>

        {/* Phase Tabs (Glowing Pill Container) */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 24, background: 'rgba(0,0,0,0.2)', padding: 6, borderRadius: 24, border: '1px solid rgba(255,255,255,0.05)' }}>
          {TIMELINE.map((ph, i) => {
            const active = activePhase === i;
            return (
              <button
                key={ph.phase}
                onClick={() => handlePhase(i)}
                aria-pressed={active}
                aria-label={ph.phaseLabel}
                style={{
                  flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
                  background: active ? 'rgba(255,255,255,0.08)' : 'transparent',
                  border: active ? '1px solid rgba(255,255,255,0.1)' : '1px solid transparent',
                  borderRadius: 16, padding: '12px 16px', cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: active ? '0 0 15px rgba(251,191,36,0.1)' : 'none',
                  color: active ? '#f1f5f9' : '#94a3b8',
                  fontWeight: active ? 600 : 500,
                  outline: 'none',
                  WebkitTapHighlightColor: 'transparent',
                }}
                onMouseOver={(e) => {
                  if (!active) {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
                    e.currentTarget.style.color = '#e2e8f0';
                  }
                }}
                onMouseOut={(e) => {
                  if (!active) {
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.color = '#94a3b8';
                  }
                }}
              >
                <div style={{
                  width: 28, height: 28, borderRadius: '50%',
                  background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.85rem', flexShrink: 0,
                }}>
                  {ph.icon}
                </div>
                <span style={{ 
                  fontFamily: 'var(--font-mono)', 
                  letterSpacing: '0.05em', 
                  textTransform: 'uppercase', 
                  fontSize: '0.8rem' 
                }}>
                  {ph.phaseLabel}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Horizontal Cards Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activePhase}
          initial={reduced ? false : { opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          style={{ width: '100%' }}
        >
          <div 
            className="no-scrollbar"
            style={{ 
              display: 'flex', gap: 24, overflowX: 'auto', scrollSnapType: 'x mandatory', 
              padding: '16px 24px 32px 24px', WebkitOverflowScrolling: 'touch',
              transform: 'translateZ(0)' // Force GPU composite for scroll track
            }}
          >
            {phase.events.map((ev, i) => (
              <motion.div
                key={ev.id}
                initial={reduced ? false : { opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.03, duration: 0.2 }}
                style={{
                  background: 'rgba(0,0,0,0.4)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  boxShadow: '0 0 30px rgba(255,255,255,0.05)',
                  borderRadius: 24, padding: 24,
                  display: 'flex', flexDirection: 'column', gap: 16,
                  minWidth: 320, maxWidth: 350, flexShrink: 0,
                  scrollSnapAlign: 'center', position: 'relative', overflow: 'hidden',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                  willChange: 'transform' // Prevent repaints during scroll
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(251,191,36,0.5)';
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow = '0 10px 40px -10px rgba(251,191,36,0.15)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 0 30px rgba(255,255,255,0.05)';
                }}
              >
                {/* 1. Card Background Image (Blurred Liquid Metal) */}
                <div 
                  style={{ 
                    position: 'absolute', inset: 0, zIndex: 0, 
                    backgroundImage: 'url(/Flashcard_timeline_Background.jpeg)', 
                    backgroundSize: 'cover', backgroundPosition: 'center', 
                    opacity: 0.4, filter: 'blur(2px)', transform: 'scale(1.05)',
                    willChange: 'transform'
                  }} 
                />

                {/* 2. Text-Protection Gradient */}
                <div 
                  style={{ position: 'absolute', inset: 0, zIndex: 10, background: 'linear-gradient(to bottom, rgba(0,0,0,0.8), rgba(0,0,0,0.2), rgba(0,0,0,0.9))', pointerEvents: 'none' }} 
                />

                {/* Card Content Wrapper (Must be above image and gradient) */}
                <div style={{ position: 'relative', zIndex: 20, display: 'flex', flexDirection: 'column', gap: 16, height: '100%' }}>
                  
                  {/* Top Section: Icon Puck & Date Badge */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ 
                      width: 56, height: 56, borderRadius: 16,
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '1.5rem', flexShrink: 0,
                      boxShadow: 'inset 0 0 20px rgba(255,255,255,0.02)'
                    }}>
                      {ev.icon}
                    </div>
                    <div style={{
                      fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#fde047',
                      background: 'rgba(251,191,36,0.1)',
                      padding: '6px 12px', borderRadius: 9999,
                      border: '1px solid rgba(251,191,36,0.2)'
                    }}>
                      {ev.when}
                    </div>
                  </div>

                  {/* Title & Description (Icy Contrast) */}
                  <div>
                    <h3 style={{ fontSize: '1.5rem', fontWeight: 500, color: '#f8fafc', marginBottom: 8, letterSpacing: '-0.02em', textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>
                      {ev.title}
                    </h3>
                    <p style={{ color: '#cbd5e1', fontSize: '0.875rem', lineHeight: 1.6 }}>
                      {ev.description}
                    </p>
                  </div>

                  {/* Info Footer well */}
                  <div style={{
                    marginTop: 'auto', background: 'rgba(0,0,0,0.4)',
                    borderRadius: 16, padding: 16,
                    border: '1px solid rgba(255,255,255,0.05)',
                    fontSize: '0.75rem', color: '#cbd5e1',
                    display: 'flex', gap: 12, alignItems: 'flex-start',
                    backdropFilter: 'blur(8px)'
                  }}>
                    <span style={{ fontSize: '1rem', flexShrink: 0 }}>ℹ️</span>
                    <p style={{ margin: 0, lineHeight: 1.5 }}>{ev.detail}</p>
                  </div>

                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Footer Text */}
      <div className="page-container" style={{ paddingTop: 12 }}>
        <p style={{ fontSize: '0.72rem', color: '#64748b', fontFamily: 'var(--font-mono)', textAlign: 'center' }}>
          {phase.events.length} EVENTS IN {phase.phaseLabel.toUpperCase()} PHASE
        </p>
      </div>
      </div>
    </div>
  );
}
