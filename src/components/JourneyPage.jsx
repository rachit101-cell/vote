import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { NODES } from '../data/nodes';
import { Analytics } from '../utils/analytics';

const NODE_COLORS = [
  '#63B3ED', // 1. Eligibility (blue)
  '#F6AD55', // 2. Registration (gold)
  '#68D391', // 3. Electoral Roll (green)
  '#76E4F7', // 4. Find Booth (cyan)
  '#B794F4', // 5. Day Prep (purple)
  '#FC8181', // 6. Polling Day (coral)
  '#F6AD55', // 7. Strong Room (gold)
  '#68D391'  // 8. Counting Day (green)
];

const TIME_GAPS = [
  "⏱ 5 min",    // 1->2
  "⏱ 10 min",   // 2->3
  "⏱ 3 min",    // 3->4
  "⏱ 5 min",    // 4->5
  "⏱ 15 min",   // 5->6
  "⏱ 2 hrs",    // 6->7
  "⏱ Count day" // 7->8
];

const hexToRgba = (hex, alpha) => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
};

function SnakePath({ isMobile, completedCount }) {
  const height = isMobile ? 1400 : 1700;
  
  return (
    <>
      <svg 
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: `${height}px`, pointerEvents: 'none', zIndex: 0 }}
        viewBox={`0 0 100 ${height}`}
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="pathGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%"   stopColor="#63B3ED"/>
            <stop offset="50%"  stopColor="#F6AD55"/>
            <stop offset="100%" stopColor="#68D391"/>
          </linearGradient>
        </defs>
        
        {[0, 1, 2, 3, 4, 5, 6].map(i => {
          const x1 = isMobile ? (i % 2 === 0 ? 15 : 85) : (i % 2 === 0 ? 20 : 80);
          const x2 = isMobile ? (i % 2 === 0 ? 85 : 15) : (i % 2 === 0 ? 80 : 20);
          const y1 = isMobile ? 120 + i * 160 : 120 + i * 200;
          const y2 = isMobile ? 120 + (i + 1) * 160 : 120 + (i + 1) * 200;
          const cy = (y1 + y2) / 2;
          const d = `M ${x1},${y1} C ${x1},${cy} ${x2},${cy} ${x2},${y2}`;
          
          const isCompleted = i < completedCount;

          return (
            <g key={i}>
              <path 
                d={d}
                stroke="rgba(255,255,255,0.07)"
                strokeWidth="3"
                fill="none"
                strokeDasharray="8 6"
                vectorEffect="non-scaling-stroke"
              />
              {isCompleted && (
                <motion.path 
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  d={d}
                  stroke="url(#pathGradient)"
                  strokeWidth="4"
                  fill="none"
                  vectorEffect="non-scaling-stroke"
                />
              )}
            </g>
          );
        })}
      </svg>
      
      {/* HTML absolute decorations on the path midpoints */}
      {[0, 1, 2, 3, 4, 5, 6].map(i => {
        const x1 = isMobile ? (i % 2 === 0 ? 15 : 85) : (i % 2 === 0 ? 20 : 80);
        const x2 = isMobile ? (i % 2 === 0 ? 85 : 15) : (i % 2 === 0 ? 80 : 20);
        const y1 = isMobile ? 120 + i * 160 : 120 + i * 200;
        const y2 = isMobile ? 120 + (i + 1) * 160 : 120 + (i + 1) * 200;
        const cy = (y1 + y2) / 2;
        const midX = (x1 + x2) / 2;

        return (
          <React.Fragment key={`dec-${i}`}>
            <div style={{
              position: 'absolute', left: `${midX}%`, top: `${cy}px`,
              transform: 'translate(-50%, -50%)',
              width: '8px', height: '8px', borderRadius: '50%',
              background: 'rgba(255,255,255,0.12)', zIndex: 1, pointerEvents: 'none'
            }} />
            {!isMobile && (
              <div style={{
                position: 'absolute', left: `${midX}%`, top: `${cy}px`,
                transform: 'translate(-50%, -50%)',
                width: '130px', padding: '10px 14px', borderRadius: '12px',
                background: 'rgba(13,17,23,0.70)', backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
                border: '1px solid rgba(255,255,255,0.06)',
                fontSize: '0.72rem', color: '#8B949E', textAlign: 'center',
                zIndex: 2, pointerEvents: 'none'
              }}>
                {TIME_GAPS[i]}
              </div>
            )}
          </React.Fragment>
        );
      })}
    </>
  );
}

function StagePanel({ node, index, color, onClose, onComplete, isCompleted, isMobile }) {
  const content = (
    <div style={{
      width: isMobile ? '100%' : '300px',
      borderRadius: isMobile ? '24px 24px 0 0' : '20px',
      background: isMobile ? 'rgba(13,17,23,0.98)' : 'rgba(13,17,23,0.95)',
      border: isMobile ? 'none' : `1px solid ${hexToRgba(color, 0.25)}`,
      borderTop: isMobile ? '1px solid rgba(255,255,255,0.08)' : `1px solid ${hexToRgba(color, 0.25)}`,
      backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)',
      boxShadow: isMobile ? 'none' : `0 0 0 1px ${hexToRgba(color, 0.12)}, 0 20px 60px rgba(0,0,0,0.60), 0 0 80px ${hexToRgba(color, 0.08)}`,
      padding: isMobile ? '20px 24px 40px' : '24px',
      position: 'relative'
    }}>
      {isMobile && (
        <div style={{ width: '36px', height: '4px', borderRadius: '2px', background: 'rgba(255,255,255,0.15)', margin: '0 auto 20px' }} />
      )}
      
      {!isMobile && (
        <button onClick={onClose} style={{
          position: 'absolute', top: '12px', right: '12px',
          width: '28px', height: '28px', borderRadius: '50%',
          background: 'rgba(255,255,255,0.06)', border: 'none', cursor: 'pointer',
          color: '#8B949E', fontSize: '14px',
          display: 'flex', alignItems: 'center', justifyContent: 'center'
        }} onMouseOver={e => e.currentTarget.style.background = 'rgba(255,255,255,0.12)'} onMouseOut={e => e.currentTarget.style.background = 'rgba(255,255,255,0.06)'}>
          ✕
        </button>
      )}

      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
        <div style={{
          width: '44px', height: '44px', borderRadius: '14px',
          background: hexToRgba(color, 0.12), border: `1px solid ${hexToRgba(color, 0.25)}`,
          fontSize: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
          {node.icon}
        </div>
        <div>
          <div style={{ fontFamily: "'Inter', sans-serif", fontWeight: 700, fontSize: '1rem', letterSpacing: '-0.02em', color: '#F0F6FC' }}>
            {node.title}
          </div>
          <div style={{ fontSize: '0.78rem', color: '#8B949E' }}>
            {node.subtitle}
          </div>
        </div>
      </div>

      <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', margin: '0 0 16px 0' }} />

      <p style={{ fontSize: '0.85rem', lineHeight: 1.7, color: '#8B949E', marginBottom: '16px', marginTop: 0 }}>
        {node.description}
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '180px', overflowY: 'auto' }}>
        {node.steps.map((step, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.82rem', color: '#C9D1D9', lineHeight: 1.5 }}>
            <div style={{
              minWidth: '20px', height: '20px', borderRadius: '6px',
              background: hexToRgba(color, 0.10), border: `1px solid ${hexToRgba(color, 0.20)}`,
              fontFamily: "'JetBrains Mono', monospace", fontSize: '0.65rem',
              color: color, fontWeight: 600,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0, marginTop: '1px'
            }}>
              {i + 1}
            </div>
            {step}
          </div>
        ))}
      </div>

      <button
        onClick={!isCompleted ? () => { onComplete(); onClose(); } : undefined}
        style={{
          marginTop: '20px', width: '100%',
          padding: '12px 0', borderRadius: '12px', border: 'none',
          background: isCompleted ? 'rgba(72,187,120,0.15)' : `linear-gradient(135deg, ${hexToRgba(color, 0.7)}, ${color})`,
          color: isCompleted ? '#68D391' : '#000000',
          fontFamily: "'Inter', sans-serif", fontWeight: 700, fontSize: '0.875rem',
          cursor: isCompleted ? 'default' : 'pointer',
          boxShadow: isCompleted ? 'none' : `0 0 24px ${hexToRgba(color, 0.30)}`,
          transition: 'all 0.2s ease'
        }}
        onMouseOver={e => { if(!isCompleted) { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = `0 0 40px ${hexToRgba(color, 0.50)}`; } }}
        onMouseOut={e => { if(!isCompleted) { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = `0 0 24px ${hexToRgba(color, 0.30)}`; } }}
      >
        {isCompleted ? '✓ Completed' : 'Mark Complete'}
      </button>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', marginTop: '12px', fontSize: '0.78rem', color: color, opacity: 0.7, cursor: 'pointer' }}
        onMouseOver={e => e.currentTarget.style.opacity = 1} onMouseOut={e => e.currentTarget.style.opacity = 0.7}
        onClick={() => window.open(node.officialLink, '_blank')}
      >
        🔗 Official Source →
      </div>
    </div>
  );

  if (isMobile) {
    return (
      <AnimatePresence>
        <>
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.60)', backdropFilter: 'blur(8px)', zIndex: 199 }}
            onClick={onClose}
          />
          <motion.div
            initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            style={{ position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 200, maxHeight: '70vh', overflowY: 'auto' }}
          >
            {content}
          </motion.div>
        </>
      </AnimatePresence>
    );
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20, scale: 0.95 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        exit={{ opacity: 0, x: index % 2 === 0 ? -10 : 10, scale: 0.95 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: 'absolute', top: '50%', transform: 'translateY(-50%)',
          left: index % 2 === 0 ? 'calc(100% + 20px)' : 'auto',
          right: index % 2 === 0 ? 'auto' : 'calc(100% + 20px)',
          zIndex: 50
        }}
      >
        {content}
      </motion.div>
    </AnimatePresence>
  );
}

function StageNode({ node, index, completedCount, activeNode, setActiveNode, onComplete, isMobile, reduced }) {
  const color = NODE_COLORS[index];
  const isLocked = index > completedCount;
  const isAvailable = index === completedCount;
  const isCompleted = index < completedCount;
  const isOpen = activeNode === index;

  const x = isMobile ? (index % 2 === 0 ? '15%' : '85%') : (index % 2 === 0 ? '20%' : '80%');
  const y = isMobile ? 120 + index * 160 : 120 + index * 200;

  return (
    <motion.div
      id={`stage-node-${index}`}
      initial={reduced ? false : { opacity: 0, y: 30, scale: 0.8 }}
      animate={reduced ? false : { opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.34, 1.56, 0.64, 1] }}
      style={{
        position: 'absolute',
        left: x, top: y,
        transform: 'translate(-50%, -50%)',
        width: isMobile ? '68px' : '80px',
        zIndex: isOpen ? 100 : 10,
        display: 'flex', flexDirection: 'column', alignItems: 'center'
      }}
    >
      <div style={{ position: 'relative' }}>
        {/* Outer pulse ring for available nodes */}
        {isAvailable && (
          <div style={{
            width: isMobile ? '88px' : '100px', height: isMobile ? '88px' : '100px', borderRadius: '50%',
            position: 'absolute', top: '-10px', left: '-10px',
            background: `radial-gradient(circle, ${hexToRgba(color, 0.25)} 0%, transparent 70%)`,
            animation: 'nodePulse 2.5s ease-in-out infinite'
          }} />
        )}
        
        {/* Steady ring for completed nodes */}
        {isCompleted && (
          <div style={{
            width: isMobile ? '88px' : '100px', height: isMobile ? '88px' : '100px', borderRadius: '50%',
            position: 'absolute', top: '-10px', left: '-10px',
            background: 'radial-gradient(circle, rgba(72,187,120,0.15) 0%, transparent 70%)'
          }} />
        )}

        {/* Main Circle */}
        <motion.div
          style={{
            width: isMobile ? '68px' : '80px', height: isMobile ? '68px' : '80px', borderRadius: '50%',
            background: isLocked ? 'rgba(13,17,23,0.60)' : isCompleted ? 'rgba(72,187,120,0.12)' : 'rgba(13,17,23,0.85)',
            border: `2px solid ${isLocked ? 'rgba(255,255,255,0.08)' : isCompleted ? 'rgba(72,187,120,0.50)' : hexToRgba(color, 0.60)}`,
            backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)',
            boxShadow: isLocked ? 'none' : isCompleted ? '0 0 30px rgba(72,187,120,0.25)' : `0 0 24px ${hexToRgba(color, 0.20)}, 0 4px 16px rgba(0,0,0,0.5)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: isLocked ? 'default' : 'pointer',
            position: 'relative', zIndex: 2
          }}
          whileHover={!isLocked ? { scale: 1.08, borderColor: color, boxShadow: `0 0 40px ${hexToRgba(color, 0.4)}` } : {}}
          animate={isCompleted ? { scale: [1, 1.3, 1] } : {}}
          transition={{ duration: 0.4 }}
          onClick={() => { if(!isLocked) setActiveNode(isOpen ? -1 : index); }}
        >
          <span style={{ fontSize: isMobile ? '28px' : '32px', opacity: isLocked ? 0.4 : 1 }}>
            {isLocked ? '🔒' : isCompleted ? '✅' : node.icon}
          </span>
          
          {!isLocked && (
            <div style={{
              position: 'absolute', top: '-4px', right: '-4px',
              width: '22px', height: '22px', borderRadius: '50%',
              background: isCompleted ? '#48BB78' : color,
              color: '#000', fontFamily: "'JetBrains Mono', monospace",
              fontSize: '0.65rem', fontWeight: 700,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 2px 8px rgba(0,0,0,0.5)'
            }}>
              {isCompleted ? '✓' : `0${index + 1}`}
            </div>
          )}
        </motion.div>
        
        {isOpen && (
          <StagePanel 
            node={node} index={index} color={color} isCompleted={isCompleted}
            onClose={() => setActiveNode(-1)} onComplete={onComplete} isMobile={isMobile}
          />
        )}
      </div>

      <div style={{
        fontFamily: "'Inter', sans-serif", fontSize: '0.88rem', fontWeight: 600,
        color: isLocked ? 'rgba(255,255,255,0.25)' : isCompleted ? '#68D391' : '#F0F6FC',
        textAlign: 'center', marginTop: '10px', letterSpacing: '-0.01em', whiteSpace: 'nowrap',
        width: '160px'
      }}>
        {node.title}
      </div>
      <div style={{
        fontSize: '0.75rem', color: isLocked ? 'transparent' : '#8B949E',
        textAlign: 'center', marginTop: '3px', whiteSpace: 'nowrap'
      }}>
        {node.subtitle}
      </div>
    </motion.div>
  );
}

export default function JourneyPage({ completedNodes, setCompletedNodes, showToast, setCurrentTab }) {
  const [activeNode, setActiveNode] = useState(-1);
  const reduced = useReducedMotion();
  const completedCount = completedNodes.length;
  const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768;

  const markComplete = (nodeIdx) => {
    if (!completedNodes.includes(nodeIdx)) {
      setCompletedNodes(prev => [...prev, nodeIdx]);
      Analytics.journeyNodeComplete(nodeIdx);
      if (!isMobile) showToast(`${NODES[nodeIdx].title} completed! 🎉`, 'success');
      
      // Auto-unlock logic
      if (nodeIdx === completedCount) {
        // Wait for the path animation (0.8s) to almost finish before scrolling to the next stage
        setTimeout(() => {
          const nextNode = document.getElementById(`stage-node-${nodeIdx + 1}`);
          if (nextNode) {
            nextNode.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }, 700);
      }
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'transparent', position: 'relative', width: '100%' }}>
      
      {/* Phase 1 & 2: Processed High-Res Background */}
      <div style={{
        position: 'fixed',
        top: 0, left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 0,
        backgroundImage: "url('/Journey%20Background.jpeg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        filter: 'blur(16px) brightness(0.4) saturate(1.2)',
        transform: 'scale(1.05)',
        pointerEvents: 'none'
      }} />

      <style>{`
        @keyframes nodePulse {
          0%, 100% { transform: scale(1); opacity: 0.6; }
          50% { transform: scale(1.15); opacity: 0.3; }
        }
      `}</style>
      
      {/* Header */}
      <div style={{ position: 'relative', zIndex: 1, padding: '56px 48px 0', textAlign: 'center' }}>
        <div style={{ display: 'inline-flex', padding: '6px 16px', borderRadius: '100px', background: 'rgba(99,179,237,0.08)', border: '1px solid rgba(99,179,237,0.20)', fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#63B3ED', marginBottom: '20px' }}>
          🗳️ YOUR DEMOCRATIC JOURNEY
        </div>
        <h1 style={{ fontFamily: "'Inter', sans-serif", fontWeight: 900, fontSize: 'clamp(2rem, 4vw, 3.2rem)', letterSpacing: '-0.05em', lineHeight: 1.0, color: '#F0F6FC', margin: '0 0 12px 0' }}>
          Your Voting <span style={{ color: '#63B3ED', textShadow: '0 0 40px rgba(99,179,237,0.5)' }}>Journey</span>
        </h1>
        <p style={{ fontSize: '1rem', color: '#8B949E', margin: '0 0 40px 0' }}>
          8 stages from eligibility to result declaration.
        </p>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', padding: '10px 20px', borderRadius: '100px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '1.1rem', fontWeight: 600, color: '#63B3ED' }}>
            {completedCount}
          </div>
          <div style={{ color: '#484F58' }}>/</div>
          <div style={{ fontSize: '0.85rem', color: '#8B949E' }}>
            8 stages
          </div>
        </div>
      </div>

      {/* Snake Path Container */}
      <div style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: '100%', margin: '0 auto', padding: '40px 0 80px', height: isMobile ? '1400px' : '1700px' }}>
        <SnakePath isMobile={isMobile} completedCount={completedCount} />
        
        {NODES.map((node, idx) => (
          <StageNode 
            key={node.id} node={node} index={idx} 
            completedCount={completedCount} 
            activeNode={activeNode} setActiveNode={setActiveNode} 
            onComplete={() => markComplete(idx)}
            isMobile={isMobile} reduced={reduced}
          />
        ))}
      </div>

      {/* Completion Banner */}
      <AnimatePresence>
        {completedCount === 8 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
            style={{ width: '360px', margin: '0 auto 80px', padding: '32px', borderRadius: '24px', textAlign: 'center', background: 'linear-gradient(135deg, rgba(72,187,120,0.10), rgba(99,179,237,0.08))', border: '1px solid rgba(72,187,120,0.25)', boxShadow: '0 0 80px rgba(72,187,120,0.12)', position: 'relative', zIndex: 10 }}
          >
            <div style={{ fontSize: '3rem', marginBottom: '16px' }}>🏆</div>
            <h2 style={{ fontFamily: "'Inter', sans-serif", fontWeight: 900, fontSize: '1.5rem', color: '#68D391', margin: '0 0 8px 0' }}>
              Vote Ready!
            </h2>
            <p style={{ color: '#8B949E', margin: '0 0 24px 0', fontSize: '0.95rem' }}>
              You know all 8 stages of Indian democracy.
            </p>
            <button onClick={() => setCurrentTab?.('quiz')} style={{ padding: '12px 28px', borderRadius: '12px', border: 'none', background: 'linear-gradient(135deg, #4299E1, #63B3ED)', color: '#000', fontWeight: 700, fontFamily: "'Inter', sans-serif", cursor: 'pointer', boxShadow: '0 0 24px rgba(99,179,237,0.4)', transition: 'transform 0.2s ease' }} onMouseOver={e => e.currentTarget.style.transform = 'translateY(-2px)'} onMouseOut={e => e.currentTarget.style.transform = 'none'}>
              Take the Election Quiz →
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
