import React from 'react';
import { resolvedContact } from '../data/portfolio';
import { Logo } from './Logo';
import { useReveal } from '../hooks/useReveal';

const { emailAddress, githubUrl, linkedinUrl } = resolvedContact;

export const Footer: React.FC = () => {
  const { ref, isVisible } = useReveal<HTMLElement>({ threshold: 0.05 });

  const scrollToTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <footer
      ref={ref}
      className="relative z-10 w-full bg-gradient-to-b from-[#FAF8FF] to-white border-t border-[#E9DFFF] overflow-x-clip"
    >
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 sm:py-4 flex flex-col lg:flex-row items-center justify-between gap-3 text-center lg:text-left reveal-up ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        
        {/* Left: Monogram & Copyright */}
        <div className="flex items-center gap-2.5">
          <Logo className="!w-[30px] !h-[19px]" />
          <p className="text-xs sm:text-[13px] text-[#77758F] font-normal">
            &copy; 2026 Sakthi Sundar V. All rights reserved.
          </p>
        </div>

        {/* Center: Tech Stack Credit */}
        <p className="text-xs sm:text-[13px] text-[#92909F] font-normal">
          Developed with{' '}
          <span className="text-[#111128] font-semibold">React</span>
          <span className="mx-1.5 text-[#D8C7FF]" aria-hidden="true">&middot;</span>
          <span className="text-[#111128] font-semibold">Tailwind CSS</span>
          <span className="mx-1.5 text-[#D8C7FF]" aria-hidden="true">&middot;</span>
          <span className="text-[#6425D5] font-semibold">TypeScript</span>
        </p>

        {/* Right: Links & Back to Top */}
        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center justify-center gap-3 sm:gap-5 text-xs sm:text-[13px] font-medium text-[#111128]"
        >
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center min-h-[40px] sm:min-h-0 px-2 sm:px-0 py-1 sm:py-0 text-[#5C5C72] hover:text-[#6425D5] hover:-translate-y-px transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6425D5] focus-visible:ring-offset-2 rounded whitespace-nowrap"
          >
            GitHub
          </a>

          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center min-h-[40px] sm:min-h-0 px-2 sm:px-0 py-1 sm:py-0 text-[#5C5C72] hover:text-[#6425D5] hover:-translate-y-px transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6425D5] focus-visible:ring-offset-2 rounded whitespace-nowrap"
          >
            LinkedIn
          </a>

          <a
            href={`mailto:${emailAddress}`}
            className="inline-flex items-center min-h-[40px] sm:min-h-0 px-2 sm:px-0 py-1 sm:py-0 text-[#5C5C72] hover:text-[#6425D5] hover:-translate-y-px transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6425D5] focus-visible:ring-offset-2 rounded whitespace-nowrap"
          >
            Email
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="min-h-[40px] sm:min-h-0 px-3.5 sm:px-3 py-1.5 sm:py-1 rounded-full bg-[#F3EDFF] border border-[#E9DFFF] text-[#6425D5] hover:bg-[#6425D5] hover:text-white hover:border-[#6425D5] hover:-translate-y-px hover:scale-[1.02] active:scale-[0.98] font-semibold shadow-xs transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6425D5] focus-visible:ring-offset-2 cursor-pointer whitespace-nowrap"
          >
            ↑ Top
          </button>
        </nav>

      </div>
    </footer>
  );
};
