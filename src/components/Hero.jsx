import React, { useRef, useEffect, useState } from 'react';

const TOTAL_FRAMES = 300;

export default function Hero({ onExploreClick }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const imagesRef = useRef([]);
  const animationFrameRef = useRef(null);
  
  // Ultra-Smooth LERP state
  const stateRef = useRef({
    targetFrame: 0,
    currentFrame: 0
  });

  const [scrollProgress, setScrollProgress] = useState(0);
  const [loadedCount, setLoadedCount] = useState(0);

  // Helper to format frame path: /herosection/ezgif-frame-001.png
  const getFramePath = (index) => {
    const frameNum = String(index + 1).padStart(3, '0');
    return `/herosection/ezgif-frame-${frameNum}.png`;
  };

  // Preload and pre-decode frames into memory for zero-lag rendering
  useEffect(() => {
    const images = [];
    let loaded = 0;

    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = getFramePath(i);
      
      const onDone = () => {
        loaded++;
        setLoadedCount(loaded);
        if (i === 0 && canvasRef.current) {
          drawFrame(0);
        }
      };

      if (img.decode) {
        img.decode().then(onDone).catch(onDone);
      } else {
        img.onload = onDone;
        img.onerror = onDone;
      }

      images.push(img);
    }
    imagesRef.current = images;
  }, []);

  // 8K / 16K Retina Super-Sampling Canvas Renderer
  const drawFrame = (frameIndex) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false, willReadFrequently: false });
    const img = imagesRef.current[Math.round(frameIndex)];

    if (!img || !img.complete || img.naturalWidth === 0) return;

    const width = window.innerWidth;
    const height = window.innerHeight;
    // 8K Super-Sampling pixel multiplier for razor-sharp ultra-HD rendering
    const dpr = Math.max(2, window.devicePixelRatio || 1);

    if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
      canvas.width = width * dpr;
      canvas.height = height * dpr;
    }

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.filter = 'contrast(1.06) brightness(1.02) saturate(1.04)';

    // Cover scaling calculation
    const imgAspect = img.naturalWidth / img.naturalHeight;
    const canvasAspect = width / height;

    let renderWidth, renderHeight, offsetX, offsetY;

    if (canvasAspect > imgAspect) {
      renderWidth = width;
      renderHeight = width / imgAspect;
      offsetX = 0;
      offsetY = (height - renderHeight) / 2;
    } else {
      renderHeight = height;
      renderWidth = height * imgAspect;
      offsetX = (width - renderWidth) / 2;
      offsetY = 0;
    }

    ctx.fillStyle = '#050505';
    ctx.fillRect(0, 0, width, height);
    ctx.drawImage(img, offsetX, offsetY, renderWidth, renderHeight);
    ctx.restore();
  };

  // Continuous LERP Loop for Liquid-Smooth Scroll Animation
  useEffect(() => {
    const updateTargetFrame = () => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const totalScrollable = container.offsetHeight - windowHeight;

      if (totalScrollable <= 0) return;

      const currentScroll = -rect.top;
      const progress = Math.min(1, Math.max(0, currentScroll / totalScrollable));
      stateRef.current.targetFrame = progress * (TOTAL_FRAMES - 1);
      setScrollProgress(progress);
    };

    // Ultra-fluid RAF loop (0.09 LERP factor for pure silk flow)
    const renderLoop = () => {
      const { targetFrame, currentFrame } = stateRef.current;
      const diff = targetFrame - currentFrame;
      
      if (Math.abs(diff) > 0.005) {
        stateRef.current.currentFrame += diff * 0.09;
        drawFrame(stateRef.current.currentFrame);
      }

      animationFrameRef.current = requestAnimationFrame(renderLoop);
    };

    window.addEventListener('scroll', updateTargetFrame, { passive: true });
    window.addEventListener('resize', updateTargetFrame);
    
    updateTargetFrame();
    renderLoop();

    return () => {
      window.removeEventListener('scroll', updateTargetFrame);
      window.removeEventListener('resize', updateTargetFrame);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  // Calculate text fade & float transform based on scroll progress (triggers towards the end: progress > 0.75)
  const textOpacity = scrollProgress > 0.75
    ? Math.min(1, (scrollProgress - 0.75) / 0.2)
    : 0;

  const textTranslateY = scrollProgress > 0.75
    ? (1 - Math.min(1, (scrollProgress - 0.75) / 0.2)) * 24
    : 24;

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative w-full h-[450vh] bg-[#050505]"
    >
      {/* Sticky 100vh Liquid Canvas Container */}
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden flex items-center justify-center bg-[#050505]">
        <canvas
          ref={canvasRef}
          style={{
            imageRendering: '-webkit-optimize-contrast'
          }}
          className="w-full h-full object-cover select-none pointer-events-none"
        />

        {/* Soft dark vignette overlay as text floats up */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent pointer-events-none transition-opacity duration-500"
          style={{ opacity: textOpacity * 0.85 }}
        ></div>

        {/* MINIMAL FLOATING CENTER TEXT AT END OF ANIMATION SEQUENCE */}
        <div
          className="absolute z-30 max-w-xl text-center px-6 transition-all duration-700 ease-out flex flex-col items-center pointer-events-auto"
          style={{
            opacity: textOpacity,
            transform: `translateY(${textTranslateY}px)`,
            pointerEvents: textOpacity > 0.5 ? 'auto' : 'none'
          }}
        >
          {/* Small Luxury Label */}
          <div className="inline-flex items-center space-x-3 mb-4">
            <span className="w-5 h-[1px] bg-[#EDE9E1]/40"></span>
            <span className="text-[10px] md:text-[11px] uppercase tracking-[0.35em] text-[#A8A8A8] font-light font-body">
              TIMELESS PRECISION
            </span>
            <span className="w-5 h-[1px] bg-[#EDE9E1]/40"></span>
          </div>

          {/* Main Headline */}
          <h1 className="font-editorial text-4xl md:text-6xl lg:text-7xl font-light text-[#EDE9E1] leading-[1.1] tracking-tight hero-text-shadow mb-4">
            Crafted for <span className="italic text-white">Every Moment.</span>
          </h1>

          {/* Short Subtitle */}
          <p className="text-xs md:text-sm text-[#A8A8A8] font-body font-light tracking-wide max-w-md leading-relaxed mb-6 hero-text-shadow">
            Precision engineering meets timeless design.
          </p>

          {/* Understated CTA Link */}
          <a
            href="#collection"
            onClick={onExploreClick}
            className="luxury-link cursor-pointer focus:outline-none"
          >
            <span>Explore Collection →</span>
          </a>
        </div>

        {/* Minimal Initial Scroll Prompt at Bottom Center */}
        {scrollProgress < 0.6 && (
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center space-y-2 opacity-60 transition-opacity pointer-events-none">
            <span className="text-[10px] uppercase tracking-[0.35em] text-[#A8A8A8] font-body font-light">
              Scroll to Experience Liquid Motion
            </span>
            <div className="w-[1px] h-8 bg-gradient-to-b from-[#EDE9E1] to-transparent animate-pulse"></div>
          </div>
        )}

        {/* Preload Status Indicator */}
        {loadedCount < TOTAL_FRAMES && (
          <div className="absolute bottom-4 right-6 z-20 text-[9px] font-mono text-[#A8A8A8]/40 tracking-wider">
            BUFFERING 8K FRAMES: {Math.round((loadedCount / TOTAL_FRAMES) * 100)}%
          </div>
        )}
      </div>
    </section>
  );
}
