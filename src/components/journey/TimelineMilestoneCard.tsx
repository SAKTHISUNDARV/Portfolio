import React from 'react';

export interface LearningMilestone {
  year: string;
  domain: string;
  title: string;
  description: string;
  isLatest?: boolean;
}

interface TimelineMilestoneCardProps {
  milestone: LearningMilestone;
  index: number;
  isActive: boolean;
  isVisible: boolean;
  hasFinishedReveal?: boolean;
  revealDelayMs: number;
  onActivate: (index: number) => void;
  onDeactivate: () => void;
  onKeyNavigate?: (e: React.KeyboardEvent<HTMLElement>, index: number) => void;
  className?: string;
}

export const TimelineMilestoneCard: React.FC<TimelineMilestoneCardProps> = ({
  milestone,
  index,
  isActive,
  isVisible,
  hasFinishedReveal = false,
  revealDelayMs,
  onActivate,
  onDeactivate,
  onKeyNavigate,
  className = '',
}) => {
  const isLatest = Boolean(milestone.isLatest);

  return (
    <article
      tabIndex={0}
      aria-label={`${milestone.year} ${milestone.domain}: ${milestone.title}`}
      onClick={() => (isActive ? onDeactivate() : onActivate(index))}
      onMouseEnter={() => onActivate(index)}
      onMouseLeave={onDeactivate}
      onFocus={() => onActivate(index)}
      onBlur={onDeactivate}
      onKeyDown={(e) => onKeyNavigate?.(e, index)}
      style={{
        transitionDelay: `${revealDelayMs}ms`,
      }}
      className={[
        'group rounded-2xl border p-3.5 sm:p-4 transition-all ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] focus-visible:ring-offset-2 select-none',
        hasFinishedReveal ? 'duration-[250ms]' : 'duration-500',
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4',
        isLatest
          ? 'bg-gradient-to-br from-[#F4EEFF] to-[#FAF8FF] border-[#D8C7FF]'
          : 'bg-white border-[#E9DFFF]',
        isActive
          ? '-translate-y-1 scale-[1.015] border-[#7C3AED]/50 shadow-[0_12px_28px_rgba(124,58,237,0.1)]'
          : 'shadow-[0_3px_14px_rgba(124,58,237,0.035)] hover:-translate-y-1 hover:scale-[1.015] active:scale-[0.99] hover:border-[#7C3AED]/50 hover:shadow-[0_12px_28px_rgba(124,58,237,0.1)]',
        'motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100',
        className,
      ].join(' ')}
    >
      {/* Year Badge & Domain */}
      <div className="flex flex-wrap items-center gap-2 mb-2">
        <span
          className={[
            'font-mono text-xs font-bold px-2.5 py-0.5 rounded-full border transition-colors duration-200',
            isLatest || isActive
              ? 'bg-[#7C3AED] text-white border-[#7C3AED]'
              : 'bg-[#F5F2FF] text-[#7C3AED] border-[#E9DFFF]',
          ].join(' ')}
        >
          {milestone.year}
        </span>
        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#77758F]">
          {milestone.domain}
        </span>
      </div>

      {/* Milestone Title */}
      <h3
        className={[
          'text-[15px] sm:text-base font-bold tracking-tight leading-snug transition-colors duration-200',
          isActive ? 'text-[#7C3AED]' : 'text-[#111128] group-hover:text-[#7C3AED]',
        ].join(' ')}
      >
        {milestone.title}
      </h3>

      {/* Short Description */}
      <p className="mt-1.5 text-[13px] text-[#5C5C72] leading-[1.5] font-normal">
        {milestone.description}
      </p>
    </article>
  );
};
