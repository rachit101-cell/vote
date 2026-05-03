import { useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion, useMotionValue, useTransform } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { QUIZ } from '../data/quiz';
import { Analytics } from '../utils/analytics';

const COLORS = { 0: 'var(--green-glow)', 1: 'var(--blue-glow)', 2: 'var(--gold-glow)', 3: 'var(--red-glow)' };

function Particle({ x, y, color }) {
  const dir = `translate(${(Math.random()-0.5)*160}px, ${(Math.random()-0.5)*160}px)`;
  return (
    <div style={{
      position:'absolute', left:x, top:y,
      width:8, height:8, borderRadius:'50%', background:color,
      '--p-dir': dir,
      animation:'particleBurst 0.7s cubic-bezier(0.16,1,0.3,1) both',
      pointerEvents:'none', zIndex:10,
    }} />
  );
}

function LevelSelect({ onSelect, reduced }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } }
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      style={{ width: '100%', maxWidth: 440, margin: '0 auto', textAlign: 'center', paddingTop: 20 }}
    >
      <motion.h1 
        variants={itemVariants}
        style={{ fontSize: '2.5rem', fontWeight: 900, marginBottom: 8, letterSpacing: '-0.02em' }}
      >
        <span style={{ background: 'linear-gradient(to bottom, #ffffff, #f0fdfa, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginRight: '0.25rem' }}>Civic</span>
        <span style={{ background: 'linear-gradient(to right, #fde68a, #f59e0b)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Quiz</span>
      </motion.h1>
      <motion.p 
        variants={itemVariants}
        style={{ color: '#94a3b8', fontWeight: 300, letterSpacing: '0.025em', fontSize: '1.125rem', marginBottom: 40 }}
      >
        4 levels · 32 questions · Swipe the cards.
      </motion.p>

      <div style={{ display:'flex', flexDirection:'column', gap: 16 }}>
        {QUIZ.map((level, i) => (
          <motion.button
            key={level.level}
            variants={itemVariants}
            whileHover={reduced ? {} : { y: -4, backgroundColor: 'rgba(255,255,255,0.06)', borderColor: 'rgba(251,191,36,0.3)', boxShadow: '0 10px 40px -10px rgba(251,191,36,0.15)' }}
            whileTap={reduced ? {} : { scale: 0.98 }}
            onClick={() => onSelect(i)}
            style={{
              display:'flex', alignItems:'center', justifyContent: 'space-between',
              background: 'rgba(255,255,255,0.03)',
              backdropFilter: 'blur(40px)', WebkitBackdropFilter: 'blur(40px)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 24, padding: 24, cursor: 'pointer',
              textAlign:'left', width:'100%',
              transition: 'all 0.3s ease',
              outline: 'none',
              WebkitTapHighlightColor: 'transparent',
            }}
            onMouseOver={(e) => {
              const iconBox = e.currentTarget.querySelector('.glass-puck');
              const chevron = e.currentTarget.querySelector('.chevron-icon');
              if (iconBox) iconBox.style.boxShadow = `0 0 20px ${COLORS[i]}, inset 0 0 20px rgba(255,255,255,0.05)`;
              if (chevron) { chevron.style.transform = 'translateX(4px)'; chevron.style.color = '#fff'; }
            }}
            onMouseOut={(e) => {
              const iconBox = e.currentTarget.querySelector('.glass-puck');
              const chevron = e.currentTarget.querySelector('.chevron-icon');
              if (iconBox) iconBox.style.boxShadow = `inset 0 0 20px rgba(255,255,255,0.02)`;
              if (chevron) { chevron.style.transform = 'translateX(0)'; chevron.style.color = '#64748b'; }
            }}
            aria-label={`Start Level ${level.level}: ${level.title}`}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
              <div 
                className="glass-puck"
                style={{ 
                  width: 56, height: 56, borderRadius: 16, 
                  background: 'rgba(255,255,255,0.05)', 
                  border: '1px solid rgba(255,255,255,0.1)', 
                  display: 'flex', alignItems: 'center', justifyContent: 'center', 
                  fontSize: '1.5rem', flexShrink: 0,
                  boxShadow: 'inset 0 0 20px rgba(255,255,255,0.02)',
                  transition: 'box-shadow 0.3s ease'
                }}
              >
                {level.icon}
              </div>
              <div>
                <div style={{ fontWeight: 600, color: '#f1f5f9', fontSize: '1.25rem', marginBottom: 4 }}>
                  {level.title}
                </div>
                <div style={{ color: '#94a3b8', fontSize: '0.875rem', fontFamily: 'var(--font-mono)', letterSpacing: '0.05em' }}>
                  {level.questions.length} QUESTIONS
                </div>
              </div>
            </div>
            <ChevronRight 
              className="chevron-icon"
              size={24} 
              style={{ color: '#64748b', transition: 'all 0.3s ease' }} 
            />
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}

function SegmentedProgress({ total, current }) {
  return (
    <div style={{ display: 'flex', gap: 6, marginBottom: 32, justifyContent: 'center', width: '100%', maxWidth: 380 }}>
      {Array.from({ length: total }).map((_, i) => {
        let bg = 'rgba(255,255,255,0.1)';
        let boxShadow = 'none';
        if (i < current) {
          bg = '#fbbf24'; // amber-400
          boxShadow = '0 0 8px rgba(251,191,36,0.5)';
        } else if (i === current) {
          bg = '#fbbf24'; // amber-400
          boxShadow = '0 0 12px rgba(251,191,36,0.8)';
        }
        return (
          <motion.div
            key={i}
            style={{
              flex: 1, height: 6, borderRadius: 9999, background: bg, boxShadow
            }}
            animate={i === current ? { opacity: [0.5, 1, 0.5] } : { opacity: 1 }}
            transition={{ repeat: i === current ? Infinity : 0, duration: 1.5, ease: 'easeInOut' }}
          />
        )
      })}
    </div>
  );
}

function QuizOption({ opt, idx, isChosen, isCorrect, revealed, onAnswer }) {
  const [isHovered, setIsHovered] = useState(false);

  let bg = 'rgba(255,255,255,0.03)';
  let border = '1px solid rgba(255,255,255,0.1)';
  let textColor = '#cbd5e1'; // slate-300
  let shadow = 'none';
  
  let iconBg = 'rgba(255,255,255,0.05)';
  let iconColor = '#94a3b8'; // slate-400

  if (revealed) {
    if (isCorrect) {
      bg = 'rgba(245, 158, 11, 0.15)'; // amber-500
      border = '1px solid #fbbf24'; // amber-400
      textColor = '#fbbf24';
      iconBg = 'rgba(245, 158, 11, 0.25)';
      iconColor = '#fcd34d'; // amber-300
      shadow = '0 0 15px rgba(251,191,36,0.2)';
    } else if (isChosen) {
      bg = 'rgba(220, 38, 38, 0.15)';
      border = '1px solid #ef4444';
      textColor = '#ef4444';
      iconBg = 'rgba(220, 38, 38, 0.2)';
      iconColor = '#fca5a5';
      shadow = '0 0 15px rgba(239,68,68,0.2)';
    }
  } else if (isHovered) {
    bg = 'rgba(245, 158, 11, 0.1)'; // amber-500/10
    border = '1px solid rgba(251,191,36,0.4)'; // amber-400/40
    textColor = '#fffbeb'; // amber-50
    iconBg = 'rgba(245, 158, 11, 0.2)'; // amber-500/20
    iconColor = '#fcd34d'; // amber-300
    shadow = '0 0 15px rgba(251,191,36,0.15)';
  }

  return (
    <motion.button 
      onClick={onAnswer}
      onPointerDown={(e) => e.stopPropagation()} 
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileTap={!revealed ? { scale: 0.96 } : {}}
      style={{
        display: 'flex',
        alignItems: 'center',
        background: bg,
        border: border,
        borderRadius: 9999, // pill
        padding: '10px 16px',
        color: textColor,
        transition: 'background 0.2s, border 0.2s, color 0.2s, box-shadow 0.2s',
        cursor: revealed ? 'default' : 'pointer',
        fontFamily: 'var(--font-display)',
        fontWeight: 600,
        fontSize: '0.95rem',
        boxShadow: shadow,
        width: '100%',
        textAlign: 'left'
      }}
    >
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 32,
        height: 32,
        borderRadius: '50%',
        background: iconBg,
        color: iconColor,
        marginRight: 14,
        fontFamily: 'var(--font-mono)',
        fontSize: '0.85rem',
        transition: 'background 0.2s, color 0.2s'
      }}>
        {String.fromCharCode(65 + idx)}
      </div>
      <span style={{ flex: 1 }}>{opt}</span>
    </motion.button>
  );
}

function Flashcard({ q, index, currentIndex, onAnswer, onSwipe }) {
  const isTop = index === currentIndex;
  const isPast = index < currentIndex;
  const relativeIndex = index - currentIndex;

  const x = useMotionValue(0);
  const rotateZ = useTransform(x, [-250, 250], [-20, 20]);
  const [chosen, setChosen] = useState(null);
  const [exitDir, setExitDir] = useState(0);

  if (isPast && exitDir === 0) return null;

  const handleAnswer = (optIndex) => {
    if (chosen !== null) return;
    setChosen(optIndex);
    setTimeout(() => onAnswer(optIndex === q.answer), 150);
  };

  const handleDragEnd = (e, info) => {
    if (Math.abs(info.offset.x) > 100 || Math.abs(info.velocity.x) > 500) {
      const dir = info.offset.x > 0 || info.velocity.x > 500 ? 1 : -1;
      setExitDir(dir);
      setTimeout(() => onSwipe(dir), 350);
    }
  };

  const animateState = exitDir !== 0 
    ? { x: exitDir * (typeof window !== 'undefined' ? window.innerWidth + 200 : 800), opacity: 0 }
    : { 
        x: isTop ? 0 : -20 * relativeIndex, 
        y: isTop ? 0 : 20 * relativeIndex, 
        scale: isTop ? 1 : 1 - (relativeIndex * 0.05), 
        opacity: relativeIndex > 3 ? 0 : 1 
      };

  return (
    <motion.div
      style={{
        position: 'absolute',
        width: '100%',
        maxWidth: 380,
        height: '100%',
        zIndex: 10 - relativeIndex,
        x,
        rotateZ: isTop && exitDir === 0 ? rotateZ : (exitDir !== 0 ? exitDir * 45 : 0),
        transformOrigin: 'bottom center',
        background: 'rgba(255,255,255,0.03)',
        backdropFilter: 'blur(40px)',
        WebkitBackdropFilter: 'blur(40px)',
        border: '1px solid rgba(255,255,255,0.1)',
        borderRadius: 24,
        padding: 0,
        boxShadow: isTop ? '0 20px 40px rgba(0,0,0,0.6), 0 0 35px rgba(251,191,36,0.15)' : '0 10px 20px rgba(0,0,0,0.3)',
        overflow: 'hidden'
      }}
      drag={isTop && exitDir === 0 ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.8}
      onDragEnd={handleDragEnd}
      animate={animateState}
      whileDrag={{ scale: 1.02, cursor: 'grabbing' }}
      transition={{ type: 'spring', stiffness: 400, damping: 28 }}
    >
      <img 
        src="/Flashcards_quiz_Background.jpeg" 
        alt=""
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.35, zIndex: 0, pointerEvents: 'none' }} 
      />
      
      <div style={{ position: 'relative', zIndex: 1, padding: '32px 24px', width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
        <div style={{ color: '#fffbeb', fontSize: '1.25rem', fontWeight: 700, marginBottom: 28, lineHeight: 1.4, letterSpacing: '-0.02em', textShadow: '0 2px 10px rgba(0,0,0,0.8)' }}>
          {q.question}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {q.options.map((opt, i) => (
            <QuizOption 
              key={i} 
              opt={opt} 
              idx={i} 
              isChosen={chosen === i} 
              isCorrect={i === q.answer} 
              revealed={chosen !== null} 
              onAnswer={() => handleAnswer(i)} 
            />
          ))}
        </div>

        <AnimatePresence>
          {chosen !== null && exitDir === 0 && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: [0.5, 1, 0.5], y: 0 }}
              transition={{ opacity: { repeat: Infinity, duration: 2, ease: "easeInOut" } }}
              style={{ marginTop: 'auto', paddingTop: 24, textAlign: 'center', fontSize: '0.9rem', color: '#fcd34d', fontWeight: 600, textShadow: '0 2px 4px rgba(0,0,0,0.8)' }}
            >
               Swipe card to continue ➔
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default function QuizPage({ showToast }) {
  const reduced = useReducedMotion();
  const [selectedLevel, setSelectedLevel] = useState(null);
  const [qIndex, setQIndex]               = useState(0);
  const [score, setScore]                 = useState(0);
  const [complete, setComplete]           = useState(false);
  const [particles, setParticles]         = useState([]);
  const containerRef = useRef(null);

  const burstParticles = useCallback(() => {
    if (reduced) return;
    const rect = containerRef.current?.getBoundingClientRect() ?? { width:300, height:400 };
    const newP = Array.from({ length:20 }, (_, k) => ({
      key: Date.now() + k,
      x: rect.width / 2 + (Math.random()-0.5) * rect.width * 0.6,
      y: rect.height / 2 + (Math.random()-0.5) * rect.height * 0.3,
      color: Object.values(COLORS)[Math.floor(Math.random()*4)],
    }));
    setParticles(newP);
    setTimeout(() => setParticles([]), 800);
  }, [reduced]);

  const handleAnswer = useCallback((correct) => {
    if (correct) {
      setScore(prev => prev + 1);
    }
  }, []);

  const handleSwipe = useCallback(() => {
    const level = QUIZ[selectedLevel];
    if (qIndex + 1 >= level.questions.length) {
      setComplete(true);
      burstParticles();
      Analytics.quizComplete(level.level, score);
      showToast(`Level ${level.level} complete! 🎯`, 'gold');
    } else {
      setQIndex(q => q + 1);
    }
  }, [qIndex, selectedLevel, score, burstParticles, showToast]);

  const reset = () => {
    setSelectedLevel(null); setQIndex(0);
    setScore(0); setComplete(false); setParticles([]);
  };

  const level = selectedLevel !== null ? QUIZ[selectedLevel] : null;
  const pct   = level ? Math.round((score / level.questions.length) * 100) : 0;

  return (
    <div style={{ position: 'relative', width: '100%', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', isolation: 'isolate' }}>
      
      {/* 1. Background Container - Fixed to Viewport with zIndex -1 inside isolated context */}
      <div 
        className="pointer-events-none" 
        style={{ position: 'fixed', top: 0, left: '50%', transform: 'translateX(-50%)', width: '100vw', height: '100vh', zIndex: -1, backgroundColor: '#030303', overflow: 'hidden' }}
      >
        {/* 2. Blurred Image - Blur reduced to 2px for minimal softness */}
        <img 
          src="/Quiz%20Background.jpeg" 
          alt="" 
          style={{ position: 'absolute', inset: -10, width: 'calc(100% + 20px)', height: 'calc(100% + 20px)', objectFit: 'cover', opacity: 0.7, filter: 'blur(2px)' }}
        />
        {/* 3. Dark Vignette */}
        <div 
          style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.85) 100%)' }}
        />
      </div>

      {/* 4. Main Content Wrapper */}
      <div ref={containerRef} className="page-container" style={{ position: 'relative', zIndex: 10, width: '100%', paddingBottom: 24, minHeight: '80vh' }}>
        {particles.map(p => <Particle key={p.key} x={p.x} y={p.y} color={p.color} />)}

        <AnimatePresence mode="wait">
          {selectedLevel === null && (
            <motion.div key="select" exit={{ opacity:0 }}>
              <LevelSelect onSelect={(i) => { setSelectedLevel(i); setQIndex(0); setScore(0); setComplete(false); }} reduced={reduced} />
            </motion.div>
          )}

          {selectedLevel !== null && !complete && (
            <motion.div key="quiz" initial={{ opacity:0 }} animate={{ opacity:1 }} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', width: '100%', maxWidth: 380, marginBottom:20 }}>
                <h1 className="section-title" style={{ fontSize:'1.1rem', margin: 0, textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>
                  {level.icon} {level.title}
                </h1>
                <button onClick={reset} style={{ background:'none', border:'none', color:'var(--text-secondary)', cursor:'pointer', fontSize:'0.8rem' }}>
                  ✕ Exit
                </button>
              </div>
              
              <SegmentedProgress total={level.questions.length} current={qIndex} />
        
              <div style={{ position: 'relative', width: '100%', maxWidth: 380, height: 500, perspective: 1200 }}>
                {level.questions.map((q, i) => (
                  <Flashcard 
                    key={q.id} 
                    q={q} 
                    index={i} 
                    currentIndex={qIndex} 
                    onAnswer={handleAnswer} 
                    onSwipe={handleSwipe} 
                  />
                ))}
              </div>
            </motion.div>
          )}

          {complete && (
            <motion.div
              key="complete"
              initial={reduced ? false : { opacity:0, scale:0.9 }}
              animate={{ opacity:1, scale:1 }}
              style={{ textAlign:'center', paddingTop:40 }}
            >
              <div style={{ fontSize:'4rem', marginBottom:12 }}>
                {pct >= 75 ? '🏆' : pct >= 50 ? '🎯' : '📚'}
              </div>
              <h2 style={{ fontSize:'1.6rem', fontWeight:900, letterSpacing:'-0.04em', marginBottom:6 }}>
                Level {level.level} Complete!
              </h2>
              <div style={{ fontFamily:'var(--font-mono)', fontSize:'2.5rem', fontWeight:700, color:COLORS[selectedLevel], marginBottom:12 }}>
                {score}/{level.questions.length}
              </div>
              <div style={{ color:'var(--text-secondary)', fontSize:'0.875rem', marginBottom:28 }}>
                {pct === 100 ? 'Perfect score! You\'re a democracy expert.' : pct >= 75 ? 'Great job! Keep learning.' : 'Good effort — review the facts and try again.'}
              </div>
              <div style={{ display:'flex', gap:12, justifyContent:'center', flexWrap:'wrap' }}>
                <button className="glow-btn" onClick={() => { setQIndex(0); setScore(0); setComplete(false); }}>
                  Retry Level
                </button>
                <button className="glow-btn glow-btn-gold" onClick={reset}>
                  Choose Level
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
