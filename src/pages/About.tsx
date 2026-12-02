import React from 'react';
import { 
  Code, 
  Server, 
  Layers, 
  Database, 
  ArrowRight, 
  GraduationCap,
  Building2,
  Calendar,
  Quote
} from 'lucide-react';
import { Button } from '../components/Button';

export const About: React.FC = () => {
  const technicalInterests = [
    {
      title: 'Software Development',
      desc: 'Clean, maintainable code.',
      icon: <Code className="w-4 h-4 text-[#6425D5]" strokeWidth={2.2} />,
    },
    {
      title: 'Backend Development',
      desc: 'APIs and server-side logic.',
      icon: <Server className="w-4 h-4 text-[#6425D5]" strokeWidth={2.2} />,
    },
    {
      title: 'Full-Stack Development',
      desc: 'Integrated web applications.',
      icon: <Layers className="w-4 h-4 text-[#6425D5]" strokeWidth={2.2} />,
    },
    {
      title: 'Database Management',
      desc: 'Data modeling and SQL.',
      icon: <Database className="w-4 h-4 text-[#6425D5]" strokeWidth={2.2} />,
    },
  ];

  const scrollToJourney = () => {
    const el = document.getElementById('journey');
    if (el) {
      const navbarHeight = 84;
      const elementPosition = el.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = Math.max(0, elementPosition - navbarHeight);
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) {
      const navbarHeight = 84;
      const elementPosition = el.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = Math.max(0, elementPosition - navbarHeight);
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 sm:py-3 lg:py-4 flex flex-col gap-5 sm:gap-6 lg:gap-7">
      
      {/* Section Heading */}
      <p className="w-full text-center text-[14px] font-semibold tracking-[3px] uppercase text-[#92909F] bg-transparent select-none anim-fade-up">
        ABOUT ME
      </p>

      {/* ══════════════════════════════════════════════════════════
          TOP ROW (Two Columns: 55% Left / 45% Right)
      ══════════════════════════════════════════════════════════ */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-8 items-stretch">
        
        {/* ── LEFT COLUMN: About Me Introduction (7 Cols / ~58%) ── */}
        <div className="lg:col-span-7 flex flex-col justify-center items-start anim-fade-up">
          {/* Main Heading */}
          <h2 className="text-2xl sm:text-3xl lg:text-[2.6rem] font-extrabold tracking-tight text-[#111128] leading-[1.15] max-w-xl text-left">
            Building Practical{' '}
            <span className="text-[#6425D5] inline-block">Software Solutions</span>
          </h2>

          {/* Introduction Paragraph */}
          <p className="mt-3 text-sm sm:text-base text-[#5C5C72] leading-relaxed max-w-lg font-normal text-left">
            I enjoy building clean, maintainable applications, developing backend systems and solving practical programming challenges.
          </p>

          {/* Buttons Directly Below Description (Left-Aligned) */}
          <div className="mt-4 sm:mt-5 flex flex-wrap items-center gap-4 sm:gap-5 w-full sm:w-auto justify-start">
            <Button
              variant="primary"
              size="md"
              href="#journey"
              onClick={scrollToJourney}
              className="shadow-button hover:shadow-button-hover"
            >
              Explore My Journey
            </Button>

            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollToProjects();
              }}
              className="inline-flex items-center gap-1.5 text-sm sm:text-base font-semibold text-[#6425D5] hover:text-[#521cb5] group transition-colors py-2 px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6425D5] rounded-lg"
            >
              <span>View Projects</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </div>
        </div>

        {/* ── RIGHT COLUMN: Education Card (5 Cols / ~42%) ── */}
        <div className="lg:col-span-5 flex flex-col justify-center anim-fade-up-d1">
          <div className="p-4 sm:p-5 lg:p-6 rounded-2xl bg-white border border-[#E9DFFF] shadow-[0_4px_20px_rgba(100,37,213,0.04)] hover:border-[#8252E8]/40 hover:shadow-card transition-all duration-300 flex flex-col justify-between">
            {/* Header with icon and label */}
            <div className="flex items-center justify-between pb-2.5 border-b border-[#F3EDFF]">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F3EDFF] text-[#6425D5] text-[11px] font-bold uppercase tracking-wider">
                <GraduationCap className="w-3.5 h-3.5 text-[#6425D5]" />
                <span>EDUCATION</span>
              </span>
              <span className="text-[11px] font-semibold text-[#77758F]">
                Undergraduate
              </span>
            </div>

            {/* Degree, Institution & Timeline */}
            <div className="mt-3.5 space-y-2.5">
              <div>
                <h3 className="text-sm sm:text-[0.975rem] font-bold text-[#111128] leading-snug">
                  B.Tech Artificial Intelligence &amp; Data Science
                </h3>
              </div>

              <div className="flex items-center gap-2 text-xs sm:text-[0.875rem] text-[#5C5C72]">
                <Building2 className="w-3.5 h-3.5 text-[#6425D5] shrink-0" />
                <span>Bannari Amman Institute of Technology</span>
              </div>

              <div className="flex items-center gap-2 text-xs sm:text-[0.875rem] font-semibold text-[#6425D5]">
                <Calendar className="w-3.5 h-3.5 text-[#6425D5] shrink-0" />
                <span>2023–2027</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* ══════════════════════════════════════════════════════════
          BOTTOM ROW (Two Columns: 55% Left / 45% Right)
      ══════════════════════════════════════════════════════════ */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-8 items-stretch">
        
        {/* ── LEFT COLUMN: What I Work With (7 Cols / ~58%) ── */}
        <div className="lg:col-span-7 flex flex-col justify-between anim-fade-up-d2">
          {/* Section Heading & Subtitle */}
          <div className="mb-3 sm:mb-3.5">
            <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[#111128]">
              What I Work With
            </h3>
            <p className="text-xs sm:text-sm text-[#77758F] mt-0.5 font-normal">
              My core engineering disciplines and areas of application.
            </p>
          </div>

          {/* Exactly Four Cards in a 2-Column × 2-Row Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 flex-1">
            {technicalInterests.map((interest) => (
              <div
                key={interest.title}
                className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-white border border-[#E9DFFF] shadow-xs hover:shadow-card hover:-translate-y-0.5 hover:border-[#6425D5]/40 transition-all duration-200 group flex flex-col justify-center"
              >
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#F3EDFF] text-[#6425D5] flex items-center justify-center shrink-0 border border-[#E9DFFF] group-hover:scale-105 transition-transform duration-200 mt-0.5">
                    {interest.icon}
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs sm:text-sm font-bold text-[#111128] leading-tight group-hover:text-[#6425D5] transition-colors">
                      {interest.title}
                    </h4>
                    <p className="text-[11px] sm:text-xs text-[#77758F] mt-1 leading-snug font-normal">
                      {interest.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── RIGHT COLUMN: Engineering Philosophy (5 Cols / ~42%) ── */}
        <div className="lg:col-span-5 flex flex-col justify-between anim-fade-up-d3">
          <div className="h-full p-4 sm:p-5 lg:p-6 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#F3EDFF] via-[#FAF8FF] to-[#EDE8FC] border border-[#E9DFFF] shadow-[0_4px_24px_rgba(100,37,213,0.04)] hover:border-[#8252E8]/40 transition-all duration-300 flex flex-col justify-between relative overflow-hidden">
            
            {/* Top Tag */}
            <div>
              <div className="flex items-center gap-1.5 mb-2.5">
                <Quote className="w-3.5 h-3.5 text-[#6425D5]" />
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#6425D5]">
                  ENGINEERING PHILOSOPHY
                </span>
              </div>

              {/* Main Statement Quote */}
              <p className="text-base sm:text-lg lg:text-[1.2rem] xl:text-[1.3rem] font-bold text-[#111128] tracking-tight leading-snug text-left mt-1.5">
                &ldquo;Turning ideas into{' '}
                <span className="text-[#6425D5]">meaningful digital solutions</span>.&rdquo;
              </p>
            </div>

            {/* Divider, Supporting Text & Bottom-Right Decorative Arrow */}
            <div className="mt-4 pt-3.5 border-t border-[#E9DFFF]/80 flex items-end justify-between gap-3">
              <p className="text-xs sm:text-[0.8125rem] text-[#5C5C72] leading-relaxed font-normal text-left max-w-[85%]">
                Build with purpose. Solve real problems. Create meaningful experiences.
              </p>

              <div className="w-7 h-7 rounded-full bg-[#6425D5]/10 text-[#6425D5] flex items-center justify-center shrink-0 mb-0.5">
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
};
