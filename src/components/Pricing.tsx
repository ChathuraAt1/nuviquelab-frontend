import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Check, Info, Minus } from 'lucide-react';
import { PRICING_PLANS } from '../data/siteContent';
import { GradientButton } from './ui/GradientButton';
import { SectionHeader } from './ui/SectionHeader';

interface PricingProps {
  onSelectPlan: (planName: string, billingCycle: 'monthly' | 'yearly') => void;
}

const COMPARISON_ROWS = [
  {
    capability: 'Data Source Organization',
    starter: 'Basic',
    professional: 'Expanded',
    enterprise: 'Multi-Workspace',
  },
  {
    capability: 'Pipeline Configuration & Stages',
    starter: 'Documentation',
    professional: 'Advanced Records',
    enterprise: 'Expanded Management',
  },
  {
    capability: 'Pipeline Version History',
    starter: false,
    professional: true,
    enterprise: true,
  },
  {
    capability: 'Data Quality Monitoring',
    starter: false,
    professional: true,
    enterprise: true,
  },
  {
    capability: 'Team Access & Permissions',
    starter: false,
    professional: false,
    enterprise: true,
  },
  {
    capability: 'Operational & Governance Reporting',
    starter: 'Standard',
    professional: 'Operational',
    enterprise: 'Advanced & Audit',
  },
];

export const Pricing: React.FC<PricingProps> = ({ onSelectPlan }) => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>(
    'monthly'
  );
  const prefersReducedMotion = useReducedMotion();

  const renderCell = (val: string | boolean) => {
    if (typeof val === 'string') {
      return <span className="text-xs font-medium text-[#E9D5FF]">{val}</span>;
    }
    return val ? (
      <Check className="mx-auto h-4 w-4 text-[#C084FC]" aria-label="Included" />
    ) : (
      <Minus className="mx-auto h-4 w-4 text-white/25" aria-label="Not included" />
    );
  };

  return (
    <section
      id="pricing"
      className="relative overflow-hidden bg-cosmic-section py-14 sm:py-16"
    >
      <div className="relative z-10 mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
        {/* Split Header Row: Left Title + Right Billing Toggle */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <SectionHeader
            align="left"
            kicker="Pricing"
            titlePrefix="Flexible Plans for"
            titleHighlight="Growing Data Teams."
            description="Structured tiers built to support individual data engineering teams through multi-workspace enterprise governance."
          />

          <div className="flex flex-col items-start lg:items-end gap-2.5 shrink-0">
            <div
              role="group"
              aria-label="Billing cycle toggle"
              className="inline-flex items-center rounded-full border border-white/12 bg-[#06010A] p-1.5"
            >
              {(['monthly', 'yearly'] as const).map((cycle) => {
                const isActive = billingCycle === cycle;
                return (
                  <button
                    key={cycle}
                    type="button"
                    onClick={() => setBillingCycle(cycle)}
                    aria-pressed={isActive}
                    className={`relative rounded-full px-5 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C084FC] ${
                      isActive ? 'text-white' : 'text-[#A69BB3] hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="billingTogglePill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-gradient-to-b from-[#A855F7] to-[#7E22CE]"
                      />
                    )}
                    <span className="relative z-10 capitalize">
                      {cycle}
                      {cycle === 'yearly' ? ' (Annual Proposal)' : ''}
                    </span>
                  </button>
                );
              })}
            </div>

          </div>
        </div>

        {/* Unified 3-Column Architectural Ledger */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-white/10 rounded-3xl border border-white/12 bg-[#090310] overflow-hidden"
        >
          {PRICING_PLANS.map((plan) => {
            const displayedPrice =
              billingCycle === 'monthly'
                ? plan.monthlyPlaceholder
                : plan.yearlyPlaceholder;
            const isRecommended = Boolean(plan.recommended);

            return (
              <div
                key={plan.id}
                className={`relative overflow-hidden flex flex-col justify-between p-6 sm:p-8 ${
                  isRecommended ? 'bg-[#140721]' : 'bg-[#090310]'
                }`}
              >
                {isRecommended && (
                  <>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-[#C084FC]"
                    />
                    <span className="pointer-events-none absolute -right-9 top-6 z-10 w-36 rotate-45 bg-gradient-to-r from-[#8B2CF5] via-[#A855F7] to-[#7E22CE] py-1 text-center text-[11px] font-medium font-[family-name:var(--font-display)] tracking-wide text-white border-y border-[#E9D5FF]/35 shadow-md shadow-[#7E22CE]/40">
                      Recommended
                    </span>
                  </>
                )}

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                  </div>

                  <p className="mt-2 text-sm text-[#A69BB3] leading-relaxed min-h-[44px]">
                    {plan.subtitle}
                  </p>

                  <div className="mt-6 py-4">
                    <div className="flex items-baseline gap-2">
                      <AnimatePresence mode="wait">
                        <motion.span
                          key={`${plan.id}-${billingCycle}`}
                          initial={
                            prefersReducedMotion
                              ? false
                              : { opacity: 0, y: 6 }
                          }
                          animate={{ opacity: 1, y: 0 }}
                          exit={
                            prefersReducedMotion
                              ? undefined
                              : { opacity: 0, y: -6 }
                          }
                          transition={{ duration: 0.2 }}
                          className="font-[family-name:var(--font-display)] text-5xl sm:text-6xl font-normal tracking-tight text-white tabular-nums"
                        >
                          {displayedPrice}
                        </motion.span>
                      </AnimatePresence>
                      {displayedPrice !== 'Custom' && (
                        <span className="text-xs text-[#A69BB3]">
                          / month
                        </span>
                      )}
                    </div>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm text-[#F5E9FF]/90"
                      >
                        <Check
                          className="mt-1 h-4 w-4 shrink-0 text-[#C084FC]"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-4">
                  <GradientButton
                    onClick={() => onSelectPlan(plan.name, billingCycle)}
                    variant={isRecommended ? 'primary' : 'secondary'}
                    size="md"
                    className="w-full"
                  >
                    {plan.ctaLabel}
                  </GradientButton>
                </div>
              </div>
            );
          })}
        </motion.div>

        {/* Inline Feature Comparison Matrix */}
        <div className="mt-10 overflow-x-auto rounded-3xl border border-[#C084FC]/20 bg-gradient-to-b from-[#130620]/90 to-[#090310] shadow-xl shadow-[#06010A]/60">
          <table className="w-full min-w-[540px] text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 font-[family-name:var(--font-display)] text-xs sm:text-sm font-medium text-white">
                <th className="py-4 pl-6 pr-4 text-[#A69BB3]">
                  Capability Overview
                </th>
                <th className="py-4 px-4 text-center">Starter</th>
                <th className="py-4 px-4 text-center bg-[#A855F7]/[0.08] text-[#E9D5FF]">
                  <span className="inline-flex items-center gap-2">
                    Professional
                    <span className="rounded-full bg-[#A855F7]/25 border border-[#D8B4FE]/35 px-2 py-0.5 text-[10px] font-medium text-[#E9D5FF]">
                      Popular
                    </span>
                  </span>
                </th>
                <th className="py-4 pl-4 pr-6 text-center">Enterprise</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06] text-sm">
              {COMPARISON_ROWS.map((row) => (
                <tr
                  key={row.capability}
                  className="transition-colors duration-150 hover:bg-white/[0.025]"
                >
                  <td className="py-4 pl-6 pr-4 text-xs sm:text-sm font-medium text-[#D6CCE2]">
                    {row.capability}
                  </td>
                  <td className="py-4 px-4 text-center">
                    {renderCell(row.starter)}
                  </td>
                  <td className="py-4 px-4 text-center bg-[#A855F7]/[0.06]">
                    {renderCell(row.professional)}
                  </td>
                  <td className="py-4 pl-4 pr-6 text-center">
                    {renderCell(row.enterprise)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
