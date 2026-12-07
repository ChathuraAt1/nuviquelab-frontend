import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { HOW_IT_WORKS_STEPS, HowItWorksStep } from '../data/siteContent';
import { SectionHeader } from './ui/SectionHeader';

const STEP_ICON_SRCS: Record<HowItWorksStep['iconKey'], string> = {
  sources: '/how it works.svg',
  configure: '/how it works (2).svg',
  track: '/how it works (3).svg',
  quality: '/how it works (4).svg',
};

export const HowItWorks: React.FC = () => {
  const [activeStep, setActiveStep] = useState<string>('01');
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden bg-[#06010A] py-14 sm:py-16"
    >
      <div className="relative z-10 mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
        {/* Top Split Header: Title Left, Description Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <SectionHeader
              align="left"
              kicker="How It Works"
              titlePrefix="From Data Sources to"
              titleHighlight="Organized Workflows."
              titleWeightClass="font-normal"
            />
          </div>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 text-sm sm:text-base text-[#A69BB3] leading-relaxed"
          >
            Four structured stages connecting source inventories, pipeline
            configurations, execution tracking, and data quality reviews.
          </motion.p>
        </div>

        {/* 4-Column Horizon Glow Step Layout */}
        <div className="relative mt-14 overflow-hidden rounded-3xl border border-white/10 bg-[#06010A]">
          {/* Upper Purple-Violet Glow Backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[180px] sm:h-[200px]"
            style={{
              background:
                'radial-gradient(ellipse 75% 100% at 50% 100%, rgba(168, 85, 247, 0.55) 0%, rgba(139, 44, 245, 0.3) 45%, rgba(6, 1, 10, 0) 80%)',
            }}
          />
          {/* Sharp Horizon Divider Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-[180px] sm:top-[200px] h-[1px] bg-gradient-to-r from-transparent via-[#E9D5FF]/40 to-transparent"
          />

          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS_STEPS.map((item, idx) => {
              const iconSrc = STEP_ICON_SRCS[item.iconKey];
              const isSelected = activeStep === item.step;

              return (
                <motion.div
                  key={item.step}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  onMouseEnter={() => setActiveStep(item.step)}
                  onClick={() => setActiveStep(item.step)}
                  className={`group relative cursor-pointer border-b sm:border-b-0 sm:border-r last:border-b-0 last:border-r-0 border-white/12 px-6 pt-8 pb-8 transition-colors duration-200 ${
                    isSelected ? 'bg-[#A855F7]/[0.06]' : 'hover:bg-white/[0.02]'
                  }`}
                >
                  {/* Top-Right Corner Step Icon */}
                  <div
                    className={`absolute right-5 top-5 flex h-18 w-18 items-center justify-center rounded-2xl border transition-colors duration-200 ${
                      isSelected
                        ? 'border-[#C084FC]/70 bg-[#9333EA]/25'
                        : 'border-white/12 bg-[#0E0617]/80 group-hover:border-[#C084FC]/40'
                    }`}
                  >
                    <img
                      src={iconSrc}
                      alt=""
                      aria-hidden="true"
                      className="h-12 w-12 object-contain"
                    />
                  </div>

                  {/* Large Step Number in Upper Glow Zone */}
                  <div className="flex h-[148px] sm:h-[168px] items-center">
                    <span className="font-[family-name:var(--font-display)] text-6xl sm:text-7xl font-light tracking-tight tabular-nums text-white">
                      {item.step}
                    </span>
                  </div>

                  {/* Step Content Below Horizon */}
                  <div className="pt-6">
                    <h3 className="font-[family-name:var(--font-display)] text-base sm:text-lg font-normal text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#A69BB3] leading-relaxed">
                      {item.description}
                    </p>
                    <p className="mt-3 text-xs font-medium text-[#D8B4FE]/90 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
