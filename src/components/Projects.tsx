import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

export const Projects: React.FC = () => {
  const { projects, personal } = portfolioData;

  return (
    <section
      id="projects"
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
          Portfolio
        </h2>
        <h3 className="text-4xl md:text-5xl lg:text-6xl font-black text-text-primary tracking-tighter">
          Selected Works
        </h3>
      </motion.div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto gap-8 px-6 md:px-12">
        {projects.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="h-full"
          >
            <div className="relative overflow-hidden group flex flex-col h-full bg-background border border-text-secondary/20 hover:border-text-primary/50 rounded-xl transition-all duration-500 shadow-sm hover:shadow-2xl">
              {/* Shine effect overlay */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(-45deg, hsla(0,0%,0%,0) 60%, rgba(255, 255, 255, 0.08) 70%, hsla(0,0%,0%,0) 100%)',
                  backgroundSize: '250% 250%, 100% 100%',
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: '-100% -100%, 0 0',
                  pointerEvents: 'none',
                }}
              />

              {/* Image Preview */}
              <div className="relative overflow-hidden aspect-[16/10] bg-text-secondary/5 border-b border-text-secondary/10">
                <img
                  src={project.image}
                  alt={project.title}
                  className="object-cover transition-all duration-700 group-hover:scale-105 w-full h-full"
                />

                {/* Hover Tech Tags */}
                <div className="absolute top-4 right-4 flex flex-wrap gap-1.5 justify-end z-10 opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-y-2 group-hover:translate-y-0">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-bold bg-background/90 text-text-primary px-2 py-1 rounded backdrop-blur-md border border-text-secondary/20 uppercase tracking-widest shadow-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Content */}
              <div className="p-6 md:p-8 flex flex-col flex-grow justify-between">
                <div>
                  <h4 className="text-2xl font-bold text-text-primary tracking-tight mb-2 group-hover:text-text-primary transition-colors">
                    {project.title}
                  </h4>
                  <p className="text-text-secondary font-medium text-sm leading-relaxed mb-6">
                    {project.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-text-secondary/10">
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-bold uppercase tracking-widest text-text-primary hover:text-text-secondary transition-colors flex items-center gap-1"
                    >
                      <span>Live Demo</span>
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                        />
                      </svg>
                    </a>
                  )}

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-bold uppercase tracking-widest text-text-secondary hover:text-text-primary transition-colors flex items-center gap-1"
                    >
                      <span>GitHub</span>
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M14 5l7 7m0 0l-7 7m7-7H3"
                        />
                      </svg>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* View More Project Button */}
      <div className="flex justify-center mt-16 px-6">
        <a
          href={personal.socials.github}
          target="_blank"
          rel="noopener noreferrer"
          className="cursor-pointer text-sm md:text-base font-bold border-2 border-text-secondary/20 hover:border-text-primary text-text-primary px-8 py-4 rounded-xl flex flex-row items-center justify-center gap-3 hover:-translate-y-1.5 hover:scale-[1.02] hover:bg-thirdary/40 transition-all duration-300 ease-out bg-background/50 backdrop-blur-sm shadow-[0_4px_10px_rgb(0,0,0,0.03)] dark:shadow-[0_4px_10px_rgba(255,255,255,0.02)]"
        >
          View More Project
        </a>
      </div>
    </section>
  );
};
