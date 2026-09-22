import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

export const Experience: React.FC = () => {
  const { experiences } = portfolioData;

  return (
    <section
      id="experience"
      className="w-full max-w-7xl mx-auto py-24 md:py-32 cursor-default bg-background relative border-t border-text-secondary/10"
    >
      <motion.div
        initial={{ opacity: 0, y: -40, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto px-6 md:px-12 mb-16 md:mb-24 w-full text-left"
      >
        <h2 className="text-sm font-bold tracking-[0.2em] text-text-secondary uppercase mb-4">
          Career Path
        </h2>
        <h3 className="text-4xl md:text-5xl lg:text-6xl font-black text-text-primary tracking-tighter">
          Work Experience
        </h3>
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative group/list flex flex-col">
        {experiences.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40, filter: 'blur(5px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group/item relative grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-8 p-6 md:p-8 -mx-6 md:-mx-8 rounded-2xl transition-all duration-500 hover:!opacity-100 hover:!blur-none group-hover/list:opacity-40 group-hover/list:blur-[2px] hover:bg-text-secondary/5 hover:shadow-lg border border-transparent hover:border-text-secondary/10"
          >
            {/* Period */}
            <div className="md:col-span-1 pt-1 md:pt-2">
              <span className="text-xs font-bold tracking-widest text-text-secondary uppercase">
                {item.period}
              </span>
            </div>

            {/* Role, Company, Description */}
            <div className="md:col-span-3 flex flex-col">
              <h4 className="text-2xl font-bold text-text-primary tracking-tight mb-1 group-hover/item:text-text-primary transition-colors">
                {item.role}
              </h4>
              <h5 className="text-sm font-bold text-text-secondary tracking-wide uppercase mb-6">
                {item.company}
              </h5>
              <p className="text-base text-text-secondary font-medium leading-relaxed">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
