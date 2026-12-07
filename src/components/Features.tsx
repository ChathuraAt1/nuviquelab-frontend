import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { FEATURES_LIST, FeatureItem } from '../data/siteContent';
import { SectionHeader } from './ui/SectionHeader';

const EXTRA_FEATURES: FeatureItem[] = [
  {
    id: 'schema-governance',
    number: '07',
    title: 'Schema & Governance',
    description:
      'Standardize schema definitions, ownership records, and audit-ready governance documentation across teams.',
    highlights: [],
    iconKey: 'source',
  },
  {
    id: 'team-collaboration',
    number: '08',
    title: 'Team Collaboration',
    description:
      'Coordinate data engineering teams with structured workspace notes, shared reviews, and clear ownership.',
    highlights: [],
    iconKey: 'pipeline',
  },
];

const ALL_FEATURES: FeatureItem[] = [...FEATURES_LIST, ...EXTRA_FEATURES];

const COLUMN_GROUPS: { items: FeatureItem[]; offsetClass: string }[] = [
  { items: ALL_FEATURES.slice(0, 2), offsetClass: '' },
  { items: ALL_FEATURES.slice(2, 4), offsetClass: 'lg:mt-14' },
  { items: ALL_FEATURES.slice(4, 6), offsetClass: 'lg:mt-24' },
  { items: ALL_FEATURES.slice(6, 8), offsetClass: '' },
];

export const Features: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="features"
      className="relative overflow-hidden bg-cosmic-section py-14 sm:py-16"
    >
      <div className="relative z-10 mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
        <SectionHeader
          kicker="Platform Capabilities"
          titlePrefix="Everything You Need to"
          titleHighlight="Organize Your Data Operations."
          description="Explore our seven core architectural modules designed for structured pipeline governance."
        />

        {/* 4-Column Staggered Masonry Grid (2 - 2 - 1 - 2) */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-start">
          {COLUMN_GROUPS.map((col, colIdx) => (
            <div key={colIdx} className={`flex flex-col gap-5 ${col.offsetClass}`}>
              {col.items.map((feature, itemIdx) => {
                const isHighlighted = feature.number === '04';
                const cardIndex = colIdx * 2 + itemIdx;
                const beamConfigs = [
                  { duration: '6.5s', delay: '-1.2s', direction: 'normal' },
                  { duration: '8.2s', delay: '-4.5s', direction: 'reverse' },
                  { duration: '7.4s', delay: '-2.8s', direction: 'reverse' },
                  { duration: '6.0s', delay: '-0.7s', direction: 'normal' },
                  { duration: '9.0s', delay: '-5.3s', direction: 'normal' },
                  { duration: '7.1s', delay: '-3.1s', direction: 'reverse' },
                  { duration: '8.6s', delay: '-1.9s', direction: 'reverse' },
                  { duration: '6.8s', delay: '-4.0s', direction: 'normal' },
                ];
                const beam = beamConfigs[cardIndex % beamConfigs.length];
                return (
                  <motion.div
                    key={feature.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.5,
                      delay: cardIndex * 0.06,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    style={
                      {
                        '--beam-duration': beam.duration,
                        '--beam-delay': beam.delay,
                        '--beam-direction': beam.direction,
                      } as React.CSSProperties
                    }
                    className={`feature-border-beam group relative flex min-h-[240px] flex-col justify-between overflow-hidden rounded-2xl border p-6 transition-all duration-200 ${
                      isHighlighted
                        ? 'border-[#D8B4FE]/45 bg-[radial-gradient(ellipse_at_bottom_right,rgba(168,85,247,0.48),rgba(88,28,135,0.55)_45%,rgba(15,6,26,0.96))] shadow-lg shadow-[#7E22CE]/25'
                        : 'border-white/12 bg-[radial-gradient(ellipse_at_top_right,rgba(168,85,247,0.22),rgba(17,7,28,0.92)_55%,rgba(6,1,10,0.98))] hover:border-[#C084FC]/45 hover:bg-[radial-gradient(ellipse_at_top_right,rgba(168,85,247,0.34),rgba(24,9,40,0.94)_55%,rgba(8,2,14,0.98))]'
                    }`}
                  >
                    {/* Background Top-Right SVG Icon */}
                    <img
                      src={`/${feature.title}.svg`}
                      alt=""
                      aria-hidden="true"
                      className="pointer-events-none absolute right-4 top-4 z-[1] h-24 w-24 opacity-15 object-contain"
                    />

                    <div className="relative z-10">
                      <h3 className="font-[family-name:var(--font-display)] text-xl sm:text-[22px] font-normal leading-snug text-white lg:max-w-[165px]">
                        {feature.title}
                      </h3>
                    </div>

                    <p className="relative z-10 mt-8 text-sm leading-relaxed text-[#D6CCE2]/85">
                      {feature.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
