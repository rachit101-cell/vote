import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MYTHS } from '../data/myths';
import { Analytics } from '../utils/analytics';

function HingedGlassCard({ myth, index, reduced }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleToggle = () => {
    setIsOpen(!isOpen);
    if (!isOpen) Analytics.mythBusted(myth.id);
  };

  // The rotation for the hinge (Front lid)
  let rotateX = 0;
  if (isOpen) {
    rotateX = -115;
  } else if (isHovered) {
    rotateX = -20;
  }

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.8, ease: 'easeOut' }}
      role="button"
      tabIndex={0}
      aria-pressed={isOpen}
      aria-label={`Myth: ${myth.myth}. Click to reveal the fact.`}
      style={{
        perspective: '1500px',
        height: '340px',
        width: '100%',
        position: 'relative',
        transformStyle: 'preserve-3d',
        cursor: 'pointer',
        outline: 'none',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleToggle}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleToggle()}
    >
      {/* The Back Layer (FACT) - Stays perfectly flat */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to bottom right, rgba(20, 184, 166, 0.25), rgba(4, 120, 87, 0.25), rgba(2, 44, 34, 0.4))',
        backdropFilter: 'blur(64px)', WebkitBackdropFilter: 'blur(64px)',
        border: '1px solid rgba(52, 211, 153, 0.4)', // emerald-400/40
        borderRadius: '24px', padding: '32px',
        boxShadow: 'inset 0 0 40px rgba(16, 185, 129, 0.15), 0 8px 32px rgba(16, 185, 129, 0.25)', // emerald trapped glow
        zIndex: 1,
      }}>
        <motion.div
          animate={{ opacity: isOpen ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', pointerEvents: isOpen ? 'auto' : 'none' }}
        >
          <div style={{ fontSize: '0.75rem', color: '#6ee7b7', fontWeight: 600, letterSpacing: '0.3em', textTransform: 'uppercase' }}>FACT</div>
          <p style={{ color: '#e2e8f0', fontSize: '1.125rem', lineHeight: 1.8, fontWeight: 300, fontFamily: "'Inter', sans-serif" }}>
            {myth.fact}
          </p>
          <a
            href={myth.source}
            target="_blank"
            rel="noopener noreferrer"
            onClick={e => e.stopPropagation()}
            style={{ fontSize: '0.85rem', color: '#6ee7b7', textDecoration: 'none', fontWeight: 600 }}
            aria-label={`Official source: ${myth.sourceLabel}`}
          >
            {myth.sourceLabel} ↗
          </a>
        </motion.div>
      </div>

      {/* The Front Layer (MYTH LID) - Hinged at bottom */}
      <motion.div
        animate={{ rotateX, z: 1 }}
        transition={{ type: 'spring', stiffness: 150, damping: (isOpen || isHovered) ? 15 : 25 }}
        style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to bottom right, rgba(236, 72, 153, 0.3), rgba(244, 63, 94, 0.2), rgba(192, 38, 211, 0.3))',
          backdropFilter: 'blur(64px)', WebkitBackdropFilter: 'blur(64px)',
          border: '1px solid rgba(244, 114, 182, 0.5)', // pink-400/50
          borderRadius: '24px', padding: '32px',
          boxShadow: 'inset 0 0 40px rgba(236, 72, 153, 0.15), 0 8px 32px rgba(236, 72, 153, 0.25)', // pink trapped glow
          display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
          transformOrigin: 'bottom center',
          cursor: 'pointer',
          zIndex: 2,
          backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden',
        }}
      >
        <div style={{ fontSize: '0.75rem', color: '#f9a8d4', fontWeight: 600, letterSpacing: '0.3em', textTransform: 'uppercase' }}>MYTH</div>
        <p style={{ color: '#e2e8f0', fontSize: '1.125rem', lineHeight: 1.8, fontWeight: 300, textAlign: 'center', fontFamily: "'Inter', sans-serif" }}>
          "{myth.myth}"
        </p>
        <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', textAlign: 'center', letterSpacing: '0.05em', fontWeight: 600 }}>
          {isOpen ? '' : 'Tap to reveal →'}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function MythBusterPage() {
  const reduced = useReducedMotion();
  const displayMyths = MYTHS.slice(0, 6);

  return (
    <>
      {/* 1. Global Image Background (Outside scrolling container so it never scrolls) */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 0, background: '#000', pointerEvents: 'none' }}>
        <img
          src="/Myths%20Background.webp"
          alt=""
          aria-hidden="true"
          style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.5, filter: 'blur(8px)', transform: 'scale(1.05)' }} />
        {/* Vignette Overlay */}
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.85) 100%)' }} />
      </div>

      {/* Ambient Spotlight Glow (Also fixed outside) */}
      <div
        style={{
          position: 'fixed', inset: 0,
          background: 'radial-gradient(ellipse at top, rgba(74, 4, 78, 0.3) 0%, transparent 60%, rgba(0,0,0,0.8) 100%)',
          filter: 'blur(64px)', zIndex: 1, pointerEvents: 'none'
        }}
      />

      {/* Scrolling Container */}
      <div style={{
        position: 'relative', width: '100%', height: '100vh',
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        padding: '80px 20px 140px', overflowX: 'hidden', overflowY: 'auto',
        perspective: '1500px', scrollBehavior: 'smooth', WebkitOverflowScrolling: 'touch',
        zIndex: 10
      }}>
        {/* Header */}
        <div style={{ zIndex: 10, textAlign: 'center', marginBottom: '80px', position: 'relative' }}>
          <h1 style={{ fontFamily: "'Space Grotesk', 'Outfit', system-ui, sans-serif", fontSize: '3.5rem', fontWeight: 700, margin: '0 0 16px 0', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            <span style={{
              background: 'linear-gradient(to right, #22d3ee, #e879f9, #d946ef)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              color: 'transparent',
              display: 'inline-block'
            }}>
              MYTH SHATTERER
            </span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.5)', margin: 0, fontSize: '1.1rem', letterSpacing: '0.05em', fontFamily: "'Inter', sans-serif" }}>
            Spatial truths. Hover to engage, tap to shatter.
          </p>
        </div>

        {/* Grid Container */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{
            width: '100%', maxWidth: '1100px',
            display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '48px',
            zIndex: 1,
          }}
        >
          {displayMyths.map((myth, i) => (
            <HingedGlassCard key={myth.id} myth={myth} index={i} reduced={reduced} />
          ))}
        </motion.div>
      </div>
    </>
  );
}
