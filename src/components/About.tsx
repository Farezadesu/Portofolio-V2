import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { ImageGlow } from './ImageGlow';

export const About: React.FC = () => {
  const { personal } = portfolioData;

  const detailsList = [
    { label: 'Place of Birth', value: personal.details.placeOfBirth },
    { label: 'Phone', value: personal.details.phone },
    { label: 'GPA', value: personal.details.gpa },
    { label: 'Email', value: personal.details.email, isEmail: true },
    { label: 'Education', value: personal.details.education },
  ];

  return (
    <section
      id="about"
      className="w-full max-w-7xl mx-auto py-24 md:py-32 cursor-default bg-background overflow-hidden border-t border-text-secondary/10"
    >
      <motion.div
        initial={{ opacity: 0, y: -40, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto px-6 md:px-12 mb-16 md:mb-24 w-full text-left"
      >
        <h2 className="text-sm font-bold tracking-[0.2em] text-text-secondary uppercase mb-4">
          Discover
        </h2>
        <h3 className="text-4xl md:text-5xl lg:text-6xl font-black text-text-primary tracking-tighter">
          About Me
        </h3>
      </motion.div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 px-6 md:px-12">
        {/* Left column: Image */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 hidden lg:flex flex-col items-center justify-center relative"
        >
          <div className="w-full max-w-[350px] lg:max-w-[450px] relative">
            <ImageGlow
              src={personal.aboutImage || personal.image || ''}
              alt={personal.fullName}
            />
          </div>
        </motion.div>

        {/* Right column: Texts */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          {/* Who Am I */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <h4 className="text-2xl font-black text-text-primary tracking-tight mb-2">
              Who Am I
            </h4>
            <p className="text-text-secondary text-base leading-relaxed font-medium">
              {personal.about.whoAmI}
            </p>
          </motion.div>

          {/* My Approach */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-8"
          >
            <h4 className="text-2xl font-black text-text-primary tracking-tight mb-2">
              My Approach
            </h4>
            <p className="text-text-secondary text-base leading-relaxed font-medium">
              {personal.about.approach}
            </p>
          </motion.div>

          {/* Personal Details */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="text-2xl font-black text-text-primary tracking-tight mb-4">
              Personal Details
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {detailsList.map((item, idx) => (
                <div
                  key={idx}
                  className="flex flex-col p-2 -m-2 rounded-xl transition-colors duration-300 hover:bg-thirdary/40"
                >
                  <span className="text-xs uppercase tracking-widest font-bold text-text-secondary mb-1">
                    {item.label}
                  </span>
                  {item.isEmail ? (
                    <a
                      href={`https://mail.google.com/mail/?view=cm&fs=1&to=${item.value}&su=Diskusi%20Proyek%20Web`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base font-semibold text-text-primary hover:text-text-secondary transition-colors underline decoration-text-secondary/30 underline-offset-4"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <span className="text-base font-semibold text-text-primary">
                      {item.value}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
