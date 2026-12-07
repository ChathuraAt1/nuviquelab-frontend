import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Plus } from 'lucide-react';
import { FAQ_LIST, FAQItem } from '../data/siteContent';
import { SectionHeader } from './ui/SectionHeader';

interface FAQProps {
  onContactClick?: () => void;
}

export const FAQ: React.FC<FAQProps> = ({ onContactClick }) => {
  const [openId, setOpenId] = useState<string | null>(FAQ_LIST[0].id);
  const prefersReducedMotion = useReducedMotion();

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const leftColumn = FAQ_LIST.slice(0, 5);
  const rightColumn = FAQ_LIST.slice(5, 10);

  const renderItem = (item: FAQItem, globalIdx: number) => {
    const isOpen = openId === item.id;
    const panelId = `${item.id}-panel`;
    const buttonId = `${item.id}-button`;

    return (
      <motion.div
        key={item.id}
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{
          duration: 0.4,
          delay: (globalIdx % 5) * 0.05,
          ease: [0.16, 1, 0.3, 1],
        }}
        className={`rounded-2xl border transition-all duration-200 ${
          isOpen
            ? 'border-[#C084FC]/50 bg-gradient-to-br from-[#1C0930] to-[#0D0417] shadow-lg shadow-[#7E22CE]/15'
            : 'border-[#C084FC]/18 bg-gradient-to-b from-[#130620]/90 to-[#090310]/95 hover:border-[#C084FC]/40'
        }`}
      >
        <h3>
          <button
            id={buttonId}
            type="button"
            aria-expanded={isOpen}
            aria-controls={panelId}
            onClick={() => toggleItem(item.id)}
            className="flex w-full min-h-[60px] items-center justify-between gap-4 px-6 py-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C084FC] rounded-2xl"
          >
            <span className="flex items-center gap-3.5 font-[family-name:var(--font-display)] text-sm sm:text-base font-normal text-white">
              <span className="text-xs font-mono tabular-nums text-[#C084FC]">
                {String(globalIdx + 1).padStart(2, '0')}
              </span>
              <span>{item.question}</span>
            </span>
            <span
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                isOpen
                  ? 'rotate-45 border-[#E9D5FF]/60 bg-[#A855F7]/30 text-white'
                  : 'border-white/15 bg-white/[0.04] text-[#D8B4FE]'
              }`}
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
            </span>
          </button>
        </h3>

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="border-t border-white/8 px-5 pb-4 pt-3 text-xs sm:text-sm text-[#A69BB3] leading-relaxed">
                {item.answer}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    );
  };

  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-cosmic-section py-14 sm:py-16"
    >
      <div className="relative z-10 mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
        <SectionHeader
          align="left"
          kicker="FAQ"
          titlePrefix="Frequently Asked"
          titleHighlight="Questions."
          description="Answers covering NuVique Labs capabilities, pipeline governance scope, plans, and ways to reach our offices."
        />

        {/* Full-Width Single-Column Stacked Accordion List */}
        <div className="mt-12 w-full space-y-3.5">
          {FAQ_LIST.map((item, i) => renderItem(item, i))}
        </div>
      </div>
    </section>
  );
};
