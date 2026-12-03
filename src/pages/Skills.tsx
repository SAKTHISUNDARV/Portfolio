import React, { useState } from 'react';
import { 
  Code, 
  Layers, 
  Database, 
  Wrench, 
  Brain
} from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

export const Skills: React.FC = () => {
  const introReveal = useReveal<HTMLDivElement>({ threshold: 0.08 });
  const gridReveal = useReveal<HTMLDivElement>({ threshold: 0.06 });
  const aiReveal = useReveal<HTMLDivElement>({ threshold: 0.08 });
  const [settledCards, setSettledCards] = useState<Record<string, boolean>>({});
  const [settledPills, setSettledPills] = useState<Record<string, boolean>>({});
  const [aiSettled, setAiSettled] = useState(false);
  const skillCategories = [
    {
      id: 'programming-languages',
      title: 'Programming Languages',
      subtitle: 'Core syntax & object-oriented programming',
      icon: <Code className="w-5 h-5 text-[#6425D5]" strokeWidth={2.2} />,
      skills: ['Java', 'Python', 'SQL'],
    },
    {
      id: 'full-stack-development',
      title: 'Full-Stack Development',
      subtitle: 'Frontend frameworks, styling & backend APIs',
      icon: <Layers className="w-5 h-5 text-[#6425D5]" strokeWidth={2.2} />,
      skills: ['React', 'HTML5', 'CSS3', 'Tailwind CSS', 'FastAPI', 'REST APIs'],
    },
    {
      id: 'database-management',
      title: 'Database Management',
      subtitle: 'Relational & document data persistence',
      icon: <Database className="w-5 h-5 text-[#6425D5]" strokeWidth={2.2} />,
      skills: ['MySQL', 'PostgreSQL', 'MongoDB'],
    },
    {
      id: 'tools-platforms',
      title: 'Tools & Platforms',
      subtitle: 'Version control, environments & API testing',
      icon: <Wrench className="w-5 h-5 text-[#6425D5]" strokeWidth={2.2} />,
      skills: ['Git', 'GitHub', 'VS Code', 'Eclipse', 'Postman'],
    },
  ];

  const aiSkills = ['Machine Learning', 'LangChain', 'FAISS', 'LLM Integration'];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4 lg:py-5 flex flex-col gap-6 sm:gap-7 lg:gap-8">
      
      {/* Centered Section Label Across Entire Width */}
      <p
        className={`w-full text-center text-[14px] font-semibold tracking-[3px] uppercase text-[#92909F] bg-transparent select-none reveal-up ${
          introReveal.isVisible ? 'is-visible' : ''
        }`}
      >
        MY TECHNICAL EXPERTISE
      </p>

      {/* ══════════════════════════════════════════════════════════
          1. TWO-COLUMN INTRODUCTION (Balanced & Aligned)
      ══════════════════════════════════════════════════════════ */}
      <div
        ref={introReveal.ref}
        className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-10 items-center text-left"
      >
        {/* Left Column: Eyebrow & Headline */}
        <div className="md:col-span-5 flex flex-col justify-center">
          <div
            style={{ '--reveal-delay': '40ms' } as React.CSSProperties}
            className={`inline-flex items-center gap-2 mb-2.5 reveal-up ${
              introReveal.isVisible ? 'is-visible' : ''
            }`}
          >
            <span className="w-5 h-[2px] rounded-full bg-[#7C3AED]" aria-hidden="true" />
            <span className="text-[11px] font-bold uppercase tracking-[1.8px] text-[#7C3AED]">
              A LITTLE ABOUT HOW I WORK
            </span>
          </div>
          <h2 className="text-[1.75rem] min-[375px]:text-3xl sm:text-[2.25rem] lg:text-[2.6rem] font-extrabold text-[#111128] tracking-tight leading-[1.12]">
            <span
              style={{ '--reveal-delay': '80ms' } as React.CSSProperties}
              className={`block reveal-up ${introReveal.isVisible ? 'is-visible' : ''}`}
            >
              Always learning.
            </span>
            <span
              style={{ '--reveal-delay': '155ms' } as React.CSSProperties}
              className={`text-[#7C3AED] block reveal-up ${introReveal.isVisible ? 'is-visible' : ''}`}
            >
              Always building.
            </span>
          </h2>
        </div>

        {/* Right Column: Elevated Compact Light-Lavender Card */}
        <div
          style={{ '--reveal-delay': '160ms' } as React.CSSProperties}
          className={`md:col-span-7 p-4 sm:p-6 rounded-2xl bg-gradient-to-br from-[#F5F1FF] via-[#FAF8FF] to-white border border-[#E6DCFF] border-l-[3px] border-l-[#7C3AED] shadow-[0_6px_24px_rgba(124,58,237,0.05)] reveal-up ${
            introReveal.isVisible ? 'is-visible' : ''
          }`}
        >
          <p className="text-[15px] sm:text-base font-bold text-[#111128] tracking-tight leading-snug">
            I learn best by building things.
          </p>
          <p className="text-[13px] sm:text-sm text-[#5C5C72] leading-relaxed font-normal mt-2">
            Whether it&apos;s developing an application, working with databases, or exploring new technologies, I enjoy turning what I learn into something that actually works.
          </p>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════
          2. TWO-COLUMN SKILLS GRID (Four Cards)
      ══════════════════════════════════════════════════════════ */}
      <div
        ref={gridReveal.ref}
        className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 lg:gap-6 items-stretch"
      >
        {skillCategories.map((category, catIdx) => {
          const isCardSettled = Boolean(settledCards[category.id]);
          return (
            <div
              key={category.id}
              onAnimationEnd={(e) => {
                if (e.animationName === 'fadeUp') {
                  setSettledCards((prev) => ({ ...prev, [category.id]: true }));
                }
              }}
              style={!isCardSettled ? ({ '--reveal-delay': `${catIdx * 80}ms` } as React.CSSProperties) : undefined}
              className={`p-4 sm:p-6 rounded-2xl bg-white border border-[#E9DFFF] shadow-[0_4px_20px_rgba(100,37,213,0.03)] hover:border-[#6425D5]/40 hover:shadow-card hover:-translate-y-0.5 hover:scale-[1.01] motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100 transition-all duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)] flex flex-col justify-between group ${
                !isCardSettled ? `reveal-up ${gridReveal.isVisible ? 'is-visible' : ''}` : ''
              }`}
            >
              <div>
                {/* Card Header with Icon & Category Title */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-xl bg-[#F3EDFF] text-[#6425D5] flex items-center justify-center shrink-0 border border-[#E9DFFF] group-hover:scale-[1.02] transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]">
                    {category.icon}
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-[#111128] leading-snug group-hover:text-[#6425D5] transition-colors duration-200">
                      {category.title}
                    </h3>
                    <span className="text-[11px] text-[#77758F] font-normal block mt-0.5">
                      {category.subtitle}
                    </span>
                  </div>
                </div>

                {/* Technology Tags (Clean Pill-shaped) */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {category.skills.map((skill, skillIdx) => {
                    const pillKey = `${category.id}-${skill}`;
                    const isPillSettled = Boolean(settledPills[pillKey]);
                    return (
                      <span
                        key={skill}
                        onAnimationEnd={(e) => {
                          if (e.animationName === 'fadeIn') {
                            setSettledPills((prev) => ({ ...prev, [pillKey]: true }));
                          }
                        }}
                        style={
                          !isPillSettled
                            ? ({ '--reveal-delay': `${catIdx * 80 + 140 + skillIdx * 60}ms` } as React.CSSProperties)
                            : undefined
                        }
                        className={`px-3 py-1.5 rounded-lg bg-[#FAF8FF] border border-[#E9DFFF] text-xs font-semibold text-[#111128] hover:border-[#6425D5]/40 hover:bg-[#F3EDFF] hover:text-[#6425D5] hover:-translate-y-px hover:scale-[1.02] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] select-none cursor-default ${
                          !isPillSettled ? `reveal-fade ${gridReveal.isVisible ? 'is-visible' : ''}` : ''
                        }`}
                      >
                        {skill}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ══════════════════════════════════════════════════════════
          3. AI & DEVELOPMENT CARD
      ══════════════════════════════════════════════════════════ */}
      <div
        ref={aiReveal.ref}
        onAnimationEnd={(e) => {
          if (e.animationName === 'fadeUp') setAiSettled(true);
        }}
        className={`p-4 sm:p-6 rounded-2xl bg-white border border-[#E9DFFF] shadow-[0_4px_20px_rgba(100,37,213,0.03)] hover:border-[#6425D5]/40 hover:shadow-card hover:-translate-y-0.5 transition-all duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)] group flex flex-col md:flex-row md:items-center justify-between gap-4 ${
          !aiSettled ? `reveal-up ${aiReveal.isVisible ? 'is-visible' : ''}` : ''
        }`}
      >
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-[#F3EDFF] text-[#6425D5] flex items-center justify-center shrink-0 border border-[#E9DFFF] group-hover:scale-[1.02] transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]">
            <Brain className="w-5 h-5 text-[#6425D5]" strokeWidth={2.2} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base sm:text-lg font-bold text-[#111128] leading-snug group-hover:text-[#6425D5] transition-colors duration-200">
                AI &amp; Development
              </h3>
            </div>
            <p className="text-xs text-[#77758F] mt-0.5 leading-relaxed font-normal">
              Technologies explored through AI-powered application development.
            </p>
          </div>
        </div>

        {/* AI Technology Pills */}
        <div className="flex flex-wrap gap-2 items-center">
          {aiSkills.map((skill, idx) => {
            const pillKey = `ai-${skill}`;
            const isPillSettled = Boolean(settledPills[pillKey]);
            return (
              <span
                key={skill}
                onAnimationEnd={(e) => {
                  if (e.animationName === 'fadeIn') {
                    setSettledPills((prev) => ({ ...prev, [pillKey]: true }));
                  }
                }}
                style={
                  !isPillSettled
                    ? ({ '--reveal-delay': `${140 + idx * 65}ms` } as React.CSSProperties)
                    : undefined
                }
                className={`px-3.5 py-1.5 rounded-lg bg-[#FAF8FF] border border-[#E9DFFF] text-xs font-semibold text-[#111128] hover:border-[#6425D5]/40 hover:bg-[#F3EDFF] hover:text-[#6425D5] hover:-translate-y-px hover:scale-[1.02] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] select-none cursor-default ${
                  !isPillSettled ? `reveal-fade ${aiReveal.isVisible ? 'is-visible' : ''}` : ''
                }`}
              >
                {skill}
              </span>
            );
          })}
        </div>
      </div>

    </div>
  );
};
