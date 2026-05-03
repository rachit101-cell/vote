import { useState, useMemo, useRef } from 'react';
import { motion, useReducedMotion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { ProgressRing } from './shared';
import { Analytics } from '../utils/analytics';

const CHECKLIST_ITEMS = Object.freeze([
  { id:'age',     label:'18+ years old',                   phase:'eligibility', icon:'🎂' },
  { id:'citizen', label:'Indian citizen',                  phase:'eligibility', icon:'🇮🇳' },
  { id:'form6',   label:'Submitted Form 6',                phase:'registration', icon:'📝' },
  { id:'epic',    label:'Received EPIC/Voter ID',          phase:'registration', icon:'🪪' },
  { id:'roll',    label:'Name on electoral roll',          phase:'electoral-roll', icon:'📋' },
  { id:'booth',   label:'Polling booth known',             phase:'polling-day', icon:'🏫' },
  { id:'id',      label:'Valid ID ready',                  phase:'polling-day', icon:'🆔' },
  { id:'vvpat',   label:'Understand VVPAT slip',           phase:'polling-day', icon:'✅' },
]);

const AXES = ['eligibility', 'registration', 'electoral-roll', 'polling-day'];

const AXIS_LABELS = {
  'eligibility':   'Eligibility',
  'registration':  'Registration',
  'electoral-roll':'Roll Check',
  'polling-day':   'Polling Day',
};

function RadarChart({ items, size = 160 }) {
  const phases = Object.keys(AXIS_LABELS);
  const n = phases.length;
  const center = size / 2;
  const r = size * 0.35;

  const points = phases.map((phase, i) => {
    const angle = (i / n) * 2 * Math.PI - Math.PI / 2;
    const phaseItems = items.filter(it => it.phase === phase);
    // Base core size so it always has area, even if only 1 axis is active
    const rawScore = phaseItems.filter(it => it.done).length / (phaseItems.length || 1);
    const score = 0.15 + (rawScore * 0.85);
    
    // Dynamically push text away from the chart center
    let anchor = "middle";
    let dx = 0;
    let dy = 0;
    const offset = 18; 
    
    if (Math.abs(Math.cos(angle)) > 0.5) {
      anchor = Math.cos(angle) > 0 ? "start" : "end";
      dx = Math.cos(angle) > 0 ? offset : -offset;
    } else {
      dy = Math.sin(angle) > 0 ? offset : -offset;
    }

    return {
      x: center + r * score * Math.cos(angle),
      y: center + r * score * Math.sin(angle),
      lx: center + r * Math.cos(angle),
      ly: center + r * Math.sin(angle),
      anchor,
      dx,
      dy,
      label: AXIS_LABELS[phase],
    };
  });

  const polygon = points.map(p => `${p.x},${p.y}`).join(' ');

  return (
    <svg width={size} height={size} aria-label="Vote readiness radar chart" style={{ overflow: 'visible' }}>
      <defs>
        <filter id="radar-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
        <filter id="text-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#000" floodOpacity="0.8"/>
        </filter>
      </defs>
      {[0.33, 0.66, 1].map(scale => (
        <polygon
          key={scale}
          points={phases.map((_, i) => {
            const a = (i / n) * 2 * Math.PI - Math.PI / 2;
            return `${center + r * scale * Math.cos(a)},${center + r * scale * Math.sin(a)}`;
          }).join(' ')}
          fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth={1}
        />
      ))}
      {phases.map((_, i) => {
        const a = (i / n) * 2 * Math.PI - Math.PI / 2;
        return (
          <line
            key={i} x1={center} y1={center}
            x2={center + r * Math.cos(a)} y2={center + r * Math.sin(a)}
            stroke="rgba(255,255,255,0.1)" strokeWidth={1}
          />
        );
      })}
      <polygon
        points={polygon}
        fill="rgba(0,255,255,0.15)"
        stroke="#0ff"
        strokeWidth={2}
        filter="url(#radar-glow)"
        style={{ transition: 'all 0.5s ease-in-out' }}
      />
      {points.map((p, i) => (
        <text
          key={i} x={p.lx} y={p.ly} dx={p.dx} dy={p.dy}
          textAnchor={p.anchor} dominantBaseline="middle"
          fill="#ffffff" fontSize={11} fontWeight={300}
          fontFamily="'Inter', 'Space Grotesk', system-ui, sans-serif" letterSpacing="0.1em"
          filter="url(#text-shadow)"
        >
          {p.label.toUpperCase()}
        </text>
      ))}
    </svg>
  );
}

export default function ChecklistPage({ checklistItems, toggleChecklist }) {
  const reduced = useReducedMotion();
  const items = checklistItems ?? CHECKLIST_ITEMS;
  const donePct = Math.round((items.filter(i => i.done).length / items.length) * 100);

  const [isPulsing, setIsPulsing] = useState(false);

  const handleToggle = (id) => {
    const item = items.find(i => i.id === id);
    const willBeDone = !item.done;
    
    toggleChecklist(id);
    const newPct = Math.round((items.filter(i => i.id === id ? willBeDone : i.done).length / items.length) * 100);
    Analytics.checklistUpdated(newPct);

    if (willBeDone) {
      setIsPulsing(true);
      setTimeout(() => setIsPulsing(false), 500);
    }
  };

  const phases = useMemo(() => {
    return AXES.map(phase => {
      const groupItems = items.filter(i => i.phase === phase);
      const doneCount = groupItems.filter(i => i.done).length;
      return {
        phase,
        label: AXIS_LABELS[phase],
        items: groupItems,
        doneCount,
        total: groupItems.length
      };
    });
  }, [items]);

  const cardRef = useRef(null);
  
  // Use raw motion values for exact cursor position
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Use springs to smooth out the 3D physics during scrolling and fast mouse movement
  const springConfig = { damping: 30, stiffness: 100, mass: 1 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [-300, 300], [2, -2]);
  const rotateY = useTransform(smoothX, [-300, 300], [-2, 2]);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div style={{
      position: 'relative', width: '100%', height: '100vh',
      background: '#000000',
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      padding: '100px 40px 80px', overflowX: 'hidden', overflowY: 'auto',
      perspective: '1200px', scrollBehavior: 'smooth', WebkitOverflowScrolling: 'touch'
    }}>
      
      {/* Massive Glowing Cyan Orb Background */}
      <div style={{
        position: 'absolute', top: '10%', left: '50%', transform: 'translate(-50%, 0)',
        width: '60vw', height: '60vw', maxWidth: '800px', maxHeight: '800px',
        background: '#0ff', filter: 'blur(120px)', opacity: 0.15, zIndex: 0,
        pointerEvents: 'none'
      }} />

      {/* The Haptic Pulse Overlay */}
      <motion.div
        animate={{ opacity: isPulsing ? 0.3 : 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(circle at center, rgba(0,255,255,0.4) 0%, transparent 60%)',
          pointerEvents: 'none', zIndex: 1
        }}
      />

      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: reduced ? 0 : rotateX,
          rotateY: reduced ? 0 : rotateY,
          width: '100%', maxWidth: '1200px',
          zIndex: 2, transformStyle: 'preserve-3d',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '64px'
        }}
      >
        {/* THE MONOLITH (Top Center) */}
        <motion.div
          animate={{ y: [-4, 4, -4] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            background: 'rgba(255, 255, 255, 0.02)',
            backdropFilter: 'blur(64px)', WebkitBackdropFilter: 'blur(64px)',
            border: '1px solid rgba(255, 255, 255, 0.05)',
            boxShadow: '0 20px 50px rgba(0,0,0,0.5), inset 0 0 40px rgba(255,255,255,0.01)',
            borderRadius: '999px', // Pill-shaped
            padding: '32px 64px', width: '100%', maxWidth: '1000px',
            transform: 'translateZ(40px)'
          }}
        >
          {/* Left: Minimalist Title */}
          <div style={{ flex: 1 }}>
            <h1 style={{ fontFamily: "'Space Grotesk', 'Outfit', system-ui, sans-serif", fontSize: '2rem', fontWeight: 300, color: '#fff', margin: '0 0 4px 0', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
              Vote Checklist
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.4)', margin: 0, fontSize: '0.9rem', letterSpacing: '0.05em' }}>
              8 ITEMS TO READINESS
            </p>
          </div>

          {/* Center: Reactor Dial */}
          <motion.div 
            animate={{ scale: isPulsing ? 1.05 : 1 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
            style={{ flex: 1, display: 'flex', justifyContent: 'center', position: 'relative' }}
          >
            <div style={{ position: 'relative', filter: 'drop-shadow(0 0 20px rgba(0,255,255,0.4))' }}>
              <svg height={180} width={180} style={{ display: 'block' }}>
                <circle stroke="rgba(255,255,255,0.1)" strokeWidth={4} fill="transparent" r={86} cx={90} cy={90} />
                <circle stroke="#0ff" strokeWidth={4} fill="transparent" r={86} cx={90} cy={90} 
                  strokeDasharray={`${86 * 2 * Math.PI} ${86 * 2 * Math.PI}`} 
                  style={{ strokeDashoffset: (86 * 2 * Math.PI) - (donePct / 100) * (86 * 2 * Math.PI), transition: 'stroke-dashoffset 0.5s ease-in-out' }} 
                  strokeLinecap="round" transform="rotate(-90 90 90)" />
              </svg>
              <div style={{
                position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center'
              }}>
                <div style={{ fontSize: '2.5rem', fontWeight: 700, color: '#fff', fontFamily: "'Orbitron', 'Share Tech Mono', 'SF Mono', 'Roboto Mono', monospace", letterSpacing: '0.05em', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {donePct}<span style={{ fontSize: '1.2rem', opacity: 0.5, fontWeight: 500, marginLeft: '4px' }}>%</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Wireframe Pentagon Radar */}
          <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-end' }}>
            <RadarChart items={items} size={160} />
          </div>
        </motion.div>

        {/* THE HOVERING DECK (Bottom) */}
        <div style={{ 
          display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '32px', 
          width: '100%', transform: 'translateZ(20px)' 
        }}>
          {phases.map((grp, colIdx) => (
            <motion.div
              key={grp.phase}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + colIdx * 0.15, duration: 0.8, ease: "easeOut" }}
              style={{
                flex: '1 1 240px', maxWidth: '300px',
                background: 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(0,0,0,0.6) 100%)',
                backdropFilter: 'blur(64px)', WebkitBackdropFilter: 'blur(64px)',
                border: '1px solid rgba(255,255,255,0.05)',
                boxShadow: '0 20px 50px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.1)',
                borderRadius: '32px', padding: '32px 24px',
                display: 'flex', flexDirection: 'column', gap: '20px'
              }}
            >
              {/* Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '16px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: 500, color: '#fff', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                  {grp.label}
                </span>
                <div style={{
                  fontSize: '0.7rem', fontWeight: 700, color: grp.doneCount === grp.total ? '#68D391' : 'rgba(255,255,255,0.3)',
                  background: grp.doneCount === grp.total ? 'rgba(104,211,145,0.15)' : 'rgba(255,255,255,0.03)',
                  border: `1px solid ${grp.doneCount === grp.total ? 'rgba(104,211,145,0.3)' : 'rgba(255,255,255,0.05)'}`,
                  padding: '4px 10px', borderRadius: '100px'
                }}>
                  {grp.doneCount}/{grp.total}
                </div>
              </div>

              {/* Items */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {grp.items.map((item) => (
                  <motion.button
                    key={item.id}
                    onClick={() => handleToggle(item.id)}
                    role="checkbox"
                    aria-checked={item.done}
                    aria-label={item.label}
                    whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.05)' }}
                    whileTap={{ scale: 0.98 }}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '16px', width: '100%',
                      background: 'transparent', border: '1px solid transparent', padding: '12px',
                      borderRadius: '16px', cursor: 'pointer', textAlign: 'left',
                      transition: 'border-color 0.2s',
                      opacity: item.done ? 0.6 : 1
                    }}
                  >
                    <motion.div 
                      animate={item.done ? { scale: [1, 1.2, 1], filter: 'brightness(1.5)' } : {}}
                      transition={{ duration: 0.3 }}
                      style={{
                        width: '22px', height: '22px', borderRadius: '50%', flexShrink: 0,
                        border: `1.5px solid ${item.done ? '#68D391' : 'rgba(255,255,255,0.15)'}`,
                        background: item.done ? 'rgba(104,211,145,0.1)' : 'transparent',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        boxShadow: item.done ? '0 0 15px rgba(104,211,145,0.4)' : 'none',
                        transition: 'all 0.3s'
                      }}
                    >
                      {item.done && <span style={{ color: '#68D391', fontSize: '0.75rem', fontWeight: 900 }}>✓</span>}
                    </motion.div>
                    <span style={{
                      fontSize: '0.85rem', color: '#fff', fontFamily: "'Inter', sans-serif",
                      fontWeight: 400, letterSpacing: '0.02em',
                      textDecoration: item.done ? 'line-through' : 'none',
                      textDecorationColor: 'rgba(255,255,255,0.3)'
                    }}>
                      {item.label}
                    </span>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
