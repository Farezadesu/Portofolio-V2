import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData, type CertificateItem } from '../data/portfolioData';

// ─────────────────────────────────────────────────────────────────────────────
// Physics constants
// ─────────────────────────────────────────────────────────────────────────────
const BASE_SPEED = 0.8;          // px per frame at rest (auto-scroll)
const MAX_SPEED = 22;            // max speed from scroll input
const FRICTION = 0.92;           // velocity decay per frame (0–1, closer to 1 = slides longer)
const SCROLL_SENSITIVITY = 0.18; // how much each wheel delta unit contributes to speed

export const Certificates: React.FC = () => {
  const { certificates } = portfolioData;
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);
  const [scrollDir, setScrollDir] = useState<'left' | 'right'>('left');
  const [isHovered, setIsHovered] = useState(false);

  // Duplicate 4× so the seamless loop never shows a gap on any screen
  const displayCertificates = [
    ...certificates,
    ...certificates,
    ...certificates,
    ...certificates,
  ];

  // ── Refs for the JS animation engine ──────────────────────────────────────
  const trackRef = useRef<HTMLDivElement>(null);
  const trackWrapRef = useRef<HTMLDivElement>(null); // wrapper div that captures wheel
  const posRef = useRef(0);               // current translateX position (px)
  const velocityRef = useRef(0);          // additional velocity from scroll input
  const rafRef = useRef<number | null>(null);
  const isHoveredRef = useRef(false);

  // Keep isHoveredRef in sync with state (to avoid stale closures inside rAF)
  useEffect(() => {
    isHoveredRef.current = isHovered;
  }, [isHovered]);

  // ── rAF animation loop ────────────────────────────────────────────────────
  const animate = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const totalWidth = track.scrollWidth / 2; // half because we duplicated

    if (!isHoveredRef.current) {
      // Base auto-scroll in current direction + user scroll impulse
      const dirMultiplier = scrollDir === 'left' ? -1 : 1;
      const baseStep = BASE_SPEED * dirMultiplier;

      velocityRef.current *= FRICTION;
      posRef.current += baseStep + velocityRef.current;
    } else {
      // Hovered: only apply scroll momentum, no auto-scroll
      velocityRef.current *= FRICTION;
      posRef.current += velocityRef.current;
    }

    // Seamless loop
    if (posRef.current <= -totalWidth) posRef.current += totalWidth;
    if (posRef.current >= 0) posRef.current -= totalWidth;

    track.style.transform = `translateX(${posRef.current}px)`;
    rafRef.current = requestAnimationFrame(animate);
  }, [scrollDir]);

  // Start/restart animation loop whenever direction changes
  useEffect(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [animate]);

  // ── Native wheel listener with passive:false so we can preventDefault ──────
  // This ONLY blocks page scroll when the cursor is inside the track area.
  useEffect(() => {
    const el = trackWrapRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      // Only intercept when hovered; otherwise let page scroll normally
      if (!isHoveredRef.current) return;

      e.preventDefault(); // stop page from scrolling

      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      const impulse = Math.max(-MAX_SPEED, Math.min(MAX_SPEED, -delta * SCROLL_SENSITIVITY));
      velocityRef.current = impulse;
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  // ── Wavy float offsets for each card ─────────────────────────────────────
  const getWaveOffset = (index: number) => {
    const wavePatterns = [
      { y: 16, rotate: -2.2, duration: 4.4 },
      { y: -22, rotate: 2.8, duration: 5.2 },
      { y: 12, rotate: -1.4, duration: 4.0 },
      { y: -18, rotate: 2.0, duration: 4.8 },
      { y: 20, rotate: -2.6, duration: 5.4 },
      { y: -14, rotate: 1.6, duration: 4.2 },
    ];
    return wavePatterns[index % wavePatterns.length];
  };

  return (
    <section
      id="certificates"
      className="w-full py-24 md:py-32 cursor-default bg-background relative border-t border-text-secondary/10 overflow-hidden"
    >
      {/* ── Section Header ─────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-12 md:mb-16 w-full flex flex-col md:flex-row md:items-end justify-between gap-6">
        <motion.div
          initial={{ opacity: 0, y: -40, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-sm font-bold tracking-[0.2em] text-text-secondary uppercase mb-4">
            Certifications
          </h2>
          <h3 className="text-4xl md:text-5xl lg:text-6xl font-black text-text-primary tracking-tighter">
            Licenses &amp; Credentials
          </h3>
          <p className="text-text-secondary font-medium text-sm md:text-base mt-2">
            Scroll untuk menavigasi · Arahkan kursor untuk berhenti · Klik kartu untuk lihat detail.
          </p>
        </motion.div>

        {/* Direction controls */}
        <div className="flex items-center gap-3 self-start md:self-auto">
          <button
            onClick={() => setScrollDir('left')}
            className={`p-3 rounded-xl border text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all duration-300 ${
              scrollDir === 'left'
                ? 'bg-text-primary text-background border-text-primary shadow-md'
                : 'border-text-secondary/20 text-text-secondary hover:text-text-primary hover:border-text-primary/50'
            }`}
            title="Geser ke Kiri"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
            </svg>
            <span>Kiri</span>
          </button>

          <button
            onClick={() => setScrollDir('right')}
            className={`p-3 rounded-xl border text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all duration-300 ${
              scrollDir === 'right'
                ? 'bg-text-primary text-background border-text-primary shadow-md'
                : 'border-text-secondary/20 text-text-secondary hover:text-text-primary hover:border-text-primary/50'
            }`}
            title="Geser ke Kanan"
          >
            <span>Kanan</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* ── Infinite Physics-Driven Floating Wave Track ─────────────────── */}
      <div
        ref={trackWrapRef}
        className="relative w-full py-12 md:py-16 overflow-hidden select-none"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Soft edge gradient masks */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 md:w-40 bg-gradient-to-r from-background to-transparent z-20" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 md:w-40 bg-gradient-to-l from-background to-transparent z-20" />

        {/* Track — JS-driven translateX, NOT CSS animation */}
        <div
          ref={trackRef}
          className="flex gap-8 w-max will-change-transform"
          style={{ transform: 'translateX(0px)' }}
        >
          {displayCertificates.map((cert: CertificateItem, idx: number) => {
            const wave = getWaveOffset(idx);

            return (
              <motion.div
                key={`${cert.id}-${idx}`}
                animate={{
                  y: [wave.y, wave.y - 18, wave.y],
                  rotate: [wave.rotate, wave.rotate + 1.2, wave.rotate],
                }}
                transition={{
                  duration: wave.duration,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: (idx % 6) * 0.35,
                }}
                whileHover={{
                  y: wave.y - 10,
                  scale: 1.03,
                  rotate: 0,
                  transition: { duration: 0.25 },
                }}
                className="inline-block align-middle cursor-pointer flex-shrink-0"
                onClick={() => setSelectedCert(cert)}
              >
                <div className="w-[320px] sm:w-[380px] p-5 bg-background/95 border border-text-secondary/20 hover:border-text-primary/60 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 relative group overflow-hidden flex flex-col whitespace-normal">
                  {/* Shine sweep on hover */}
                  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none -skew-x-12 z-10" />

                  {/* Certificate Image Frame */}
                  <div className="w-full aspect-[16/10] rounded-2xl overflow-hidden bg-thirdary/40 border border-text-secondary/15 relative group/img mb-4">
                    <img
                      src={cert.image || '/certificates/cert-1.svg'}
                      alt={cert.title}
                      className="w-full h-full object-cover object-center group-hover/img:scale-105 transition-transform duration-500 ease-out"
                      loading="lazy"
                    />

                    {/* Hover overlay: "Perbesar Foto" */}
                    <div className="absolute inset-0 bg-background/40 opacity-0 group-hover/img:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                      <span className="px-3.5 py-1.5 rounded-full bg-text-primary text-background font-semibold text-xs tracking-wider uppercase flex items-center gap-1.5 shadow-lg">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                        </svg>
                        Perbesar Foto
                      </span>
                    </div>

                    {/* Year badge */}
                    <div className="absolute top-2.5 right-2.5 z-10">
                      <span className="text-[10px] font-bold font-mono tracking-widest bg-background/90 backdrop-blur-md border border-text-secondary/20 px-2.5 py-0.5 rounded-full text-text-primary uppercase shadow">
                        {cert.issueDate}
                      </span>
                    </div>
                  </div>

                  {/* Certificate Info */}
                  <div className="flex flex-col flex-grow">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="w-2 h-2 rounded-full bg-text-primary/70 animate-pulse" />
                      <span className="text-xs font-semibold uppercase tracking-wider text-text-secondary truncate">
                        {cert.issuer}
                      </span>
                    </div>

                    <h4 className="text-base sm:text-lg font-bold text-text-primary tracking-tight line-clamp-2 group-hover:text-white transition-colors">
                      {cert.title}
                    </h4>

                    {/* ID & Link */}
                    <div className="mt-3 pt-3 border-t border-text-secondary/10 flex items-center justify-between text-xs">
                      {cert.credentialId ? (
                        <span className="font-mono text-[11px] text-text-secondary/80 truncate max-w-[170px]">
                          ID: {cert.credentialId}
                        </span>
                      ) : (
                        <span className="text-[11px] text-text-secondary/60">Verified Credential</span>
                      )}

                      {cert.credentialUrl ? (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="font-bold uppercase tracking-wider text-text-primary hover:text-text-secondary transition-colors inline-flex items-center gap-1 group/btn"
                        >
                          <span>Verifikasi</span>
                          <svg
                            className="w-3 h-3 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2.5"
                              d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                            />
                          </svg>
                        </a>
                      ) : (
                        <span className="text-[11px] font-semibold text-text-secondary">Official Certificate</span>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* ── Lightbox Modal ─────────────────────────────────────────────── */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-background/85 backdrop-blur-md"
            onClick={() => setSelectedCert(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-background border border-text-secondary/20 rounded-3xl p-4 sm:p-6 max-w-3xl w-full shadow-2xl relative flex flex-col gap-4 overflow-hidden"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-text-secondary">
                    {selectedCert.issuer} • {selectedCert.issueDate}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-text-primary tracking-tight">
                    {selectedCert.title}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedCert(null)}
                  className="p-2 rounded-xl bg-thirdary/60 border border-text-secondary/20 text-text-secondary hover:text-text-primary transition-colors"
                  aria-label="Tutup preview"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Full-size image */}
              <div className="w-full aspect-[16/11] rounded-2xl overflow-hidden bg-thirdary/30 border border-text-secondary/15 flex items-center justify-center">
                <img
                  src={selectedCert.image || '/certificates/cert-1.svg'}
                  alt={selectedCert.title}
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Modal Footer */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                {selectedCert.credentialId && (
                  <span className="font-mono text-xs text-text-secondary">
                    Credential ID:{' '}
                    <span className="text-text-primary font-bold">{selectedCert.credentialId}</span>
                  </span>
                )}
                {selectedCert.credentialUrl && (
                  <a
                    href={selectedCert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-auto px-4 py-2 rounded-xl bg-text-primary text-background font-bold text-xs uppercase tracking-wider hover:opacity-90 transition-opacity inline-flex items-center gap-1.5"
                  >
                    <span>Buka Link Verifikasi</span>
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
