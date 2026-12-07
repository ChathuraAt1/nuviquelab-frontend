import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { GradientButton } from './ui/GradientButton';

interface HeroProps {
  onExplorePlatform: () => void;
  onContactUs: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onExplorePlatform,
  onContactUs,
}) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative flex items-center justify-center overflow-hidden bg-[#06010A] pt-28 pb-16 sm:pt-32 sm:pb-20 lg:min-h-screen lg:h-screen lg:pt-20 lg:pb-8"
    >
      {/* Static Symmetric Left & Right Angled Prism Beams (No Glow Animations) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Dark overlay on small/mobile devices so prism beams don't obscure text */}
        <div className="absolute inset-0 z-10 bg-[#06010A]/65 lg:hidden" />
        <div
          className="absolute -top-28 left-1/2 h-[360px] w-[720px] -translate-x-1/2 rounded-full opacity-25 blur-[130px]"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(147, 51, 234, 0.38) 0%, transparent 72%)',
          }}
        />

        {/* LEFT STATIC PRISM CHEVRON */}
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { opacity: [0.65, 1, 0.65] }
          }
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[70px] sm:top-[60px] lg:top-[12%] -left-28 sm:-left-16 h-[420px] sm:h-[520px] w-[260px] sm:w-[340px]"
        >
          <svg viewBox="0 0 320 520" className="relative h-full w-full" fill="none">
            <defs>
              <linearGradient id="leftPrismFill" x1="290" y1="260" x2="20" y2="260" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.82" />
                <stop offset="10%" stopColor="#E9D5FF" stopOpacity="0.65" />
                <stop offset="36%" stopColor="#A855F7" stopOpacity="0.34" />
                <stop offset="76%" stopColor="#581C87" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#06010A" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="leftPrismEdge" x1="0" y1="20" x2="290" y2="260" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#9333EA" stopOpacity="0" />
                <stop offset="65%" stopColor="#E9D5FF" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.95" />
              </linearGradient>
            </defs>
            <path
              d="M 0 10 C 130 115, 275 190, 275 260 C 275 330, 130 405, 0 510 L 0 10 Z"
              fill="url(#leftPrismFill)"
            />
            <motion.path
              d="M 10 20 C 135 120, 275 192, 275 260 C 275 328, 135 400, 10 500"
              stroke="url(#leftPrismEdge)"
              strokeWidth="2.5"
              strokeLinecap="round"
              style={{ filter: 'drop-shadow(0 0 10px rgba(168,85,247,0.65))' }}
              animate={
                prefersReducedMotion
                  ? undefined
                  : { opacity: [0.55, 1, 0.55] }
              }
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            />
          </svg>
        </motion.div>

        {/* RIGHT STATIC PRISM CHEVRON */}
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { opacity: [0.65, 1, 0.65] }
          }
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 2.5 }}
          className="absolute top-[150px] sm:top-[140px] lg:top-auto lg:bottom-[10%] -right-28 sm:-right-16 h-[420px] sm:h-[520px] w-[260px] sm:w-[340px]"
        >
          <svg viewBox="0 0 320 520" className="relative h-full w-full" fill="none">
            <defs>
              <linearGradient id="rightPrismFill" x1="30" y1="260" x2="300" y2="260" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.82" />
                <stop offset="10%" stopColor="#E9D5FF" stopOpacity="0.65" />
                <stop offset="36%" stopColor="#A855F7" stopOpacity="0.34" />
                <stop offset="76%" stopColor="#581C87" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#06010A" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="rightPrismEdge" x1="320" y1="20" x2="40" y2="260" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#9333EA" stopOpacity="0" />
                <stop offset="65%" stopColor="#E9D5FF" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.95" />
              </linearGradient>
            </defs>
            <path
              d="M 320 10 C 190 115, 45 190, 45 260 C 45 330, 190 405, 320 510 L 320 10 Z"
              fill="url(#rightPrismFill)"
            />
            <motion.path
              d="M 310 20 C 185 120, 45 192, 45 260 C 45 328, 185 400, 310 500"
              stroke="url(#rightPrismEdge)"
              strokeWidth="2.5"
              strokeLinecap="round"
              style={{ filter: 'drop-shadow(0 0 10px rgba(168,85,247,0.65))' }}
              animate={
                prefersReducedMotion
                  ? undefined
                  : { opacity: [0.55, 1, 0.55] }
              }
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
            />
          </svg>
        </motion.div>
      </div>

      {/* Main Centered Hero Copy (Layout Kept Intact) */}
      <div className="relative z-10 mx-auto w-full max-w-[1220px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
        
          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="font-medium tracking-[-0.03em] text-white [text-wrap:balance]"
            style={{
              fontSize: 'clamp(2.35rem, 5.2vw, 4.45rem)',
              lineHeight: 1.07,
            }}
          >
            Transform Your Data Workflows.{' '}
            <br className="hidden sm:inline" />
            Build <span className="text-gradient-violet">Smarter Pipelines.</span>
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-6 max-w-xl text-sm sm:text-base md:text-md text-[#A69BB3] leading-relaxed"
          >
            Organize data sources, configure processing workflows, and monitor
            pipeline activities through one centralized data engineering platform.
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex w-full sm:w-auto sm:inline-flex flex-col sm:flex-row items-center gap-3 rounded-3xl sm:rounded-full border border-white/12 bg-[#100719]/85 p-2 backdrop-blur-md"
          >
            <GradientButton
              href="#features"
              onClick={(e) => {
                e.preventDefault();
                onExplorePlatform();
              }}
              variant="primary"
              size="md"
              showArrow={false}
              className="w-full sm:w-auto"
            >
              Explore Platform
            </GradientButton>

            <GradientButton
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onContactUs();
              }}
              variant="secondary"
              size="md"
              showArrow={false}
              className="w-full sm:w-auto"
            >
              Contact Us
            </GradientButton>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
