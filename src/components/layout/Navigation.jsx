import React, { useState, useEffect } from 'react';
import logo from '../../assets/logo.png';
import fire from "../../assets/fire.png";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [logoWidth, setLogoWidth] = useState(120);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 640) {
        setLogoWidth(80);
      } else if (width < 768) {
        setLogoWidth(100);
      } else if (width < 1024) {
        setLogoWidth(110);
      } else {
        setLogoWidth(120);
      }
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Handle scroll hide/show animation
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Scrolling down
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } 
      // Scrolling up
      else if (currentScrollY < lastScrollY) {
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const navLinks = [
    { href: '/', label: 'Expertises' },
    { href: '/', label: 'Work' },
    { href: '/', label: 'About' },
    { href: '/', label: 'Contact' },
  ];

  return (
    <nav 
      className={`nav fixed top-0 left-0 w-full z-[1000] px-4 sm:px-8 py-4 bg-transparent transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
        isVisible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
      }`}
    >
      <div className="flex justify-between items-center max-w-[1400px] mx-auto">
        {/* Logo */}
        <a href="/" className="inline-block z-[1000] transition-all duration-300">
          <img 
            src={logo} 
            alt="Get Hyped Logo" 
            width={logoWidth+10} 
            height={logoWidth / 3+30} 
            className="transition-all duration-300"
          />
        </a>

        {/* Desktop Navigation Links - Centered */}
        <div className="hidden lg:flex items-center justify-center absolute left-1/2 transform -translate-x-1/2">
          <div className="flex bg-white rounded-lg p-1 shadow-sm">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="relative px-1 md:px-2 py-1.5 md:py-2 text-sm md:text-base font-bold overflow-hidden group"
              >
                <span className="rounded-lg absolute inset-0 flex items-center justify-center bg-white transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-full">
                  {link.label}
                </span>
                <span className="rounded-lg absolute inset-0 flex items-center justify-center text-white bg-black transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] translate-y-full group-hover:translate-y-0">
                  {link.label}
                </span>
                <span className="invisible">{link.label}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Desktop CTA Button */}
        <div className="hidden lg:block z-10">
          <button
            className="group relative flex flex-row bg-[#FCB8FA] p-1 rounded-lg overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-rotate-6 active:rotate-6 hover:scale-105"
          >
            <span className="font-medium text-sm m-1 self-center transition-all duration-300 group-hover:scale-110 group-hover:translate-x-1">
              Get Results
            </span>
            <div className="p-1 rounded-lg bg-white transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-105 group-hover:-rotate-18 group-hover:translate-x-1">
              <img className="m-.5 transition-all duration-300 group-hover:scale-110" src={fire} height={20} width={20} alt="fire" />
            </div>
          </button>
        </div>

        {/* Mobile Menu Button - Pink background, turns white when clicked */}
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className={`lg:hidden relative w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 z-[1000] ${
            isMenuOpen ? 'bg-white shadow-lg' : 'bg-[#FCB8FA]'
          }`}
        >
          <div className="relative w-4 h-2">
            <span className={`absolute w-full h-0.5 bg-black left-0 transition-all duration-300 ${
              isMenuOpen ? 'top-1/2 -translate-y-1/2 rotate-45' : 'top-0'
            }`}></span>
            <span className={`absolute w-full h-0.5 bg-black left-0 transition-all duration-300 ${
              isMenuOpen ? 'top-1/2 -translate-y-1/2 -rotate-45' : 'bottom-0'
            }`}></span>
          </div>
        </button>

        {/* Mobile Menu Overlay - Full Screen with FCB8FA background */}
        <div className={`fixed inset-0 bg-[#FCB8FA] transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] z-[999] lg:hidden ${
          isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}>
          <div className="flex flex-col items-center justify-center h-full px-8">
            <div className="flex flex-col items-center gap-2 w-full max-w-md">
              {navLinks.map((link, index) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="relative text-center px-6 py-2 text-2xl font-bold overflow-hidden group rounded-xl"
                  style={{ 
                    animation: isMenuOpen ? `slideIn 0.5s ease-out ${index * 0.1}s forwards` : 'none',
                    opacity: 0,
                    transform: 'translateY(30px)'
                  }}
                >
                  {/* Original text (pink background with black text) */}
                  <span className="rounded-xl absolute inset-0 flex items-center justify-center bg-[#ffffff] transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-full">
                    {link.label}
                  </span>
                  
                  {/* New text (black background with white text) */}
                  <span className="rounded-xl absolute inset-0 flex items-center justify-center text-white bg-black transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] translate-y-full group-hover:translate-y-0">
                    {link.label}
                  </span>
                  
                  {/* Invisible placeholder */}
                  <span className="invisible">{link.label}</span>
                </a>
              ))}
              
              {/* Mobile CTA Button */}
              <button 
                onClick={() => {
                  setIsMenuOpen(false);
                  onModalOpen();
                }}
                className="group relative flex items-center justify-center gap-3 bg-white px-8 py-4 rounded-xl font-bold text-lg w-full mt-6 overflow-hidden transition-all duration-500 hover:scale-105"
                style={{ 
                  animation: isMenuOpen ? `slideIn 0.5s ease-out 0.4s forwards` : 'none',
                  opacity: 0,
                  transform: 'translateY(30px)'
                }}
              >
                <span className="relative z-10 transition-all duration-300 group-hover:scale-110">
                  Get Results
                </span>
                <div className="relative z-10 transition-all duration-500 group-hover:rotate-12 group-hover:scale-110">
                  <img src={fire} height={24} width={24} alt="fire" />
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Add animation keyframes */}
      <style >{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </nav>
  );
};

export default Navigation;