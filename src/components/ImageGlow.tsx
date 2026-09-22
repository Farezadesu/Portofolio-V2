import React, { useState, useRef } from 'react';

interface ImageGlowProps {
  src: string;
  alt: string;
  className?: string;
  aspectRatio?: string;
}

export const ImageGlow: React.FC<ImageGlowProps> = ({
  src,
  alt,
  className = '',
  aspectRatio = 'aspect-[4/5]',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseMove={handleMouseMove}
      className={`relative group cursor-pointer ${className}`}
    >
      {/* 1. Ambient Background Aura (Glow behind the frame) */}
      <div
        className={`absolute -inset-3 rounded-3xl bg-gradient-to-r from-white/10 via-text-secondary/20 to-white/10 blur-2xl transition-opacity duration-700 -z-10 ${
          isHovered ? 'opacity-80' : 'opacity-0'
        }`}
      />

      {/* 2. Main Frame */}
      <div
        className={`relative z-10 p-2 bg-background border border-text-secondary/10 rounded-3xl shadow-2xl overflow-hidden w-full ${aspectRatio} transition-all duration-500 ${
          isHovered
            ? 'border-text-primary/40 shadow-[0_0_35px_rgba(255,255,255,0.12)] -translate-y-1.5 scale-[1.01]'
            : 'hover:border-text-secondary/20'
        }`}
      >
        {/* Photo */}
        <img
          src={src}
          alt={alt}
          className="object-cover transition-all duration-700 w-full h-full rounded-2xl scale-100 group-hover:scale-105"
        />

        {/* 3. Interactive Cursor Spotlight Light Beam */}
        <div
          className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300 z-20 mix-blend-overlay"
          style={{
            opacity: isHovered ? 1 : 0,
            background: `radial-gradient(380px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255, 255, 255, 0.45), rgba(255, 255, 255, 0.1) 40%, transparent 80%)`,
          }}
        />

        {/* 4. Second Subtle Glow for Edge Reflection */}
        <div
          className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300 z-20"
          style={{
            opacity: isHovered ? 0.6 : 0,
            background: `radial-gradient(220px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255, 255, 255, 0.35), transparent 70%)`,
          }}
        />

        {/* 5. Sweeping Light Glint on Hover */}
        <div
          className={`pointer-events-none absolute inset-0 z-30 transition-transform duration-1000 ease-in-out bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 ${
            isHovered ? 'translate-x-full' : '-translate-x-full'
          }`}
        />
      </div>
    </div>
  );
};
