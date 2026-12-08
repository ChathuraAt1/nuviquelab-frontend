import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/siteContent';
import { BrandLogo } from './ui/BrandLogo';

interface HeaderProps {
  onNavigate: (sectionId: string) => void;
  isProductPage?: boolean;
}

export const Header: React.FC<HeaderProps> = ({ onNavigate, isProductPage = false }) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>('home');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const scrollPosition = window.scrollY + 140;
      let matched: string | null = null;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (
          el &&
          scrollPosition >= el.offsetTop &&
          scrollPosition < el.offsetTop + el.offsetHeight
        ) {
          matched = NAV_ITEMS[i].id;
          break;
        }
      }
      setActiveSection(matched);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024 && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [mobileMenuOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLElement>, id: string) => {
    if (isProductPage) {
      setMobileMenuOpen(false);
      return;
    }
    e.preventDefault();
    setMobileMenuOpen(false);
    setActiveSection(id);
    onNavigate(id);
  };

  return (
    <motion.header
      initial={prefersReducedMotion ? false : { y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-40 px-3 sm:px-6 pt-3.5 sm:pt-5 pointer-events-none"
    >
      <div
        className={`pointer-events-auto mx-auto w-full lg:w-auto lg:max-w-fit rounded-full transition-all duration-200 ${
          scrolled || mobileMenuOpen
            ? 'bg-[#0C0513]/92 backdrop-blur-xl border border-white/15'
            : 'bg-[#100719]/75 backdrop-blur-lg border border-white/10'
        }`}
      >
        <div className="flex h-13 sm:h-14 items-center justify-between gap-4 lg:gap-6 px-4 sm:px-5">
          <BrandLogo
            size="sm"
            onClick={(e) => {
              if (isProductPage) {
                e.preventDefault();
                window.location.href = '/';
                return;
              }
              handleLinkClick(e, 'home');
            }}
          />

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            onMouseLeave={() => setHoveredId(null)}
            className="hidden lg:flex items-center gap-1 rounded-full bg-white/[0.03] p-1 border border-white/[0.06]"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              const isHovered = hoveredId === item.id;
              return (
                <a
                  key={item.id}
                  href={isProductPage ? (item.id === 'home' ? '/' : `/#${item.id}`) : item.href}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  onMouseEnter={() => setHoveredId(item.id)}
                  className={`relative px-4 py-1.5 text-[13px] font-medium font-[family-name:var(--font-display)] whitespace-nowrap shrink-0 transition-colors duration-200 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C084FC] ${
                    isActive ? 'text-white' : 'text-[#A69BB3] hover:text-[#F5E9FF]'
                  }`}
                >
                  {isHovered && !isActive && (
                    <motion.span
                      layoutId="hoverNavPill"
                      transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-[#A855F7]/15 border border-[#C084FC]/20"
                    />
                  )}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: 'spring', stiffness: 500, damping: 35, mass: 0.8 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-b from-[#A855F7] to-[#7E22CE] border border-[#D8B4FE]/35 shadow-sm shadow-[#7E22CE]/40"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="/product"
              className="uiverse-cta-btn hidden sm:inline-block text-[13px] whitespace-nowrap shrink-0 focus-visible:ring-2 focus-visible:ring-[#C084FC]"
            >
              <div className="uiverse-cta-wrapper">
                <span>Get Started</span>
                <div className="uiverse-cta-circle uiverse-cta-circle-12" />
                <div className="uiverse-cta-circle uiverse-cta-circle-11" />
                <div className="uiverse-cta-circle uiverse-cta-circle-10" />
                <div className="uiverse-cta-circle uiverse-cta-circle-9" />
                <div className="uiverse-cta-circle uiverse-cta-circle-8" />
                <div className="uiverse-cta-circle uiverse-cta-circle-7" />
                <div className="uiverse-cta-circle uiverse-cta-circle-6" />
                <div className="uiverse-cta-circle uiverse-cta-circle-5" />
                <div className="uiverse-cta-circle uiverse-cta-circle-4" />
                <div className="uiverse-cta-circle uiverse-cta-circle-3" />
                <div className="uiverse-cta-circle uiverse-cta-circle-2" />
                <div className="uiverse-cta-circle uiverse-cta-circle-1" />
              </div>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/5 text-white transition-colors hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C084FC]"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Floating Panel */}
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto mx-auto mt-2.5 w-full rounded-3xl bg-[#0D0415]/95 backdrop-blur-2xl border border-[#C084FC]/25 p-4 shadow-2xl shadow-[#06010A]/80 lg:hidden"
          >
            <nav
              aria-label="Mobile Navigation"
              className="flex flex-col gap-1.5"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={isProductPage ? (item.id === 'home' ? '/' : `/#${item.id}`) : item.href}
                    onClick={(e) => handleLinkClick(e, item.id)}
                    className={`flex min-h-[44px] items-center justify-between rounded-full px-4 py-2.5 text-sm font-medium font-[family-name:var(--font-display)] transition-all duration-200 ${
                      isActive
                        ? 'bg-gradient-to-b from-[#A855F7] to-[#7E22CE] text-white border border-[#D8B4FE]/35 shadow-sm shadow-[#7E22CE]/40'
                        : 'text-[#A69BB3] hover:bg-[#A855F7]/15 hover:text-[#F5E9FF] border border-transparent'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-2 w-2 rounded-full bg-[#E9D5FF] shadow-[0_0_8px_#A855F7]" />
                    )}
                  </a>
                );
              })}
              <div className="pt-3 mt-1.5 border-t border-white/10">
                <a
                  href="/product"
                  className="uiverse-cta-btn block w-full text-sm focus-visible:ring-2 focus-visible:ring-[#C084FC]"
                >
                  <div className="uiverse-cta-wrapper flex min-h-[44px] items-center justify-center">
                    <span>Get Started</span>
                    <div className="uiverse-cta-circle uiverse-cta-circle-12" />
                    <div className="uiverse-cta-circle uiverse-cta-circle-11" />
                    <div className="uiverse-cta-circle uiverse-cta-circle-10" />
                    <div className="uiverse-cta-circle uiverse-cta-circle-9" />
                    <div className="uiverse-cta-circle uiverse-cta-circle-8" />
                    <div className="uiverse-cta-circle uiverse-cta-circle-7" />
                    <div className="uiverse-cta-circle uiverse-cta-circle-6" />
                    <div className="uiverse-cta-circle uiverse-cta-circle-5" />
                    <div className="uiverse-cta-circle uiverse-cta-circle-4" />
                    <div className="uiverse-cta-circle uiverse-cta-circle-3" />
                    <div className="uiverse-cta-circle uiverse-cta-circle-2" />
                    <div className="uiverse-cta-circle uiverse-cta-circle-1" />
                  </div>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
