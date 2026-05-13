import { useEffect, useRef, useState, type ReactNode } from 'react';
import './PixelReveal.css';

interface PixelRevealProps {
  children: ReactNode;
  blockSize?: number;
  duration?: number;
  delay?: number;
  threshold?: number;
}

const PixelReveal = ({
  children,
  blockSize = 12,
  duration = 800,
  delay = 0,
  threshold = 0.15,
}: PixelRevealProps) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [revealed, setRevealed] = useState(false);
  const [hasTriggered, setHasTriggered] = useState(false);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasTriggered) {
          setHasTriggered(true);
          setTimeout(() => {
            startPixelAnimation();
          }, delay);
        }
      },
      { threshold }
    );

    observer.observe(wrapper);
    return () => observer.disconnect();
  }, [hasTriggered, delay, threshold]);

  const startPixelAnimation = () => {
    const wrapper = wrapperRef.current;
    const canvas = canvasRef.current;
    if (!wrapper || !canvas) return;

    const rect = wrapper.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    canvas.width = width;
    canvas.height = height;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cols = Math.ceil(width / blockSize);
    const rows = Math.ceil(height / blockSize);
    interface Block {
      x: number;
      y: number;
      startX: number;
      startY: number;
      targetX: number;
      targetY: number;
      delay: number;
      progress: number;
      opacity: number;
      size: number;
    }

    const blocks: Block[] = [];

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const angle = Math.random() * Math.PI * 2;
        const distance = 200 + Math.random() * 400;
        blocks.push({
          x: 0,
          y: 0,
          startX: col * blockSize + Math.cos(angle) * distance,
          startY: row * blockSize + Math.sin(angle) * distance,
          targetX: col * blockSize,
          targetY: row * blockSize,
          delay: Math.random() * 0.6,
          progress: 0,
          opacity: 0,
          size: blockSize,
        });
      }
    }

    const startTime = performance.now();
    const totalDuration = duration;

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const globalProgress = Math.min(elapsed / totalDuration, 1);

      ctx.clearRect(0, 0, width, height);

      let allDone = true;

      for (let i = 0; i < blocks.length; i++) {
        const block = blocks[i];
        const adjustedProgress = Math.max(0, (globalProgress - block.delay * 0.4) / (1 - block.delay * 0.4));
        
        if (adjustedProgress <= 0) {
          allDone = false;
          continue;
        }

        const eased = easeOutCubic(Math.min(adjustedProgress, 1));

        block.x = block.startX + (block.targetX - block.startX) * eased;
        block.y = block.startY + (block.targetY - block.startY) * eased;

        // Fade in then out
        if (adjustedProgress < 0.3) {
          block.opacity = adjustedProgress / 0.3;
        } else if (adjustedProgress > 0.7) {
          block.opacity = 1 - (adjustedProgress - 0.7) / 0.3;
        } else {
          block.opacity = 1;
        }

        if (adjustedProgress < 1) allDone = false;

        const alpha = Math.max(0, Math.min(1, block.opacity));
        const brightness = 180 + Math.floor(Math.random() * 75);
        ctx.fillStyle = `rgba(${brightness}, ${brightness}, ${brightness}, ${alpha * 0.6})`;
        ctx.fillRect(block.x, block.y, block.size - 1, block.size - 1);
      }

      if (!allDone) {
        requestAnimationFrame(animate);
      } else {
        ctx.clearRect(0, 0, width, height);
        setRevealed(true);
      }
    };

    requestAnimationFrame(animate);
    
    // Reveal content partway through animation
    setTimeout(() => {
      setRevealed(true);
    }, totalDuration * 0.4);
  };

  const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

  return (
    <div className="pixel-reveal-wrapper" ref={wrapperRef}>
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          pointerEvents: 'none',
          zIndex: 10,
        }}
      />
      <div className={`pixel-reveal-content ${revealed ? 'revealed' : ''}`}>
        {children}
      </div>
    </div>
  );
};

export default PixelReveal;
