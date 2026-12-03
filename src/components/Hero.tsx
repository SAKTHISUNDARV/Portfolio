import React from 'react';
import { Button }      from './Button';
import { SocialLinks } from './SocialLinks';
import { PortfolioData } from '../data/portfolio';
import { DeveloperWorkspace } from './DeveloperWorkspace';

interface HeroProps {
  personal:        PortfolioData['personal'];
  socialLinks:     PortfolioData['socialLinks'];
  onViewProjects?: () => void;
  onViewAbout?:    () => void;
}

/* ─── Code-tag glyph </> ─────────────────────────── */
const CodeTag = ({ size = 'sm' }: { size?: 'sm' | 'md' }) => (
  <span
    className={`font-mono font-bold leading-none select-none ${
      size === 'md' ? 'text-[0.9rem]' : 'text-[0.75rem]'
    }`}
    aria-hidden="true"
  >
    &lt;/&gt;
  </span>
);

export const Hero: React.FC<HeroProps> = ({ personal, socialLinks, onViewProjects, onViewAbout }) => {
  return (
    <div
      className={[
        'relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8',
        /* Vertical breathing room */
        'pt-[clamp(1rem,2.5vh,2.5rem)]',
        'pb-[clamp(0.75rem,1.8vh,2rem)]',
      ].join(' ')}
    >
      <div className="grid grid-cols-1 lg:grid-cols-[54fr_46fr] xl:grid-cols-[55fr_45fr] lg:gap-x-12 xl:gap-x-16 gap-y-8 sm:gap-y-10 items-center">

        {/* ═══ LEFT — Text content ═══════════════════════════════════ */}
        <div className="flex flex-col items-start min-w-0">

          {/* Hello, I'm badge */}
          <div className="anim-fade-up inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#E9DFFF] bg-[#F3EDFF] text-[#6425D5] text-[0.75rem] font-semibold tracking-wide mb-3 sm:mb-4 shadow-xs select-none">
            <CodeTag size="sm" />
            <span>{personal.badge}</span>
          </div>

          {/* Name heading */}
          <h1 className="text-[clamp(2rem,8.5vw,2.75rem)] sm:text-[clamp(2.55rem,4.4vw,4.25rem)] font-extrabold tracking-tight text-[#111128] leading-[1.08]">
            <span className="inline-block anim-fade-up-d1">{personal.firstName}</span>&nbsp;
            <span className="inline-block text-[#6425D5] anim-fade-up-d2">{personal.lastName}</span>
          </h1>

          {/* Professional title */}
          <p className="anim-fade-up-d3 mt-2.5 sm:mt-3 text-[clamp(0.9375rem,1.1vw,1.0625rem)] font-medium text-[#111128] flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="font-semibold text-[#111128]">{personal.title.primary}</span>
            <span className="hidden sm:inline text-[#8252E8]/40 font-light" aria-hidden="true">|</span>
            <span className="font-semibold text-[#6425D5]">{personal.title.secondary}</span>
          </p>

          {/* Bio paragraph */}
          <p className="anim-fade-up-d4 mt-3.5 sm:mt-4 text-[clamp(0.875rem,0.95vw,0.95rem)] text-[#77758F] leading-[1.75] max-w-[510px]">
            {personal.bio}
          </p>

          {/* CTA buttons: View Projects & About Me */}
          <div className="anim-fade-up-d4 mt-6 sm:mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
            <Button
              variant="primary"
              size="hero"
              icon={<CodeTag size="md" />}
              iconPosition="left"
              href="#projects"
              onClick={onViewProjects}
              className="shadow-button hover:shadow-button-hover"
            >
              View Projects
            </Button>

            <Button
              variant="secondary"
              size="hero"
              icon={<UserIcon />}
              iconPosition="left"
              href="#about"
              onClick={onViewAbout}
            >
              About Me
            </Button>
          </div>

          {/* Social links */}
          <div className="anim-fade-up-d5 mt-5 sm:mt-6">
            <SocialLinks links={socialLinks} />
          </div>
        </div>

        {/* ═══ RIGHT — 3D Developer Workspace Visual ══════════════════ */}
        <div className="flex justify-center lg:justify-end items-center relative select-none">
          <DeveloperWorkspace />
        </div>

      </div>
    </div>
  );
};

/* Subtle inline User icon for the About Me button */
const UserIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#6425D5" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);
