import React, { useState, useEffect } from 'react';

export const Navbar: React.FC = () => {
  // Read the real initial theme from DOM (set by the inline script in index.html)
  const [isDark, setIsDark] = useState(() =>
    document.documentElement.classList.contains('dark')
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { name: 'Home', link: 'home' },
    { name: 'About', link: 'about' },
    { name: 'Experience', link: 'experience' },
    { name: 'Projects', link: 'projects' },
    { name: 'Contacts', link: 'contacts' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      for (const item of navLinks) {
        const el = document.getElementById(item.link);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(item.link);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    localStorage.setItem('theme', nextDark ? 'dark' : 'light');
    if (nextDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-4 md:top-6 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none w-full">
      <div className="w-full max-w-5xl pointer-events-auto">
        <div className="relative flex items-center justify-between py-3 md:py-4 px-6 md:px-8 bg-background/80 backdrop-blur-md border border-text-secondary/20 rounded-full shadow-lg transition-colors duration-300">
          {/* Logo */}
          <div className="flex flex-row items-center">
            <button
              onClick={() => scrollToSection('home')}
              className="text-xl md:text-2xl font-black text-text-primary tracking-tighter cursor-pointer"
            >
              PORTFOLIO<span className="text-text-secondary">.</span>
            </button>
          </div>

          {/* Desktop Nav */}
          <nav className="flex-row md:gap-8 lg:gap-10 hidden lg:flex items-center">
            {navLinks.map((item) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.link)}
                className={`
                  ${
                    activeSection === item.link
                      ? 'text-text-primary font-bold'
                      : 'text-text-secondary font-medium hover:text-text-primary'
                  } 
                  cursor-pointer text-sm md:text-base tracking-wide flex flex-row items-center transition-colors duration-200 ease-in-out
                `}
              >
                {item.name}
              </button>
            ))}
          </nav>

          {/* Controls: Theme toggle & Mobile menu */}
          <div className="flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="cursor-pointer text-text-secondary hover:text-text-primary transition-colors p-1"
              aria-label="Toggle Theme"
            >
              {isDark ? (
                // Moon Icon
                <svg
                  className="w-5 h-5 md:w-6 md:h-6"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 21a9 9 0 0 1-.5-17.986V3c-.354.966-.5 1.911-.5 3a9 9 0 0 0 9 9c.239 0 .254.018.488 0A9.004 9.004 0 0 1 12 21Z"
                  />
                </svg>
              ) : (
                // Sun Icon
                <svg
                  className="w-5 h-5 md:w-6 md:h-6"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 5V3m0 18v-2M7.05 7.05 5.636 5.636m12.728 12.728L16.95 16.95M5 12H3m18 0h-2M7.05 16.95l-1.414 1.414M18.364 5.636 16.95 7.05M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z"
                  />
                </svg>
              )}
            </button>

            {/* Hamburger button for mobile */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden text-text-secondary hover:text-text-primary p-1"
              aria-label="Toggle Navigation"
            >
              <svg
                className="w-6 md:w-7"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeWidth="2"
                  d={menuOpen ? 'M6 18L18 6M6 6l12 12' : 'M5 7h14M5 12h14M5 17h14'}
                />
              </svg>
            </button>
          </div>

          {/* Mobile Menu Dropdown */}
          <div
            className={`${
              menuOpen ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
            } lg:hidden transform absolute top-16 right-4 z-50 origin-top-right transition-all duration-300 ease-in-out`}
          >
            <div className="flex flex-col gap-6 bg-background/95 backdrop-blur-md border border-text-secondary/10 p-6 rounded-2xl shadow-xl w-48">
              {navLinks.map((item) => (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.link)}
                  className={`
                    ${
                      activeSection === item.link
                        ? 'text-text-primary font-bold'
                        : 'text-text-secondary font-medium'
                    } 
                    cursor-pointer text-sm md:text-base flex flex-row items-center hover:text-text-primary transition-colors duration-200 ease-in-out text-left
                  `}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
