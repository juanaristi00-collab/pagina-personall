'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function Overlay({ parentRef }: { parentRef: React.RefObject<HTMLDivElement | null> }) {
  const { scrollYProgress } = useScroll({
    target: parentRef,
    offset: ["start start", "end end"]
  });

  const section1Opacity = useTransform(scrollYProgress, [0, 0.1, 0.2, 0.25], [0, 1, 1, 0]);
  const section1Scale = useTransform(scrollYProgress, [0, 0.2], [0.8, 1]);
  const section1Y = useTransform(scrollYProgress, [0, 0.2], [50, 0]);

  const section2Opacity = useTransform(scrollYProgress, [0.3, 0.35, 0.45, 0.5], [0, 1, 1, 0]);
  const section2X = useTransform(scrollYProgress, [0.3, 0.5], [-100, 0]);

  const section3Opacity = useTransform(scrollYProgress, [0.6, 0.65, 0.75, 0.8], [0, 1, 1, 0]);
  const section3X = useTransform(scrollYProgress, [0.6, 0.8], [100, 0]);

  return (
    <div className="absolute inset-0 z-10 pointer-events-none flex items-center justify-center overflow-hidden">
      {/* SECTION 1: HERO */}
      <motion.div 
        style={{ opacity: section1Opacity, scale: section1Scale, y: section1Y }}
        className="text-center px-4"
      >
        <h1 className="text-5xl md:text-8xl font-black tracking-tighter text-white drop-shadow-2xl mb-4">
          Juan Pablo<br />Aristizábal
        </h1>
        <p className="text-[#ff8c00] text-xl md:text-2xl font-light tracking-[0.5em] uppercase">
          Creative Developer
        </p>
      </motion.div>

      {/* SECTION 2: EXPERIENCE */}
      <motion.div 
        style={{ opacity: section2Opacity, x: section2X }}
        className="absolute left-[10%] max-w-xl px-4"
      >
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
          I build digital<br />
          <span className="text-[#ff8c00]">experiences</span>.
        </h2>
        <p className="text-zinc-400 text-lg md:text-xl">
          Focused on the intersection of design, motion, and performance.
        </p>
      </motion.div>

      {/* SECTION 3: ENGINEERING */}
      <motion.div 
        style={{ opacity: section3Opacity, x: section3X }}
        className="absolute right-[10%] max-w-xl text-right px-4"
      >
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
          Bridging design<br />
          <span className="text-[#ff8c00]">and engineering</span>.
        </h2>
        <p className="text-zinc-400 text-lg md:text-xl">
          Translating complex ideas into intuitive visual narratives.
        </p>
      </motion.div>
    </div>
  );
}
