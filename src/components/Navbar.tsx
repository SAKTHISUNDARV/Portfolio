import React, { useState, useEffect } from 'react';
import { Menu, X, Download } from 'lucide-react';
import { NavItem } from '../data/portfolio';
import { Logo } from './Logo';

interface NavbarProps {
  name: string;
  navItems: NavItem[];
  resumeUrl: string;
  monogram?: string;
}

/**
 * Premium Rounded Floating Capsule Navbar
 * - Fixed position with a rounded-full pill container
 * - Horizontal straight-line brand layout: Logo beside the Name with diagonal accent stripes & gradient underline below the name
 * - Horizontally centered navigation links with dynamic scroll-spy active state
 * - Translucent white/lavender background with backdrop blur, delicate border, and soft ambient shadow
 * - Gradient purple Resume button with Lucide Download icon
 * - Responsive mobile drawer with matching rounded geometry
 */
export const Navbar: React.FC<NavbarProps> = ({ name, navItems, resumeUrl }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState<string>(() => window.location.hash || '#home');

  // Close mobile drawer on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    if (mobileOpen) {
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [mobileOpen]);

  // Track active section as user scrolls through every section
  useEffect(() => {
    const sectionIds = navItems.map((item) => item.href.replace('#', ''));

    const handleScroll = () => {
      const navbarHeight = 84;
      const scrollPosition = window.scrollY + navbarHeight + 80;
      let currentSection = sectionIds[0] || 'home';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            currentSection = id;
            break;
          }
        }
      }

      const newHash = `#${currentSection}`;
      setActiveHash((prev) => (prev !== newHash ? newHash : prev));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    const onHashChange = () => setActiveHash(window.location.hash || '#home');
    window.addEventListener('hashchange', onHashChange);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('hashchange', onHashChange);
    };
  }, [navItems]);

  const scrollToSection = (hash: string) => {
    const id = hash.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      const navbarHeight = 84;
      const elementPosition = el.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = Math.max(0, elementPosition - navbarHeight);

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({
        top: offsetPosition,
        behavior: reduced ? 'auto' : 'smooth',
      });
    }
    setActiveHash(hash);
    if (window.history.pushState) {
      window.history.pushState(null, '', hash);
    }
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    scrollToSection(href);
  };

  return (
    <>
      {/* Fixed Header Wrapper */}
      <header className="fixed top-0 left-0 w-full z-50 px-2.5 min-[380px]:px-3 sm:px-6 lg:px-8 pt-2.5 sm:pt-4 transition-all duration-300 pointer-events-none anim-fade-down">
        {/* Floating Rounded Pill Navbar */}
        <nav
          aria-label="Main Navigation"
          className="max-w-7xl mx-auto bg-white/90 sm:bg-white/95 backdrop-blur-xl border border-[#E9DFFF] shadow-[0_4px_24px_rgba(100,37,213,0.06)] rounded-full px-3 min-[380px]:px-4 sm:px-6 py-2 sm:py-3 flex items-center justify-between gap-2 pointer-events-auto transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
        >
          {/* Brand Left: Logo and Name */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="flex items-center gap-2 min-[380px]:gap-3 sm:gap-3.5 min-w-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6425D5] rounded-full py-0.5 select-none"
            aria-label={`${name} - Home`}
          >
            {/* Custom SS Monogram Logo */}
            <div className="shrink-0 flex items-center transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]">
              <Logo />
            </div>

            {/* Brand Name */}
            <div className="flex items-center min-w-0">
              <span className="text-[0.95rem] min-[380px]:text-[1.05rem] sm:text-[1.125rem] font-bold tracking-tight text-[#111128] leading-none group-hover:text-[#6425D5] transition-colors duration-200 font-mono whitespace-nowrap">
                {name}
              </span>
            </div>
          </a>

          {/* Desktop Nav Items - Horizontally Centered */}
          <div className="hidden lg:flex items-center space-x-1 xl:space-x-1.5">
            {navItems.map((item) => {
              const isActive = activeHash === item.href;
              return (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`px-3 xl:px-4 py-1.5 text-[0.875rem] rounded-full transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] select-none active:scale-[0.98] ${
                    isActive
                      ? 'bg-[#F3EDFF] text-[#6425D5] font-semibold shadow-xs'
                      : 'text-[#77758F] hover:text-[#6425D5] hover:bg-[#F3EDFF]/50 hover:-translate-y-px font-medium'
                  }`}
                >
                  {item.name}
                </a>
              );
            })}
          </div>

          {/* Right CTA - Resume Download Button */}
          <div className="hidden lg:flex items-center">
            <a
              href={resumeUrl}
              download="Sakthi_Sundar_Resume.pdf"
              className="inline-flex items-center justify-center gap-2 px-5 py-2 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#6425D5] to-[#8252E8] shadow-[0_4px_14px_rgba(100,37,213,0.25)] hover:shadow-[0_6px_20px_rgba(100,37,213,0.38)] hover:-translate-y-px hover:scale-[1.02] active:translate-y-0 active:scale-[0.98] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6425D5] focus-visible:ring-offset-2"
            >
              <Download className="w-4 h-4 shrink-0 text-white" />
              <span>Resume</span>
            </a>
          </div>

          {/* Mobile Actions: Compact Resume & Hamburger Toggle */}
          <div className="flex items-center gap-1.5 min-[380px]:gap-2 shrink-0 lg:hidden">
            <a
              href={resumeUrl}
              download="Sakthi_Sundar_Resume.pdf"
              className="inline-flex items-center justify-center gap-1.5 min-h-[38px] px-3 min-[380px]:px-3.5 py-1.5 rounded-full text-[11px] min-[380px]:text-xs font-semibold text-white bg-gradient-to-r from-[#6425D5] to-[#8252E8] shadow-sm active:scale-[0.98] transition-transform"
            >
              <Download className="w-3.5 h-3.5 shrink-0" />
              <span>Resume</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="w-10 h-10 flex items-center justify-center text-[#77758F] hover:text-[#6425D5] rounded-full hover:bg-[#F3EDFF] active:bg-[#F3EDFF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6425D5]"
              aria-controls="mobile-menu"
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown Drawer */}
        {mobileOpen && (
          <div
            id="mobile-menu"
            className="lg:hidden max-w-7xl mx-auto mt-2 max-h-[calc(100dvh-88px)] overflow-y-auto bg-white/98 backdrop-blur-xl border border-[#E9DFFF] rounded-3xl p-3.5 sm:p-4 shadow-xl pointer-events-auto animate-fade-in-up"
          >
            <div className="flex flex-col space-y-1">
              {navItems.map((item) => {
                const isActive = activeHash === item.href;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`flex items-center justify-between min-h-[44px] px-4 py-2.5 rounded-2xl text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-[#F3EDFF] text-[#6425D5] font-semibold'
                        : 'text-[#77758F] hover:text-[#6425D5] hover:bg-[#F3EDFF]/40 active:bg-[#F3EDFF]/60'
                    }`}
                  >
                    <span>{item.name}</span>
                    {isActive && <span className="w-2 h-2 rounded-full bg-[#6425D5]" />}
                  </a>
                );
              })}
            </div>
          </div>
        )}
      </header>

      {/* Spacer to prevent page content / section headings from being hidden behind fixed navbar */}
      <div className="h-[76px] sm:h-[86px] w-full shrink-0" aria-hidden="true" />
    </>
  );
};
