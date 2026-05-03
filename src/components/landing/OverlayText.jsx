import React from 'react';

const OverlayText = ({ currentFrame, totalFrames, setCurrentTab }) => {
  const T = totalFrames;

  const WAYPOINTS = [
    {
      id: 'intro',
      frames: [0, Math.floor(T * 0.18)],
      badge: "INDIA'S ELECTION PLATFORM",
      headline: ['Understand', 'Your Vote'],
      highlight: 1,
      sub: "From registration to results — your complete interactive guide.",
      cta: null,
      position: 'bottom-left',
    },
    {
      id: 'journey',
      frames: [Math.floor(T * 0.22), Math.floor(T * 0.40)],
      badge: "STEP BY STEP",
      headline: ['Your', 'Complete', 'Journey'],
      highlight: 1,
      sub: "8 interactive stages from eligibility to result declaration.",
      cta: { label: "Explore Journey →", tab: "journey", style: "outline" },
      position: 'bottom-left',
    },
    {
      id: 'evm',
      frames: [Math.floor(T * 0.44), Math.floor(T * 0.60)],
      badge: "INTERACTIVE SIMULATOR",
      headline: ['Learn', 'EVM &', 'VVPAT'],
      highlight: 2,
      sub: "Simulate the exact voting process before polling day.",
      cta: { label: "Try EVM Simulator →", tab: "evm", style: "outline" },
      position: 'bottom-right',
    },
    {
      id: 'myths',
      frames: [Math.floor(T * 0.63), Math.floor(T * 0.78)],
      badge: "MYTH BUSTER",
      headline: ['Fact vs', 'Fiction', 'Decoded'],
      highlight: 0,
      sub: "10 common election myths — shattered with official sources.",
      cta: { label: "Bust Myths →", tab: "myths", style: "outline" },
      position: 'bottom-left',
    },
    {
      id: 'ready',
      frames: [Math.floor(T * 0.82), T - 1],
      badge: "YOUR READINESS SCORE",
      headline: ['Are You', 'Vote', 'Ready?'],
      highlight: 1,
      sub: "Check your readiness in under 60 seconds.",
      cta: { label: "Check My Readiness →", tab: "checklist", style: "filled" },
      position: 'bottom-center',
    },
  ];

  const activeWaypoint = WAYPOINTS.find(
    w => currentFrame >= w.frames[0] && currentFrame <= w.frames[1]
  );

  return (
    <div style={{
      position: 'absolute',
      inset: 0,
      zIndex: 20,
      pointerEvents: 'none'
    }}>
      {WAYPOINTS.map((wp, idx) => {
        const isActive = activeWaypoint && activeWaypoint.id === wp.id;
        
        let positionStyles = {};
        if (wp.position === 'bottom-left') {
          positionStyles = { bottom: '80px', left: '48px' };
        } else if (wp.position === 'bottom-right') {
          positionStyles = { bottom: '80px', right: '120px', alignItems: 'flex-end', textAlign: 'right' };
        } else if (wp.position === 'bottom-center') {
          positionStyles = { bottom: '80px', left: '50%', transform: 'translateX(-50%)', alignItems: 'center', textAlign: 'center' };
        }

        const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
        if (isMobile) {
          if (wp.position === 'bottom-left' || wp.position === 'bottom-right') {
            positionStyles = { bottom: '80px', left: '20px', right: '20px', alignItems: 'flex-start', textAlign: 'left' };
          } else {
            positionStyles = { bottom: '80px', left: '20px', right: '20px', alignItems: 'center', textAlign: 'center' };
          }
        }

        const alignSelfProp = wp.position === 'bottom-right' && !isMobile ? 'flex-end' : (wp.position === 'bottom-center' || (isMobile && wp.position === 'bottom-center') ? 'center' : 'flex-start');

        return (
          <div
            key={wp.id}
            style={{
              position: 'absolute',
              maxWidth: 'calc(100vw - 160px)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              opacity: isActive ? 1 : 0,
              transform: isActive ? (wp.position === 'bottom-center' ? 'translateX(-50%) translateY(0)' : 'translateY(0)') : (wp.position === 'bottom-center' ? 'translateX(-50%) translateY(16px)' : 'translateY(16px)'),
              transition: isActive ? 'opacity 0.45s ease, transform 0.45s ease' : 'opacity 0.35s ease, transform 0.35s ease',
              pointerEvents: isActive ? 'auto' : 'none',
              ...positionStyles
            }}
          >
            {wp.badge && (
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 16px',
                borderRadius: '100px',
                background: 'rgba(99,179,237,0.08)',
                border: '1px solid rgba(99,179,237,0.25)',
                fontSize: '0.75rem',
                fontWeight: 600,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: '#63B3ED',
                marginBottom: '20px',
                alignSelf: alignSelfProp
              }}>
                {wp.badge}
              </div>
            )}

            <h1 style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 900,
              fontSize: 'clamp(2.8rem, 6vw, 5.5rem)',
              letterSpacing: '-0.05em',
              lineHeight: 1.0,
              color: '#F0F6FC',
              margin: '0 0 12px 0',
              textShadow: '0 0 80px rgba(99,179,237,0.6), 0 0 30px rgba(99,179,237,0.4), 0 2px 4px rgba(0,0,0,0.9)'
            }}>
              {wp.headline.map((word, i) => (
                <React.Fragment key={i}>
                  {i === wp.highlight ? (
                    <span style={{
                      color: '#63B3ED',
                      textShadow: '0 0 40px rgba(99,179,237,0.9), 0 0 80px rgba(99,179,237,0.5)'
                    }}>{word}</span>
                  ) : (
                    word
                  )}
                  {i < wp.headline.length - 1 && ' '}
                </React.Fragment>
              ))}
            </h1>
            
            {wp.sub && (
              <p style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 400,
                fontSize: 'clamp(1rem, 2vw, 1.2rem)',
                letterSpacing: '0.01em',
                color: 'rgba(139,148,158,0.9)',
                textShadow: '0 1px 12px rgba(0,0,0,0.8)',
                marginTop: '12px',
                marginBottom: '0',
                maxWidth: '520px'
              }}>{wp.sub}</p>
            )}

            {wp.cta && (
              <button
                onClick={() => setCurrentTab?.(wp.cta.tab)}
                style={wp.cta.style === 'filled' ? {
                  marginTop: '24px',
                  padding: '14px 32px',
                  borderRadius: '12px',
                  border: 'none',
                  background: 'linear-gradient(135deg, #4299E1, #63B3ED)',
                  color: '#000',
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 700,
                  fontSize: '1rem',
                  letterSpacing: '-0.02em',
                  boxShadow: '0 0 32px rgba(99,179,237,0.45), 0 4px 16px rgba(0,0,0,0.5)',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  alignSelf: alignSelfProp
                } : {
                  marginTop: '24px',
                  padding: '12px 28px',
                  borderRadius: '12px',
                  border: '1.5px solid rgba(99,179,237,0.55)',
                  background: 'rgba(99,179,237,0.08)',
                  color: '#63B3ED',
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  letterSpacing: '-0.01em',
                  backdropFilter: 'blur(8px)',
                  WebkitBackdropFilter: 'blur(8px)',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  alignSelf: alignSelfProp
                }}
                onMouseOver={(e) => {
                  if (wp.cta.style === 'filled') {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 0 48px rgba(99,179,237,0.6), 0 4px 16px rgba(0,0,0,0.5)';
                  } else {
                    e.currentTarget.style.background = 'rgba(99,179,237,0.18)';
                    e.currentTarget.style.borderColor = '#63B3ED';
                    e.currentTarget.style.boxShadow = '0 0 24px rgba(99,179,237,0.3)';
                  }
                }}
                onMouseOut={(e) => {
                  if (wp.cta.style === 'filled') {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 0 32px rgba(99,179,237,0.45), 0 4px 16px rgba(0,0,0,0.5)';
                  } else {
                    e.currentTarget.style.background = 'rgba(99,179,237,0.08)';
                    e.currentTarget.style.borderColor = 'rgba(99,179,237,0.55)';
                    e.currentTarget.style.boxShadow = 'none';
                  }
                }}
              >
                {wp.cta.label}
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default OverlayText;
