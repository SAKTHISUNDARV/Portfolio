import React from 'react';
import { Layers, GraduationCap, Calendar } from 'lucide-react';
import { StatItem } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

interface StatsProps {
  stats: StatItem[];
  className?: string;
}

const CodeTag = () => (
  <span className="font-mono font-bold text-[0.8125rem] text-[#6425D5] select-none" aria-hidden="true">
    &lt;/&gt;
  </span>
);

export const Stats: React.FC<StatsProps> = ({ stats, className = '' }) => {
  const { ref, isVisible } = useReveal<HTMLElement>({ threshold: 0.05 });

  const renderIcon = (icon: StatItem['icon']) => {
    const iconClass = "w-[18px] h-[18px] text-[#6425D5]";
    switch (icon) {
      case 'code':       return <CodeTag />;
      case 'layers':     return <Layers       className={iconClass} strokeWidth={2} aria-hidden="true" />;
      case 'graduation': return <GraduationCap className={iconClass} strokeWidth={2} aria-hidden="true" />;
      case 'calendar':   return <Calendar      className={iconClass} strokeWidth={2} aria-hidden="true" />;
      default: return null;
    }
  };

  return (
    <section
      ref={ref}
      aria-label="Profile statistics"
      className={`w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-[clamp(1rem,1.8vh,2rem)] ${className}`}
    >
      <div
        className={`bg-[#F3EDFF]/70 backdrop-blur-sm border border-[#E9DFFF] rounded-2xl px-4 py-3.5 min-[375px]:px-5 sm:px-8 sm:py-4 shadow-xs reveal-up ${
          isVisible ? 'is-visible' : ''
        }`}
        style={{ '--reveal-delay': '180ms' } as React.CSSProperties}
      >
        <div className="grid grid-cols-1 min-[360px]:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6 lg:gap-0 lg:divide-x lg:divide-[#E9DFFF]">
          {stats.map((stat, i) => (
            <div
              key={stat.id}
              style={{ '--reveal-delay': `${240 + i * 75}ms` } as React.CSSProperties}
              className={`group flex items-center gap-3 sm:gap-3.5 reveal-up ${
                isVisible ? 'is-visible' : ''
              } ${
                i > 0 ? 'lg:pl-6 xl:pl-8' : ''
              } ${i < stats.length - 1 ? 'lg:pr-6 xl:pr-8' : ''}`}
            >
              {/* Icon pill */}
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white border border-[#E9DFFF] flex items-center justify-center shrink-0 shadow-xs transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]">
                {renderIcon(stat.icon)}
              </div>

              {/* Text */}
              <div className="flex flex-col min-w-0">
                <span className="text-[1rem] sm:text-[1.1875rem] font-bold text-[#111128] leading-tight font-sans">
                  {stat.value}
                </span>
                <span className="text-[0.72rem] sm:text-[0.8125rem] font-medium text-[#77758F] mt-0.5 leading-snug font-sans">
                  {stat.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
