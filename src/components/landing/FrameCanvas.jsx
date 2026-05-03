import React, { useRef, useEffect, useState } from 'react';

const FrameCanvas = ({ images, currentFrame }) => {
  const canvasRef = useRef(null);
  const [, setForceRender] = useState(0);

  // Re-draw on resize to prevent stretching
  useEffect(() => {
    const handleResize = () => setForceRender(Date.now());
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !images.length) return;
    
    const ctx = canvas.getContext('2d');
    const img = images[currentFrame];
    if (!img) return;

    const w = window.innerWidth;
    const h = window.innerHeight;
    
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }

    const imgRatio = img.width / img.height;
    const canvasRatio = w / h;

    let drawWidth = w;
    let drawHeight = h;
    let offsetX = 0;
    let offsetY = 0;

    if (imgRatio > canvasRatio) {
      drawWidth = h * imgRatio;
      drawHeight = h;
      offsetX = (w - drawWidth) / 2;
    } else {
      drawWidth = w;
      drawHeight = w / imgRatio;
      offsetY = (h - drawHeight) / 2;
    }

    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    
  }); // Runs after every render

  return (
    <canvas
      ref={canvasRef}
      style={{
        display: 'block',
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        border: 'none',
        outline: 'none',
        willChange: 'contents',
        position: 'absolute',
        inset: 0,
        zIndex: 1
      }}
    />
  );
};

export default FrameCanvas;
