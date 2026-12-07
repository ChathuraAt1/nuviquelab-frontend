import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { COMPANY_INFO, NAV_ITEMS } from '../data/siteContent';
import { BrandLogo } from './ui/BrandLogo';
import { LegalDocType } from './ui/LegalModal';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenLegal: (doc: LegalDocType) => void;
}

const SOCIAL_LINKS = [
  {
    name: 'Facebook',
    href: 'https://facebook.com',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
        <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.7V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1V11H8v3h2.4v8h3.1z" />
      </svg>
    ),
  },
  {
    name: 'YouTube',
    href: 'https://youtube.com',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
        <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8zM10 15.2V8.8l5.2 3.2-5.2 3.2z" />
      </svg>
    ),
  },
  {
    name: 'Medium',
    href: 'https://medium.com',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
        <path d="M2.8 7.4c0-.3-.1-.6-.4-.8L1 4.9V4.6h4.9l3.8 8.3 3.3-8.3h4.7v.3l-1.3 1.2c-.1.1-.2.2-.1.4v10.2c0 .2 0 .3.1.4l1.3 1.2v.3h-6.4v-.3l1.3-1.3c.1-.1.1-.2.1-.4V8.5l-3.7 9.4h-.5L4.1 8.5v7.1c0 .3.1.6.3.9l1.7 2.1v.3H1.3v-.3l1.7-2.1c.2-.2.3-.6.3-.9V7.4z" />
      </svg>
    ),
  },
  {
    name: 'Pinterest',
    href: 'https://pinterest.com',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
        <path d="M12.2 2C6.8 2 4 5.8 4 9.5c0 2.2.9 4.2 2.7 4.9.3.1.5 0 .6-.3l.4-1.5c.1-.3 0-.4-.2-.7-.5-.6-.8-1.4-.8-2.4 0-3 2.3-5.6 5.8-5.6 3.1 0 5 1.9 5 4.6 0 3.4-1.6 6.2-3.9 6.2-1.3 0-2.2-1-1.9-2.3.4-1.5 1.1-3.1 1.1-4.2 0-1-.5-1.8-1.6-1.8-1.3 0-2.3 1.3-2.3 3.1 0 1.1.4 1.9.4 1.9l-1.5 6.4c-.4 1.8-.1 4 0 4.2 0 .1.2.2.3.1.1-.1 1.7-2.1 2.2-3.9l.8-3c.4.8 1.6 1.5 2.9 1.5 3.8 0 6.5-3.4 6.5-8 0-3.5-3-6.6-7.8-6.6z" />
      </svg>
    ),
  },
  {
    name: 'X',
    href: 'https://x.com',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M18.2 2.3h3.3l-7.2 8.2 8.5 11.2h-6.6l-5.2-6.8-5.9 6.8H1.8l7.7-8.8L1.3 2.3h6.8l4.7 6.2 5.4-6.2zm-1.2 17.4h1.8L7.1 4.2H5.2l11.8 15.5z" />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
        <path d="M6.9 8.5H3.6V19h3.3V8.5zM5.2 3.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8zM20.4 12.8c0-3.1-1.7-4.6-3.9-4.6-1.8 0-2.6 1-3 1.7V8.5h-3.3V19h3.3v-5.6c0-1.5.3-2.9 2.1-2.9 1.8 0 1.8 1.7 1.8 3V19h3.3v-6.2z" />
      </svg>
    ),
  },
  {
    name: 'Crunchbase',
    href: 'https://crunchbase.com',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
        <path d="M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm4.6 12.8c1.1 0 2-.5 2.5-1.3l-1.2-.8c-.3.5-.8.8-1.3.8-.9 0-1.6-.7-1.6-1.6s.7-1.6 1.6-1.6c.5 0 1 .3 1.3.8l1.2-.8c-.5-.8-1.4-1.3-2.5-1.3-1.7 0-3 1.3-3 3s1.3 2.8 3 2.8zm5.9 0c1.6 0 2.9-1.3 2.9-2.9s-1.3-2.9-2.9-2.9c-.6 0-1.2.2-1.6.6V7.5h-1.4v8.2h1.4v-.5c.4.4 1 .6 1.6.6zm-.2-4.4c.9 0 1.6.7 1.6 1.6s-.7 1.6-1.6 1.6-1.6-.7-1.6-1.6.7-1.6 1.6-1.6z" />
      </svg>
    ),
  },
  {
    name: 'F6S',
    href: 'https://f6s.com',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM6.2 8.2h3.4v1.4H7.6v1.8h1.8v1.4H7.6v3H6.2V8.2zm4.4 0h3.6v1.4h-2.2v1.6h1.7c.7 0 1.1.4 1.1 1.1v2.4c0 .7-.4 1.1-1.1 1.1h-2.5c-.7 0-1.1-.4-1.1-1.1V9.3c0-.7.4-1.1 1.1-1.1zm1.4 4.4v1.8h1.4v-1.8H12zm3.6-4.4h3.2v1.4h-1.8v1.6h1.3c.7 0 1.1.4 1.1 1.1v2.4c0 .7-.4 1.1-1.1 1.1h-2.7v-1.4h1.7v-1.8h-1.2c-.7 0-1.1-.4-1.1-1.1V9.3c0-.7.4-1.1 1.1-1.1z"
        />
      </svg>
    ),
  },
];

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenLegal }) => {
  const prefersReducedMotion = useReducedMotion();

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    onNavigate(id);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden bg-[#06010A] pt-12 pb-6">
      {/* Upper Purple-Violet Atmospheric Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 55% at 50% 60%, rgba(168, 85, 247, 0.24) 0%, rgba(139, 44, 245, 0.11) 45%, rgba(6, 1, 10, 0) 70%)',
        }}
      />

      {/* Curved Planetary Horizon Arc */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 bottom-[-430px] sm:bottom-[-425px] lg:bottom-[-415px] h-[520px] w-[180%] sm:w-[145%] -translate-x-1/2 rounded-[100%] border-t-2 border-[#E9D5FF]/75 bg-[#06010A] shadow-[0_-12px_45px_rgba(168,85,247,0.5),0_-4px_18px_rgba(233,213,255,0.4)]"
      />

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8"
      >
        {/* Top Split Area: Brand + Description + Social Pills Left, Pill Quicklinks Right */}
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8 lg:gap-10 pb-12 sm:pb-16 lg:pb-20">
          <div className="max-w-lg space-y-5">
            <BrandLogo onClick={(e) => handleLinkClick(e, 'home')} />

            <p className="text-sm text-[#D6CCE2]/90 leading-relaxed">
              Organize data sources, configure processing workflows, and monitor
              pipeline activities through one centralized data engineering
              platform.
            </p>

            {/* Social Media Pill Buttons */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/[0.06] text-[#E9D5FF] transition-colors hover:border-[#E9D5FF]/65 hover:bg-[#A855F7]/25 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C084FC]"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Right Pill-Designed Quicklinks (including Legal) */}
          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-2.5 lg:pt-2 lg:justify-end"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.id)}
                className="rounded-full border border-white/18 bg-white/[0.05] px-4 py-1.5 font-[family-name:var(--font-display)] text-xs sm:text-sm font-normal text-[#E9D5FF] transition-colors hover:border-[#E9D5FF]/60 hover:bg-[#A855F7]/25 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C084FC]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#pricing"
              onClick={(e) => handleLinkClick(e, 'pricing')}
              className="rounded-full border border-white/18 bg-white/[0.05] px-4 py-1.5 font-[family-name:var(--font-display)] text-xs sm:text-sm font-normal text-[#E9D5FF] transition-colors hover:border-[#E9D5FF]/60 hover:bg-[#A855F7]/25 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C084FC]"
            >
              Pricing
            </a>
            <a
              href="#faq"
              onClick={(e) => handleLinkClick(e, 'faq')}
              className="rounded-full border border-white/18 bg-white/[0.05] px-4 py-1.5 font-[family-name:var(--font-display)] text-xs sm:text-sm font-normal text-[#E9D5FF] transition-colors hover:border-[#E9D5FF]/60 hover:bg-[#A855F7]/25 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C084FC]"
            >
              FAQ
            </a>
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="rounded-full border border-white/18 bg-white/[0.05] px-4 py-1.5 font-[family-name:var(--font-display)] text-xs sm:text-sm font-normal text-[#E9D5FF] transition-colors hover:border-[#E9D5FF]/60 hover:bg-[#A855F7]/25 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C084FC]"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="rounded-full border border-white/18 bg-white/[0.05] px-4 py-1.5 font-[family-name:var(--font-display)] text-xs sm:text-sm font-normal text-[#E9D5FF] transition-colors hover:border-[#E9D5FF]/60 hover:bg-[#A855F7]/25 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C084FC]"
            >
              Terms &amp; Conditions
            </button>
          </nav>
        </div>

        {/* Centered Copyright Bar */}
        <div className="pt-6 text-center text-xs text-[#A69BB3]">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.companyName}. All rights
            reserved.
          </p>
        </div>
      </motion.div>
    </footer>
  );
};
