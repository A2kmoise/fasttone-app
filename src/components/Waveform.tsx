import React, { useEffect, useRef } from 'react';

export const Waveform: React.FC<{ isActive: boolean }> = ({ isActive }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let time = 0;
    
    // Smooth transition for amplitude
    let currentAmplitude = isActive ? 1 : 0;
    const targetAmplitude = isActive ? 1 : 0;

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    window.addEventListener('resize', resize);
    resize();

    const draw = () => {
      const width = canvas.offsetWidth;
      const height = canvas.offsetHeight;

      ctx.clearRect(0, 0, width, height);

      // Smooth amplitude transition
      currentAmplitude += (targetAmplitude - currentAmplitude) * 0.05;

      ctx.beginPath();
      
      const primaryColor = getComputedStyle(document.documentElement).getPropertyValue('--primary').trim() || '#ffb1c4';
      const secondaryColor = getComputedStyle(document.documentElement).getPropertyValue('--outline').trim() || '#ac878f';
      
      const centerY = height / 2;
      const baseAmplitude = 5 + (80 * currentAmplitude);

      ctx.moveTo(0, centerY);

      // Draw complex waveform
      for (let x = 0; x < width; x++) {
        // Normalize x from -1 to 1 to fade out edges
        const nx = (x / width) * 2 - 1;
        const edgeDampening = Math.max(0, 1 - nx * nx);

        // Base carrier wave
        let yOffset = Math.sin(x * 0.01 + time * 0.05) * baseAmplitude;
        
        // Add harmonics when active
        if (currentAmplitude > 0.01) {
          const harmonic1 = Math.sin(x * 0.03 - time * 0.08) * (baseAmplitude * 0.5);
          const harmonic2 = Math.sin(x * 0.05 + time * 0.12) * (baseAmplitude * 0.25);
          const formantNoise = Math.sin(x * 0.1 - time * 0.2) * (baseAmplitude * 0.1);
          
          yOffset += (harmonic1 + harmonic2 + formantNoise) * currentAmplitude;
        }

        // Apply edge dampening so it tapers off nicely at the ends of the canvas
        yOffset *= edgeDampening;

        ctx.lineTo(x, centerY + yOffset);
      }

      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      
      if (currentAmplitude > 0.1) {
        ctx.strokeStyle = primaryColor;
        ctx.lineWidth = 3;
        ctx.shadowBlur = 15;
        ctx.shadowColor = primaryColor;
      } else {
        ctx.strokeStyle = secondaryColor;
        ctx.lineWidth = 1;
        ctx.shadowBlur = 0;
      }

      ctx.stroke();

      time += 1;
      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isActive]);

  return (
    <div className="waveform-container">
      <canvas ref={canvasRef} className="waveform-canvas" />
    </div>
  );
};
