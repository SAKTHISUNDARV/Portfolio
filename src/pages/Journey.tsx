import React from 'react';
import { HorizontalTimeline } from '../components/journey/HorizontalTimeline';
import { LearningMilestone } from '../components/journey/TimelineMilestoneCard';
import { useReveal } from '../hooks/useReveal';

const LEARNING_MILESTONES: LearningMilestone[] = [
  {
    year: '2021',
    domain: 'Programming Fundamentals',
    title: 'Started with C',
    description:
      'Took my first step into programming and developed an understanding of basic coding and logical thinking.',
  },
  {
    year: '2022',
    domain: 'Python',
    title: 'Learned Python',
    description:
      'Explored Python and strengthened my programming fundamentals.',
  },
  {
    year: '2023',
    domain: 'Java',
    title: 'Learned Java',
    description:
      'Developed a foundation in Java and object-oriented programming concepts.',
  },
  {
    year: '2024',
    domain: 'Problem Solving',
    title: 'Data Structures & Algorithms',
    description:
      'Started focusing on data structures, algorithms and improving problem-solving skills.',
  },
  {
    year: '2025',
    domain: 'Web Development',
    title: 'Started Web Development',
    description:
      'Began exploring frontend and backend technologies and building web applications.',
  },
  {
    year: '2026',
    domain: 'Artificial Intelligence',
    title: 'Exploring AI & Machine Learning',
    description:
      'Started exploring intelligent technologies and developing AI-powered applications.',
    isLatest: true,
  },
];

export const Journey: React.FC = () => {
  const headerReveal = useReveal<HTMLElement>({ threshold: 0.08 });

  return (
    <div
      className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8 flex flex-col gap-7 sm:gap-8 lg:gap-9"
      aria-labelledby="journey-heading"
    >
      {/* ══════════════════════════════════════════════════════════
          SECTION INTRODUCTION
      ══════════════════════════════════════════════════════════ */}
      <header ref={headerReveal.ref} className="w-full">
        <p
          className={`w-full text-center text-[14px] font-semibold tracking-[3px] uppercase text-[#92909F] bg-transparent select-none mb-3 sm:mb-4 reveal-up ${
            headerReveal.isVisible ? 'is-visible' : ''
          }`}
        >
          MY STORY / MY GROWTH
        </p>

        <div className="max-w-2xl text-left">
          <h2
            id="journey-heading"
            className="text-2xl sm:text-3xl lg:text-[2.35rem] font-extrabold tracking-tight text-[#111128] leading-[1.15]"
          >
            <span
              style={{ '--reveal-delay': '60ms' } as React.CSSProperties}
              className={`inline-block reveal-up ${headerReveal.isVisible ? 'is-visible' : ''}`}
            >
              The Journey
            </span>{' '}
            <span
              style={{ '--reveal-delay': '135ms' } as React.CSSProperties}
              className={`text-[#7C3AED] inline-block reveal-up ${headerReveal.isVisible ? 'is-visible' : ''}`}
            >
              So Far.
            </span>
          </h2>

          <p
            style={{ '--reveal-delay': '195ms' } as React.CSSProperties}
            className={`mt-2 text-xs sm:text-sm text-[#5C5C72] leading-relaxed font-normal reveal-up ${
              headerReveal.isVisible ? 'is-visible' : ''
            }`}
          >
            From my first lines of code to building applications and exploring emerging technologies.
          </p>
        </div>
      </header>

      {/* ══════════════════════════════════════════════════════════
          CONNECTED TIMELINE (Horizontal Desktop / Tablet / Vertical Mobile)
      ══════════════════════════════════════════════════════════ */}
      <HorizontalTimeline milestones={LEARNING_MILESTONES} />
    </div>
  );
};
