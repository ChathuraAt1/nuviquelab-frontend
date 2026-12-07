import React from 'react';

interface BrandLogoProps {
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  size?: 'sm' | 'md';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ onClick, size = 'md' }) => {
  const heightClass = size === 'sm' ? 'h-12' : 'h-14';

  return (
    <a
      href="#home"
      onClick={onClick}
      className="group inline-flex items-center whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C084FC] rounded-full"
      aria-label="NuVique Labs Home"
    >
      <img
        src="/logo.svg"
        alt="NuVique Labs"
        className={`${heightClass} w-auto object-contain`}
      />
    </a>
  );
};
