import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Building2, Calendar, Layers3, UserCheck } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteContent';

const VALUE_PILLARS = [
  {
    index: '01',
    title: 'Replace Scattered Documentation',
    body: 'Consolidate fragmented spreadsheets, ad-hoc notes, and disconnected source inventories into one structured data engineering workspace.',
  },
  {
    index: '02',
    title: 'Transparent Pipeline Definitions',
    body: 'Organize datasets, processing stages, transformation descriptions, and dependencies with full revision traceability.',
  },
  {
    index: '03',
    title: 'Governance & Operational Clarity',
    body: 'Maintain execution records, review data quality outcomes, and generate operational summaries for engineering and leadership teams.',
  },
];

const WORKSPACE_DOMAINS = [
  {
    label: 'Data Sources',
    detail: 'Structured catalog for databases, files & datasets',
  },
  {
    label: 'Pipeline Records',
    detail: 'Stage definitions, dependencies & version history',
  },
  {
    label: 'Quality & Audits',
    detail: 'Validation logs, duplicate checks & reporting',
  },
];

export const About: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#06010A] py-14 sm:py-16"
    >
      <div className="relative z-10 mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
        {/* Top Asymmetric Split: Artwork Left (5 cols) + Narrative & Domain Rows Right (7 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Clean Framed Visual + Founding Strip */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="order-2 lg:order-1 lg:col-span-5 flex flex-col justify-between rounded-tl-2xl rounded-br-2xl bg-[#C084FC]/35 p-[1px]"
            style={{
              clipPath:
                'polygon(0 0, calc(100% - 48px) 0, 100% 48px, 100% 100%, 48px 100%, 0 calc(100% - 48px))',
            }}
          >
            <div
              className="relative flex-1 min-h-[260px] sm:min-h-[320px] overflow-hidden rounded-tl-2xl rounded-br-2xl bg-[#06010A]"
              style={{
                clipPath:
                  'polygon(0 0, calc(100% - 47px) 0, 100% 47px, 100% 100%, 47px 100%, 0 calc(100% - 47px))',
              }}
            >
              {!imageError ? (
                <img
                  src="/about.png"
                  alt="Isometric 3D dark obsidian glass architecture showing NuVique Labs centralized data source and pipeline governance"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full min-h-[280px] flex-col items-center justify-center bg-radial-plum p-8 text-center">
                  <Layers3 className="h-12 w-12 text-[#D8B4FE] mb-3" />
                  <p className="text-base font-semibold text-white">
                    Centralized Data Architecture
                  </p>
                </div>
              )}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0514] via-transparent to-transparent" />
            </div>
          </motion.div>

          {/* Right Column: Editorial Narrative + Horizontal Domain Strip */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="order-1 lg:order-2 lg:col-span-7 flex flex-col justify-between"
          >
            <div>
              <p className="mb-3 text-xs sm:text-sm font-medium tracking-wide text-[#D8B4FE]">
                About NuVique Labs
              </p>
              <h2
                className="font-normal tracking-tight text-white [text-wrap:balance]"
                style={{
                  fontSize: 'clamp(2.2rem, 4.2vw, 3.5rem)',
                  lineHeight: 1.1,
                }}
              >
                Bringing Clarity to{' '}
                <span className="text-gradient-violet">Complex Data Operations.</span>
              </h2>

              <p className="mt-5 text-base text-[#A69BB3] leading-relaxed">
                Founded on{' '}
                <strong className="text-white font-medium">
                  {COMPANY_INFO.foundedDate}
                </strong>{' '}
                by{' '}
                <strong className="text-white font-medium">
                  {COMPANY_INFO.founder}
                </strong>
                , {COMPANY_INFO.brandName} ({COMPANY_INFO.companyName}) provides a
                centralized data engineering and pipeline management workspace
                built for operational visibility.
              </p>

              <p className="mt-4 text-sm sm:text-base text-[#A69BB3] leading-relaxed">
                Data organizations routinely contend with fragmented source
                inventories, undocumented transformations, and scattered run
                records. NuVique Labs brings source cataloging, pipeline
                definitions, execution history, and data quality oversight into
                one cohesive structure.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {WORKSPACE_DOMAINS.map((domain) => (
                <div
                  key={domain.label}
                  className="rounded-2xl border border-[#C084FC]/20 bg-[#11071C] p-5 transition-colors hover:border-[#C084FC]/45"
                >
                  <p className="font-[family-name:var(--font-display)] text-sm font-medium text-[#E9D5FF]">
                    {domain.label}
                  </p>
                  <p className="mt-2 text-xs text-[#A69BB3] leading-relaxed">
                    {domain.detail}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
