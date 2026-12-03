import React from 'react';
import { Mail } from 'lucide-react';
import { SocialLink } from '../data/portfolio';

interface SocialLinksProps {
  links: SocialLink[];
  className?: string;
  size?: 'sm' | 'md';
}

export const GithubIcon: React.FC<{ className?: string }> = ({ className = 'w-[18px] h-[18px]' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/>
    <path d="M9 18c-4.51 2-5-2-7-2"/>
  </svg>
);

export const LinkedinIcon: React.FC<{ className?: string }> = ({ className = 'w-[18px] h-[18px]' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect width="4" height="12" x="2" y="9"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

export const SocialLinks: React.FC<SocialLinksProps> = ({ links, className = '', size = 'md' }) => {
  const dim = size === 'sm' ? 'w-9 h-9' : 'w-10 h-10';
  const iconSize = size === 'sm' ? 'w-4 h-4' : 'w-[18px] h-[18px]';

  const getIcon = (type: SocialLink['icon']) => {
    switch (type) {
      case 'github':   return <GithubIcon   className={iconSize} />;
      case 'linkedin': return <LinkedinIcon className={iconSize} />;
      case 'email':    return <Mail         className={iconSize} aria-hidden="true" />;
      default:         return null;
    }
  };

  const configuredLinks = links.filter((link) => link.url.trim());

  return (
    <div className={`flex items-center gap-2.5 ${className}`} role="list" aria-label="Social profiles">
      {configuredLinks.map((link) => (
        <a
          key={link.name}
          href={link.url}
          target={link.icon === 'email' ? '_self' : '_blank'}
          rel={link.icon === 'email' ? undefined : 'noopener noreferrer'}
          aria-label={link.ariaLabel}
          role="listitem"
          className={`${dim} flex items-center justify-center rounded-xl bg-white border border-[#E9DFFF] text-[#111128] shadow-xs transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#6425D5] hover:text-[#6425D5] hover:bg-[#F3EDFF] hover:-translate-y-[2px] hover:scale-[1.02] active:translate-y-0 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6425D5] focus-visible:ring-offset-2`}
        >
          {getIcon(link.icon)}
          <span className="sr-only">{link.name}</span>
        </a>
      ))}
    </div>
  );
};
