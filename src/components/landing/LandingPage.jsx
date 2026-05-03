import React, { useState, useEffect, useRef } from 'react';
import LoadingScreen from './LoadingScreen';
import FrameCanvas from './FrameCanvas';
import OverlayText from './OverlayText';
import LandingNav from './LandingNav';

const SCROLL_MULTIPLIER = 35;
const LERP_FACTOR = 0.08;

// Generate URLs directly referencing the public folder instead of bundling them
const totalFrames = 192;
const frameUrls = Array.from({ length: totalFrames }, (_, i) =>
  `/Hero animation/${String(i + 1).padStart(5, '0')}.webp`
);

const TABS = Object.freeze([
  { id: 'home', label: 'Home', icon: '🏠' },
  { id: 'journey', label: 'Journey', icon: '🗺️' },
  { id: 'chat', label: 'AI Guide', icon: '🤖' },
  { id: 'evm', label: 'EVM Sim', icon: '🖥️' },
  { id: 'myths', label: 'Myths', icon: '💡' },
  { id: 'checklist', label: 'Checklist', icon: '✅' },
  { id: 'quiz', label: 'Quiz', icon: '🎯' },
  { id: 'timeline', label: 'Timeline', icon: '📅' },
]);

const LandingPage = ({ setCurrentTab }) => {
  const [loadedImages, setLoadedImages] = useState([]);
  const [loadProgress, setLoadProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const [currentFrame, setCurrentFrame] = useState(0);
  const [hoveredTab, setHoveredTab] = useState(null);

  const targetFrameRef = useRef(0);
  const displayFrameRef = useRef(0);
  const rafRef = useRef(null);

  // Preload frames
  useEffect(() => {
    let isMounted = true;
    const images = [];
    let loaded = 0;

    frameUrls.forEach((src, i) => {
      const img = new Image();
      img.src = src;
      img.onload = () => {
        if (!isMounted) return;
        loaded++;
        setLoadProgress(Math.round((loaded / totalFrames) * 100));
        if (loaded === totalFrames) {
          setLoadedImages(images);
          setTimeout(() => setIsReady(true), 400);
        }
      };
      images[i] = img;
    });

    return () => { isMounted = false; };
  }, []);

  // Scroll listener — only updates TARGET
  useEffect(() => {
    if (!isReady) return;
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const maxScroll = document.body.scrollHeight - window.innerHeight;
      const fraction = Math.min(Math.max(scrollTop / maxScroll, 0), 1);
      targetFrameRef.current = Math.floor(fraction * (totalFrames - 1));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [isReady]);

  // RAF loop — smoothly lerps display frame toward target
  useEffect(() => {
    if (!isReady) return;
    const animate = () => {
      const current = displayFrameRef.current;
      const target = targetFrameRef.current;
      const next = current + (target - current) * LERP_FACTOR;

      if (Math.abs(next - current) > 0.1) {
        displayFrameRef.current = next;
        setCurrentFrame(Math.round(next));
      }
      rafRef.current = window.requestAnimationFrame(animate);
    };
    rafRef.current = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(rafRef.current);
  }, [isReady]);

  const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768;
  const scrollFraction = totalFrames > 1 ? currentFrame / (totalFrames - 1) : 0;

  return (
    <>
      {!isReady && <LoadingScreen progress={loadProgress} />}

      <div style={{
        position: 'relative',
        margin: 0,
        padding: 0,
        border: 'none',
        outline: 'none',
        boxShadow: 'none',
        background: '#000000',
        height: `calc(${totalFrames * SCROLL_MULTIPLIER}px + 100vh)`,
        visibility: isReady ? 'visible' : 'hidden'
      }}>
        <LandingNav setCurrentTab={setCurrentTab} />

        <div style={{
          position: 'sticky',
          top: 0,
          width: '100vw',
          height: '100vh',
          margin: 0,
          padding: 0,
          border: 'none',
          outline: 'none',
          boxShadow: 'none',
          overflow: 'hidden',
          background: '#000000',
          zIndex: 10
        }}>
          <FrameCanvas images={loadedImages} currentFrame={currentFrame} />
          <OverlayText currentFrame={currentFrame} totalFrames={totalFrames} setCurrentTab={setCurrentTab} />
        </div>

        {/* Right-side Dock Navigation */}
        <div style={{
          position: 'fixed',
          right: isMobile ? '16px' : '20px',
          top: isMobile ? 'auto' : '50%',
          bottom: isMobile ? '20px' : 'auto',
          transform: isMobile ? 'none' : 'translateY(-50%)',
          zIndex: 100,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: isMobile ? '3px' : '4px',
          padding: isMobile ? '10px 6px' : '12px 8px',
          borderRadius: '24px',
          background: 'rgba(8,11,16,0.50)',
          backdropFilter: 'blur(20px) saturate(180%)',
          WebkitBackdropFilter: 'blur(20px) saturate(180%)',
          border: '1px solid rgba(255,255,255,0.07)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.50), inset 0 1px 0 rgba(255,255,255,0.05)',
          maxHeight: isMobile ? '60vh' : 'auto',
          overflowY: isMobile ? 'auto' : 'visible',
          scrollbarWidth: 'none', // For Firefox if it scrolls
        }}>
          {!isMobile && (
            <>
              {/* SECTION A: Top scroll progress */}
              <div style={{
                width: '2px',
                height: '48px',
                borderRadius: '2px',
                background: 'rgba(255,255,255,0.08)',
                marginBottom: '8px',
                position: 'relative',
                overflow: 'hidden'
              }}>
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: `${scrollFraction * 100}%`,
                  background: 'linear-gradient(180deg, #63B3ED, #F6AD55)',
                  borderRadius: '2px',
                  transition: 'height 0.1s linear'
                }} />
              </div>

              {/* SECTION B: Divider */}
              <div style={{
                width: '20px',
                height: '1px',
                background: 'rgba(255,255,255,0.08)',
                margin: '4px 0'
              }} />
            </>
          )}

          {/* SECTION C: 8 nav icon buttons */}
          {TABS.map(tab => {
            const isActive = tab.id === 'home';

            return (
              <div key={tab.id} style={{ position: 'relative' }}>
                <button
                  onClick={() => setCurrentTab?.(tab.id)}
                  onMouseEnter={() => !isMobile && setHoveredTab(tab.id)}
                  onMouseLeave={() => !isMobile && setHoveredTab(null)}
                  style={{
                    width: isMobile ? '32px' : '36px',
                    height: isMobile ? '32px' : '36px',
                    borderRadius: '10px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    border: isActive ? '1px solid rgba(99,179,237,0.30)' : 'none',
                    background: isActive ? 'rgba(99,179,237,0.15)' : 'transparent',
                    transition: 'all 0.2s ease',
                    position: 'relative',
                    fontSize: isMobile ? '16px' : '18px',
                    opacity: isActive ? 1 : 0.40,
                    boxShadow: isActive ? '0 0 14px rgba(99,179,237,0.20)' : 'none',
                    filter: isActive ? 'drop-shadow(0 0 5px rgba(99,179,237,0.60))' : 'none'
                  }}
                  onMouseOver={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.opacity = '1.0';
                      e.currentTarget.style.background = 'rgba(255,255,255,0.07)';
                    }
                  }}
                  onMouseOut={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.opacity = '0.40';
                      e.currentTarget.style.background = 'transparent';
                    }
                  }}
                >
                  {tab.icon}
                </button>

                {/* Tooltip */}
                {!isMobile && (
                  <div style={{
                    position: 'absolute',
                    right: 'calc(100% + 12px)',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'rgba(13,17,23,0.92)',
                    border: '1px solid rgba(99,179,237,0.20)',
                    padding: '5px 12px',
                    borderRadius: '8px',
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '0.72rem',
                    fontWeight: 500,
                    color: '#F0F6FC',
                    whiteSpace: 'nowrap',
                    pointerEvents: 'none',
                    opacity: hoveredTab === tab.id ? 1 : 0,
                    transition: 'opacity 0.15s ease'
                  }}>
                    {tab.label}
                    {/* Arrow */}
                    <div style={{
                      content: '""',
                      position: 'absolute',
                      right: '-5px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      width: 0,
                      height: 0,
                      borderTop: '5px solid transparent',
                      borderBottom: '5px solid transparent',
                      borderLeft: '5px solid rgba(99,179,237,0.20)'
                    }} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default LandingPage;
