import { useState, useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Analytics } from '../utils/analytics';

const CANDIDATES = Object.freeze([
  { id: 'A', name: 'Candidate A', symbol: '🌿', color: '#68D391' },
  { id: 'B', name: 'Candidate B', symbol: '🌸', color: '#63B3ED' },
  { id: 'C', name: 'Candidate C', symbol: '⚡', color: '#F6AD55' },
  { id: 'D', name: 'Candidate D', symbol: '🔔', color: '#B794F4' },
  { id: 'NOTA', name: 'NOTA',        symbol: '✕',  color: '#8B949E' },
]);

const STEPS = Object.freeze([
  { id: 0, label: 'Officer Check', desc: 'The Presiding Officer verifies your identity and marks your name on the register.' },
  { id: 1, label: 'Ink Mark',      desc: 'Indelible ink is applied to your left index finger to prevent double voting.' },
  { id: 2, label: 'Enter Booth',   desc: 'You enter the voting compartment alone. The EVM awaits your choice.' },
  { id: 3, label: 'Cast Vote',     desc: 'Press the blue button next to your chosen candidate. A beep confirms your vote.' },
  { id: 4, label: 'VVPAT',         desc: 'A paper slip appears for 7 seconds showing the candidate symbol. Verify it.' },
  { id: 5, label: 'Exit',          desc: 'You exit with your ink mark — proof of participation in democracy.' },
]);

function VVPATSlip({ candidate, onDone, reduced }) {
  const [countdown, setCountdown] = useState(7);
  const timerRef = useRef(null);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setCountdown(p => {
        if (p <= 1) { clearInterval(timerRef.current); onDone(); return 0; }
        return p - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [onDone]);

  const isRed = countdown <= 3;

  return (
    <motion.div
      initial={reduced ? false : { y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 50, opacity: 0 }}
      style={{
        background: '#fff', borderRadius: 8, padding: '16px 20px',
        border: `3px solid ${isRed ? '#FC8181' : '#68D391'}`,
        boxShadow: `0 0 24px ${isRed ? 'rgba(252,129,129,0.5)' : 'rgba(104,211,145,0.4)'}`,
        textAlign: 'center', maxWidth: 240, margin: '0 auto',
        transition: 'border-color 0.3s, box-shadow 0.3s',
      }}
      aria-live="polite"
      aria-label={`VVPAT slip showing ${candidate.name}. Disappears in ${countdown} seconds.`}
    >
      <div style={{ fontSize: '0.65rem', color: '#333', letterSpacing: '0.08em', marginBottom: 8 }}>
        ELECTION COMMISSION OF INDIA
      </div>
      <div style={{ fontSize: '2.4rem', marginBottom: 6 }}>{candidate.symbol}</div>
      <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#111', marginBottom: 4 }}>
        {candidate.name}
      </div>
      <div style={{ fontSize: '0.72rem', color: '#555', marginBottom: 12 }}>
        Verify your choice
      </div>
      <div style={{
        fontFamily: 'var(--font-mono)', fontSize: '1.4rem', fontWeight: 700,
        color: isRed ? '#FC8181' : '#38A169',
      }}>
        {countdown}s
      </div>
      <div style={{ fontSize: '0.65rem', color: '#888', marginTop: 4 }}>
        slip disappears automatically
      </div>
    </motion.div>
  );
}

export default function EVMSimulator({ showToast }) {
  const reduced = useReducedMotion();
  const [step, setStep]             = useState(0);
  const [voted, setVoted]           = useState(false);
  const [selected, setSelected]     = useState(null);
  const [showVVPAT, setShowVVPAT]   = useState(false);
  const [beeping, setBeeping]       = useState(false);
  const [done, setDone]             = useState(false);
  const audioRef = useRef(null);

  const playBeep = useCallback(() => {
    if (reduced) return;
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain); gain.connect(ctx.destination);
      osc.frequency.value = 880;
      osc.type = 'sine';
      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
      osc.start(); osc.stop(ctx.currentTime + 0.4);
    } catch { /* AudioContext not available */ }
  }, [reduced]);

  const handleVote = (candidate) => {
    if (voted || step !== 3) return;
    setSelected(candidate);
    setBeeping(true);
    playBeep();
    setVoted(true);
    Analytics.evmVoted();
    setTimeout(() => {
      setBeeping(false);
      setShowVVPAT(true);
      setStep(4);
    }, 600);
  };

  const handleVVPATDone = useCallback(() => {
    if (step !== 4) return; // Prevent double firing
    setShowVVPAT(false);
    setStep(5);
    showToast('Your vote is recorded and sealed! 🗳️', 'success');
    setTimeout(() => setDone(true), 800);
  }, [step, showToast]);

  const reset = () => {
    setStep(0); setVoted(false); setSelected(null);
    setShowVVPAT(false); setBeeping(false); setDone(false);
  };

  const hexToRgba = (hex, alpha) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r},${g},${b},${alpha})`;
  };

  return (
    <div style={{ position: 'relative', width: '100%', minHeight: '100vh', overflow: 'hidden' }}>
      {/* Phase 1 & 3: Background with Pulse Animation */}
      <motion.div
        animate={beeping ? { scale: 1.15, filter: 'blur(3px) brightness(0.55)' } : { scale: 1.05, filter: 'blur(6px) brightness(0.35)' }}
        transition={{ duration: beeping ? 0.1 : 0.8, ease: "easeOut" }}
        style={{
          position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 0,
          backgroundImage: "url('/EVM%20Sim%20Background.jpeg')",
          backgroundSize: 'cover', backgroundPosition: 'center', pointerEvents: 'none'
        }}
      />

      <div style={{ position: 'relative', zIndex: 1, padding: '40px 24px', maxWidth: '640px', margin: '0 auto', paddingBottom: '80px' }}>
        
        {/* Phase 2: Ultra-Premium UI/UX Redesign */}
        
        {/* Step Progress Rail */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '40px' }}>
          {STEPS.map((s) => (
            <div key={s.id} style={{ flex: 1 }}>
              <div style={{
                height: '3px', borderRadius: '1.5px',
                background: step >= s.id ? '#F0F6FC' : 'rgba(255,255,255,0.1)',
                transition: 'background 0.4s ease',
              }} />
            </div>
          ))}
        </div>

        {/* Current step description */}
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={reduced ? false : { opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            style={{ marginBottom: '48px', textAlign: 'center' }}
          >
            <div style={{ fontFamily: "'Inter', sans-serif", fontWeight: 700, fontSize: '0.8rem', color: '#63B3ED', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '8px' }}>
              Stage 0{Math.min(step, STEPS.length - 1) + 1}
            </div>
            <h2 style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500, fontSize: '1.4rem', color: '#F0F6FC', margin: '0 0 12px 0', letterSpacing: '-0.02em' }}>
              {STEPS[Math.min(step, STEPS.length - 1)].label}
            </h2>
            <p style={{ color: 'rgba(139,148,158,0.9)', fontSize: '0.95rem', lineHeight: 1.6, maxWidth: '400px', margin: '0 auto' }}>
              {STEPS[Math.min(step, STEPS.length - 1)].desc}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Steps 0-2: Proceed buttons */}
        {step < 3 && (
          <motion.div style={{ textAlign: 'center' }} initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }}>
            <button
              onClick={() => setStep(p => p + 1)}
              style={{
                padding: '16px 32px', borderRadius: '100px', background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)', color: '#F0F6FC', fontFamily: "'Inter', sans-serif",
                fontSize: '0.95rem', fontWeight: 600, cursor: 'pointer', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
                transition: 'all 0.2s ease', boxShadow: '0 4px 24px rgba(0,0,0,0.2)'
              }}
              onMouseOver={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
              onMouseOut={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
            >
              {step === 0 ? 'Provide ID Document →' : step === 1 ? 'Receive Ink Mark →' : 'Enter Voting Booth →'}
            </button>
          </motion.div>
        )}

        {/* Step 3: EVM Glassmorphism Panel */}
        {step === 3 && (
          <motion.div
            initial={reduced ? false : { opacity: 0, scale: 0.98, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            style={{
              background: 'rgba(13, 17, 23, 0.4)',
              backdropFilter: 'blur(32px)', WebkitBackdropFilter: 'blur(32px)',
              border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: '24px', padding: '32px 24px',
              boxShadow: '0 24px 80px rgba(0,0,0,0.6)'
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {CANDIDATES.map((c) => {
                const isSelected = selected?.id === c.id;
                const isOther = voted && !isSelected;
                return (
                  <motion.button
                    key={c.id}
                    onClick={() => handleVote(c)}
                    disabled={voted}
                    whileHover={!voted ? { scale: 1.02, backgroundColor: 'rgba(255,255,255,0.06)' } : {}}
                    whileTap={!voted ? { scale: 0.98 } : {}}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '20px',
                      background: 'rgba(255,255,255,0.02)',
                      border: '1px solid rgba(255,255,255,0.04)',
                      borderRadius: '16px', padding: '16px 20px',
                      cursor: voted ? 'not-allowed' : 'pointer',
                      opacity: isOther ? 0.3 : 1, transition: 'all 0.3s ease',
                      boxShadow: isSelected ? `0 0 0 1px ${c.color}, 0 0 32px ${hexToRgba(c.color, 0.3)}` : 'none'
                    }}
                  >
                    <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(0,0,0,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.6rem', border: '1px solid rgba(255,255,255,0.05)' }}>
                      {c.symbol}
                    </div>
                    <div style={{ flex: 1, textAlign: 'left' }}>
                      <div style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: '1.1rem', color: '#F0F6FC' }}>
                        {c.name}
                      </div>
                    </div>
                    
                    {/* Premium Hardware Button Area */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                      {/* The tactile blue button */}
                      <div style={{
                        width: '44px', height: '44px', borderRadius: '50%',
                        background: isSelected ? '#1e3a8a' : '#2563eb', 
                        boxShadow: isSelected 
                          ? 'inset 0 4px 8px rgba(0,0,0,0.6)' 
                          : 'inset 0 4px 6px rgba(255,255,255,0.3), inset 0 -4px 6px rgba(0,0,0,0.3), 0 4px 12px rgba(0,0,0,0.4)',
                        border: '1px solid #1e3a8a',
                        transition: 'all 0.1s ease'
                      }} />
                      {/* The red LED indicator */}
                      <div style={{
                        width: '14px', height: '14px', borderRadius: '50%',
                        background: isSelected ? '#ef4444' : '#333',
                        border: '1px solid #222',
                        boxShadow: isSelected ? '0 0 16px #ef4444, 0 0 4px #fff' : 'inset 0 2px 4px rgba(0,0,0,0.5)',
                        transition: 'all 0.1s ease'
                      }} />
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Step 4: VVPAT */}
        {step === 4 && showVVPAT && selected && (
          <div style={{ marginBottom: 20 }}>
            <AnimatePresence>
              <VVPATSlip candidate={selected} onDone={handleVVPATDone} reduced={reduced} />
            </AnimatePresence>
          </div>
        )}

        {/* Step 5 / Done */}
        {(step === 5 || done) && (
          <motion.div
            initial={reduced ? false : { opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            style={{ 
              textAlign: 'center', padding: '40px 24px', 
              background: 'rgba(13, 17, 23, 0.4)', backdropFilter: 'blur(32px)', WebkitBackdropFilter: 'blur(32px)',
              border: '1px solid rgba(255,255,255,0.06)', borderRadius: '24px',
              boxShadow: '0 24px 80px rgba(0,0,0,0.6)'
            }}
          >
            <div style={{ fontSize: '4rem', marginBottom: '16px' }}>🗳️</div>
            <h2 style={{ fontFamily: "'Inter', sans-serif", color: '#68D391', fontSize: '1.6rem', fontWeight: 700, letterSpacing: '-0.03em', marginBottom: '12px' }}>
              Vote Cast Successfully
            </h2>
            <p style={{ color: 'rgba(139,148,158,0.9)', fontSize: '0.95rem', maxWidth: '300px', margin: '0 auto 32px', lineHeight: 1.6 }}>
              Your vote has been recorded and sealed. Democracy wins when every citizen participates.
            </p>
            <button
              onClick={reset}
              style={{
                padding: '12px 28px', borderRadius: '100px', background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)', color: '#F0F6FC', fontFamily: "'Inter', sans-serif",
                fontSize: '0.9rem', fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s ease',
              }}
              onMouseOver={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
              onMouseOut={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
            >
              ↺ Try Again
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
