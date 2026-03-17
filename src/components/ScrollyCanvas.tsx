'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useScroll, useTransform, motion, useSpring } from 'framer-motion';
import Overlay from './Overlay';

const FRAME_COUNT = 120;

export default function ScrollyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Smooth out the scroll progress
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Preload images
  useEffect(() => {
    const preloadImages = async () => {
      const loadedImages: HTMLImageElement[] = [];
      let loadedCount = 0;

      for (let i = 1; i <= FRAME_COUNT; i++) {
        const img = new Image();
        const frameNum = String(i).padStart(4, '0');
        img.src = `/sequence/frame_${frameNum}.webp`;
        
        await new Promise((resolve) => {
          img.onload = () => {
            loadedCount++;
            setProgress(Math.round((loadedCount / FRAME_COUNT) * 100));
            resolve(true);
          };
          img.onerror = resolve; // Continue on error
        });
        loadedImages.push(img);
      }
      setImages(loadedImages);
      setLoading(false);
    };

    preloadImages();
  }, []);

  // Update canvas on scroll
  useEffect(() => {
    const render = () => {
      if (!canvasRef.current || images.length === 0) return;

      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Get current frame index
      const frameIndex = Math.floor(smoothProgress.get() * (FRAME_COUNT - 1));
      const image = images[frameIndex];

      if (image) {
        // Draw with cover fit
        const canvasWidth = canvas.width;
        const canvasHeight = canvas.height;
        const imageWidth = image.naturalWidth;
        const imageHeight = image.naturalHeight;

        const ratio = Math.max(canvasWidth / imageWidth, canvasHeight / imageHeight);
        const newWidth = imageWidth * ratio;
        const newHeight = imageHeight * ratio;
        const x = (canvasWidth - newWidth) / 2;
        const y = (canvasHeight - newHeight) / 2;

        ctx.clearRect(0, 0, canvasWidth, canvasHeight);
        ctx.drawImage(image, x, y, newWidth, newHeight);
      }

      requestAnimationFrame(render);
    };

    const animFrame = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animFrame);
  }, [images, smoothProgress]);

  // Handle resize
  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div ref={containerRef} className="relative h-[500vh]">
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-black">
        {loading && (
          <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black transition-opacity duration-1000">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mb-4 text-2xl font-light tracking-widest text-[#ff8c00] uppercase"
            >
              Loading Experience
            </motion.div>
            <div className="h-[2px] w-64 bg-zinc-900 overflow-hidden">
              <motion.div 
                className="h-full bg-[#ff8c00]"
                animate={{ width: `${progress}%` }}
              />
            </div>
            <div className="mt-2 text-xs font-mono text-zinc-500">
              {progress}%
            </div>
          </div>
        )}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/60 pointer-events-none" />
        
        <Overlay parentRef={containerRef} />
      </div>
    </div>
  );
}
