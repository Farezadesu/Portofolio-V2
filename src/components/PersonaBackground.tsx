import React from 'react';
import { motion } from 'framer-motion';

export const PersonaBackground: React.FC = () => {
  const personaPhrases1 = [
    "TAKE YOUR TIME",
    "ALL-OUT ATTACK",
    "WAKE UP, GET UP, GET OUT THERE",
    "MASS DESTRUCTION",
    "THE PHANTOM THIEVES",
    "DISTORTION",
    "YOU'LL NEVER SEE IT COMING",
    "CHANGE OF HEART",
  ];

  const personaPhrases2 = [
    "I AM THOU, THOU ART I",
    "SHOW ME YOUR TRUE FORM",
    "BABY, BABY, BABY",
    "MEMENTOS",
    "RELOAD",
    "LIFE WILL CHANGE",
    "BURN MY DREAD",
    "STEAL YOUR HEART",
  ];

  return (
    <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden select-none">
      {/* 1. Slanted Kinetic Ribbon 1 (Top / Upper background) */}
      <div className="absolute -top-12 -left-20 -right-20 transform -rotate-[7deg] opacity-[0.035] dark:opacity-[0.045] pointer-events-none">
        <div className="flex whitespace-nowrap animate-marquee">
          {[...personaPhrases1, ...personaPhrases1, ...personaPhrases1].map((phrase, i) => (
            <div key={i} className="flex items-center gap-8 mx-6">
              <span className="text-5xl md:text-7xl font-black italic tracking-tighter text-text-primary uppercase drop-shadow-sm">
                {phrase}
              </span>
              <span className="text-3xl text-text-secondary">★</span>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Slanted Kinetic Ribbon 2 (Mid / Lower background) */}
      <div className="absolute top-[48%] -left-24 -right-24 transform rotate-[9deg] opacity-[0.025] dark:opacity-[0.035] pointer-events-none">
        <div className="flex whitespace-nowrap animate-marquee" style={{ animationDirection: 'reverse' }}>
          {[...personaPhrases2, ...personaPhrases2, ...personaPhrases2].map((phrase, i) => (
            <div key={i} className="flex items-center gap-8 mx-6">
              <span className="text-4xl md:text-6xl font-black italic tracking-tighter text-text-primary uppercase">
                {phrase}
              </span>
              <span className="text-2xl text-text-secondary">◆</span>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Slanted Kinetic Ribbon 3 (Bottom background) */}
      <div className="absolute -bottom-10 -left-20 -right-20 transform -rotate-[5deg] opacity-[0.03] dark:opacity-[0.04] pointer-events-none">
        <div className="flex whitespace-nowrap animate-marquee">
          {[...personaPhrases1, ...personaPhrases2].map((phrase, i) => (
            <div key={i} className="flex items-center gap-8 mx-6">
              <span className="text-5xl md:text-6xl font-black italic tracking-tighter text-text-primary uppercase">
                {phrase}
              </span>
              <span className="text-3xl text-text-secondary">✦</span>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Stylized Persona Comic Badges Floating in Margins */}
      
      {/* Badge 1: "TAKE YOUR TIME" (Top Right margin) */}
      <motion.div
        animate={{ y: [0, -10, 0], rotate: [-6, -4, -6] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-28 right-8 lg:right-24 opacity-[0.08] dark:opacity-[0.12] hidden md:block"
      >
        <div className="border-2 border-text-primary px-4 py-2 bg-text-primary text-background font-black italic tracking-wider text-xs md:text-sm shadow-xl transform -skew-x-12">
          TAKE YOUR TIME
        </div>
      </motion.div>

      {/* Badge 2: "ALL-OUT ATTACK!" (Mid Left margin) */}
      <motion.div
        animate={{ y: [0, 12, 0], rotate: [8, 10, 8] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute top-[35%] left-4 lg:left-16 opacity-[0.08] dark:opacity-[0.12] hidden md:block"
      >
        <div className="border-2 border-text-primary px-4 py-1.5 bg-background text-text-primary font-black italic tracking-tight text-xs md:text-sm uppercase shadow-2xl transform skew-x-6">
          ALL-OUT ATTACK! ★
        </div>
      </motion.div>

      {/* Badge 3: "I AM THOU, THOU ART I" (Around Projects Section) */}
      <motion.div
        animate={{ y: [0, -8, 0], rotate: [-3, -1, -3] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute top-[68%] right-6 lg:right-20 opacity-[0.07] dark:opacity-[0.1] hidden md:block"
      >
        <div className="border border-text-secondary/40 px-3 py-1 bg-thirdary/40 text-text-secondary font-mono tracking-widest text-[11px] uppercase">
          [ I AM THOU, THOU ART I ]
        </div>
      </motion.div>

      {/* Badge 4: "RELOAD" / "DISTORTION" (Lower Left) */}
      <motion.div
        animate={{ y: [0, 10, 0], rotate: [-8, -6, -8] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        className="absolute bottom-36 left-8 lg:left-24 opacity-[0.08] dark:opacity-[0.12] hidden md:block"
      >
        <div className="border-2 border-text-primary px-4 py-1 bg-text-primary text-background font-black italic tracking-widest text-xs uppercase transform -skew-x-12">
          DISTORTION // RELOAD
        </div>
      </motion.div>
    </div>
  );
};
