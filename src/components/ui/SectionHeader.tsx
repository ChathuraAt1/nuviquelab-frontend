import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface SectionHeaderProps {
  kicker?: string;
  titlePrefix: string;
  titleHighlight: string;
  titleSuffix?: string;
  description?: string;
  align?: 'center' | 'left';
  maxWidthClass?: string;
  titleWeightClass?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  kicker,
  titlePrefix,
  titleHighlight,
  titleSuffix = '',
  description,
  align = 'center',
  maxWidthClass = 'max-w-3xl',
  titleWeightClass = 'font-normal',
}) => {
  const prefersReducedMotion = useReducedMotion();
  const isCentered = align === 'center';

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className={`${isCentered ? 'mx-auto text-center' : 'text-left'} ${maxWidthClass}`}
    >
      {kicker && (
        <p className="mb-3 text-xs sm:text-sm font-medium tracking-wide text-[#D8B4FE]">
          {kicker}
        </p>
      )}
      <h2
        className={`${titleWeightClass} tracking-tight text-white [text-wrap:balance]`}
        style={{
          fontSize: 'clamp(2.2rem, 4.2vw, 3.5rem)',
          lineHeight: 1.1,
        }}
      >
        {titlePrefix}{' '}
        <span className="text-gradient-violet">{titleHighlight}</span>
        {titleSuffix ? ` ${titleSuffix}` : ''}
      </h2>
      {description && (
        <p
          className={`mt-4 text-sm sm:text-base text-[#A69BB3] leading-relaxed ${
            isCentered ? 'mx-auto max-w-2xl' : 'max-w-xl'
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
};
