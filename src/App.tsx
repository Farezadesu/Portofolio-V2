import React from 'react';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { TechStack } from './components/TechStack';
import { Certificates } from './components/Certificates';
import { Projects } from './components/Projects';
import { Contacts } from './components/Contacts';
import { Footer } from './components/Footer';
import { PersonaBackground } from './components/PersonaBackground';

export const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-background text-text-primary selection:bg-text-primary selection:text-background font-sans antialiased overflow-x-hidden transition-colors duration-300 relative">
      {/* Animated Persona Video Game Typography Background */}
      <PersonaBackground />

      {/* Loading Screen matching ryhar.my.id */}
      <Preloader />

      {/* Floating Capsule Header */}
      <Navbar />

      {/* Main Sections */}
      <main>
        <Hero />
        <About />
        <Experience />
        <TechStack />
        <Certificates />
        <Projects />
        <Contacts />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default App;
