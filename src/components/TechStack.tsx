import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

export const TechStack: React.FC = () => {
  const { techCategories } = portfolioData;

  return (
    <section
      id="techstack"
      className="w-full max-w-7xl mx-auto py-24 md:py-32 cursor-default bg-background relative border-t border-text-secondary/10 overflow-hidden"
    >
      <motion.div
        initial={{ opacity: 0, y: -40, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto px-6 md:px-12 mb-16 md:mb-24 w-full text-left"
      >
        <h2 className="text-sm font-bold tracking-[0.2em] text-text-secondary uppercase mb-4">
          Skills & Tools
        </h2>
        <h3 className="text-4xl md:text-5xl lg:text-6xl font-black text-text-primary tracking-tighter">
          My Tech Stack
        </h3>
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-16">
        {techCategories.map((category, catIdx) => (
          <div
            key={category.title}
            className="flex flex-col md:flex-row gap-8 md:gap-16 items-start"
          >
            {/* Category Left Description */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: catIdx * 0.1 }}
              className="md:w-1/3"
            >
              <h4 className="text-2xl font-black text-text-primary tracking-tight mb-2">
                {category.title}
              </h4>
              <p className="text-text-secondary font-medium text-sm">
                {category.description}
              </p>
            </motion.div>

            {/* Category Right Grid */}
            <div className="md:w-2/3 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 w-full">
              {category.items.map((item, itemIdx) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: itemIdx * 0.05 }}
                  className="h-full"
                >
                  <div className="group flex flex-col items-center justify-center p-6 bg-thirdary/20 hover:bg-thirdary/50 border border-text-secondary/10 hover:border-text-primary/50 rounded-2xl transition-all duration-300 hover:-translate-y-2 h-full">
                    <div className="w-12 h-12 mb-4 transition-colors flex items-center justify-center pointer-events-none">
                      <img
                        src={item.icon}
                        alt={item.name}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <span className="text-sm font-bold text-text-primary text-center">
                      {item.name}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
