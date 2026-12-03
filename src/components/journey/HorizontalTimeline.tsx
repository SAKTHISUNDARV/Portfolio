import React, { useState, useEffect, useRef } from 'react';
import { LearningMilestone, TimelineMilestoneCard } from './TimelineMilestoneCard';

interface HorizontalTimelineProps {
  milestones: LearningMilestone[];
}

export const HorizontalTimeline: React.FC<HorizontalTimelineProps> = ({ milestones }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const desktopRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hasFinishedReveal, setHasFinishedReveal] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    if (mq.matches) {
      setIsVisible(true);
      setHasFinishedReveal(true);
    }
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || isVisible) return;

    const checkVisible = () => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        setIsVisible(true);
        return true;
      }
      return false;
    };

    if (checkVisible()) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [isVisible]);

  // Clear stagger delay once initial reveal completes so hover elevation responds immediately
  useEffect(() => {
    if (!isVisible || hasFinishedReveal) return;
    const timeout = window.setTimeout(() => {
      setHasFinishedReveal(true);
    }, milestones.length * 85 + 520);
    return () => window.clearTimeout(timeout);
  }, [isVisible, hasFinishedReveal, milestones.length]);

  const handleKeyNavigate = (e: React.KeyboardEvent<HTMLElement>, index: number) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      const next = (index + 1) % milestones.length;
      const target = desktopRefs.current[next]?.querySelector('article');
      if (target instanceof HTMLElement) target.focus();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = (index - 1 + milestones.length) % milestones.length;
      const target = desktopRefs.current[prev]?.querySelector('article');
      if (target instanceof HTMLElement) target.focus();
    }
  };

  const getRevealDelay = (index: number) => {
    if (prefersReducedMotion || !isVisible || hasFinishedReveal) return 0;
    return index * 85;
  };

  const topPlacements = [
    { milestoneIndex: 0, colClass: 'col-start-1 col-span-3' },
    { milestoneIndex: 2, colClass: 'col-start-5 col-span-3' },
    { milestoneIndex: 4, colClass: 'col-start-9 col-span-3' },
  ];

  const bottomPlacements = [
    { milestoneIndex: 1, colClass: 'col-start-2 col-span-3' },
    { milestoneIndex: 3, colClass: 'col-start-6 col-span-3' },
    { milestoneIndex: 5, colClass: 'col-start-10 col-span-3' },
  ];

  return (
    <div ref={containerRef} className="w-full">
      {/* ══════════════════════════════════════════════════════════
          DESKTOP: HORIZONTAL CONNECTED ALTERNATING TIMELINE
      ══════════════════════════════════════════════════════════ */}
      <div className="hidden lg:block">
        {/* Top Row (2021, 2023, 2025) */}
        <div className="grid grid-cols-12 items-end">
          {topPlacements.map(({ milestoneIndex, colClass }) => {
            const milestone = milestones[milestoneIndex];
            const isActive = activeIndex === milestoneIndex;

            return (
              <div
                key={milestone.year}
                ref={(el) => {
                  desktopRefs.current[milestoneIndex] = el;
                }}
                className={`${colClass} flex flex-col`}
              >
                <TimelineMilestoneCard
                  milestone={milestone}
                  index={milestoneIndex}
                  isActive={isActive}
                  isVisible={isVisible}
                  hasFinishedReveal={hasFinishedReveal}
                  revealDelayMs={getRevealDelay(milestoneIndex)}
                  onActivate={setActiveIndex}
                  onDeactivate={() => setActiveIndex(null)}
                  onKeyNavigate={handleKeyNavigate}
                />
                {/* Vertical Connector Stem aligned to marker at 1/3 card width */}
                <div
                  style={{ '--reveal-delay': `${milestoneIndex * 85 + 120}ms` } as React.CSSProperties}
                  className={`relative h-5 reveal-fade ${isVisible ? 'is-visible' : ''}`}
                  aria-hidden="true"
                >
                  <span
                    className={`absolute top-0 bottom-0 left-1/3 -translate-x-1/2 w-[1.5px] transition-colors duration-200 ${
                      isActive ? 'bg-[#7C3AED]' : 'bg-[#D8C7FF]'
                    }`}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Central Horizontal Purple Line & Circular Markers */}
        <div className="relative grid grid-cols-6 items-center h-6" aria-hidden="true">
          <div
            className={`absolute left-[8.333%] right-[8.333%] top-1/2 -translate-y-1/2 h-[2px] bg-gradient-to-r from-[#E9DFFF] via-[#C4B5FD] to-[#7C3AED]/80 rounded-full reveal-line-x ${
              isVisible ? 'is-visible' : ''
            }`}
          />

          {milestones.map((milestone, idx) => {
            const isActive = activeIndex === idx;
            const isLatest = Boolean(milestone.isLatest);

            return (
              <div
                key={milestone.year}
                style={{ '--reveal-delay': `${idx * 85 + 80}ms` } as React.CSSProperties}
                className={`relative z-10 flex justify-center items-center reveal-scale ${
                  isVisible ? 'is-visible' : ''
                }`}
              >
                <span
                  onMouseEnter={() => setActiveIndex(idx)}
                  onMouseLeave={() => setActiveIndex(null)}
                  className={[
                    'rounded-full transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer',
                    isActive
                      ? 'w-4 h-4 bg-[#7C3AED] border-2 border-white ring-4 ring-[#7C3AED]/20 shadow-sm'
                      : isLatest
                      ? 'w-3.5 h-3.5 bg-[#7C3AED] border-2 border-white ring-4 ring-[#7C3AED]/15'
                      : 'w-3 h-3 bg-white border-2 border-[#8B5CF6] hover:scale-110',
                  ].join(' ')}
                />
              </div>
            );
          })}
        </div>

        {/* Bottom Row (2022, 2024, 2026) */}
        <div className="grid grid-cols-12 items-start">
          {bottomPlacements.map(({ milestoneIndex, colClass }) => {
            const milestone = milestones[milestoneIndex];
            const isActive = activeIndex === milestoneIndex;

            return (
              <div
                key={milestone.year}
                ref={(el) => {
                  desktopRefs.current[milestoneIndex] = el;
                }}
                className={`${colClass} flex flex-col`}
              >
                {/* Vertical Connector Stem aligned to marker at 2/3 card width */}
                <div
                  style={{ '--reveal-delay': `${milestoneIndex * 85 + 120}ms` } as React.CSSProperties}
                  className={`relative h-5 reveal-fade ${isVisible ? 'is-visible' : ''}`}
                  aria-hidden="true"
                >
                  <span
                    className={`absolute top-0 bottom-0 left-2/3 -translate-x-1/2 w-[1.5px] transition-colors duration-200 ${
                      isActive || milestone.isLatest ? 'bg-[#7C3AED]' : 'bg-[#D8C7FF]'
                    }`}
                  />
                </div>
                <TimelineMilestoneCard
                  milestone={milestone}
                  index={milestoneIndex}
                  isActive={isActive}
                  isVisible={isVisible}
                  hasFinishedReveal={hasFinishedReveal}
                  revealDelayMs={getRevealDelay(milestoneIndex)}
                  onActivate={setActiveIndex}
                  onDeactivate={() => setActiveIndex(null)}
                  onKeyNavigate={handleKeyNavigate}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════
          TABLET: 2-COLUMN CONNECTED PROGRESSION GRID
      ══════════════════════════════════════════════════════════ */}
      <div className="hidden sm:grid lg:hidden grid-cols-2 gap-4 items-stretch">
        {milestones.map((milestone, idx) => (
          <TimelineMilestoneCard
            key={milestone.year}
            milestone={milestone}
            index={idx}
            isActive={activeIndex === idx}
            isVisible={isVisible}
            hasFinishedReveal={hasFinishedReveal}
            revealDelayMs={getRevealDelay(idx)}
            onActivate={setActiveIndex}
            onDeactivate={() => setActiveIndex(null)}
            className="h-full"
          />
        ))}
      </div>

      {/* ══════════════════════════════════════════════════════════
          MOBILE: CLEAN VERTICAL TIMELINE
      ══════════════════════════════════════════════════════════ */}
      <div className="sm:hidden relative space-y-4">
        <div
          className={`absolute left-3 top-4 bottom-4 w-[2px] bg-gradient-to-b from-[#E9DFFF] via-[#C4B5FD] to-[#7C3AED] reveal-line-y ${
            isVisible ? 'is-visible' : ''
          }`}
          aria-hidden="true"
        />

        {milestones.map((milestone, idx) => {
          const isActive = activeIndex === idx;
          const isLatest = Boolean(milestone.isLatest);

          return (
            <div key={milestone.year} className="relative pl-8 min-[375px]:pl-9">
              <span
                aria-hidden="true"
                className={[
                  'absolute left-3 top-5 -translate-x-1/2 rounded-full transition-all duration-200',
                  isActive || isLatest
                    ? 'w-3.5 h-3.5 bg-[#7C3AED] border-2 border-white ring-4 ring-[#7C3AED]/15'
                    : 'w-3 h-3 bg-white border-2 border-[#8B5CF6]',
                ].join(' ')}
              />

              <TimelineMilestoneCard
                milestone={milestone}
                index={idx}
                isActive={isActive}
                isVisible={isVisible}
                hasFinishedReveal={hasFinishedReveal}
                revealDelayMs={getRevealDelay(idx)}
                onActivate={setActiveIndex}
                onDeactivate={() => setActiveIndex(null)}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};
