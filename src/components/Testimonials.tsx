import React from 'react';
import { TESTIMONIALS_LIST, TestimonialItem } from '../data/siteContent';
import { SectionHeader } from './ui/SectionHeader';

const getInitials = (name: string) =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

const TestimonialCard: React.FC<{ item: TestimonialItem }> = ({ item }) => (
  <div className="relative flex w-[320px] sm:w-[370px] shrink-0 flex-col justify-between overflow-hidden rounded-3xl bg-[radial-gradient(ellipse_at_top_left,rgba(168,85,247,0.28),rgba(21,7,36,0.95)_55%,rgba(11,3,20,0.98))]">
    {/* Card Quote Body */}
    <div className="p-6 pb-8">
      <svg
        viewBox="0 0 32 32"
        className="h-8 w-8 fill-[#C084FC]/40"
        aria-hidden="true"
      >
        <path d="M10 8c-3.3 0-6 2.7-6 6v10h10V14H8c0-1.1.9-2 2-2h2V8h-2zm14 0c-3.3 0-6 2.7-6 6v10h10V14h-6c0-1.1.9-2 2-2h2V8h-2z" />
      </svg>
      <p className="mt-4 text-sm leading-relaxed text-[#D6CCE2]">
        {item.quote}
      </p>
    </div>

    {/* Bottom-Left Cutout Notch for Author */}
    <div className="flex items-end">
      <div className="relative z-10 flex items-center gap-3 rounded-tr-3xl bg-[#06010A] pt-3 pr-5 pb-1 pl-1">
        <img
          src={`/${item.name}.png`}
          alt={item.name}
          className="h-10 w-10 shrink-0 rounded-full border border-[#D8B4FE]/35 object-cover"
        />
        <div className="min-w-0">
          <p className="truncate font-[family-name:var(--font-display)] text-sm font-medium text-white">
            {item.name}
          </p>
          <p className="truncate text-xs text-[#A69BB3]">
            {item.role}
          </p>
        </div>
      </div>
    </div>
  </div>
);

export const Testimonials: React.FC = () => {
  const firstHalf = TESTIMONIALS_LIST.slice(0, 3);
  const secondHalf = TESTIMONIALS_LIST.slice(3, 6);
  const rowOne = [...firstHalf, ...firstHalf, ...firstHalf, ...firstHalf];
  const rowTwo = [...secondHalf, ...secondHalf, ...secondHalf, ...secondHalf];

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-[#06010A] py-14 sm:py-16"
    >
      <div className="relative z-10 mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
        <SectionHeader
          kicker="Testimonials"
          titlePrefix="Trusted by"
          titleHighlight="Data Engineering Teams."
          description="See how teams organize data sources, pipeline configurations, and quality reviews in one workspace."
        />
      </div>

      {/* Two-Row Infinite Marquee with Smooth Edge Mask */}
      <div
        className="relative mt-12 space-y-5"
        style={{
          maskImage:
            'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
        }}
      >

        {/* Row 1: Scrolls Left */}
        <div className="flex overflow-hidden">
          <div className="flex w-max gap-5 animate-marquee-left">
            {rowOne.map((item, idx) => (
              <TestimonialCard key={`row1-${item.id}-${idx}`} item={item} />
            ))}
          </div>
        </div>

        {/* Row 2: Scrolls Right */}
        <div className="flex overflow-hidden">
          <div className="flex w-max gap-5 animate-marquee-right">
            {rowTwo.map((item, idx) => (
              <TestimonialCard key={`row2-${item.id}-${idx}`} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
