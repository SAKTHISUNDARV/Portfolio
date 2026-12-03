import React from 'react';

/* ─────────────────────────────────────────────────────────
   FLOATING TECHNOLOGY VECTOR BADGES (Java, Python, React, FastAPI, MySQL)
───────────────────────────────────────────────────────── */

/* Java — Coffee Cup Emblem */
const JavaGlyph = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-[#EA580C]" aria-hidden="true">
    <path d="M8.85 16.84c-1.2-.1-2.2-.6-2.8-1.2-.6-.6-1-1.4-1-2.3 0-1.2.8-2.2 2-2.8.5-.2 1.1-.4 1.7-.5.1.4.2.8.3 1.2.1.4.1.9.1 1.3-.1.5-.2.9-.3 1.4h-.0zM14.2 16.2c-.4.5-1 .8-1.7 1-.7.1-1.4.1-2.1-.1.1-.4.2-.9.3-1.4.1-.4.1-.9.1-1.3-.1-.4-.2-.8-.3-1.2.6.1 1.2.2 1.7.5 1.2.5 2 1.6 2 2.8 0 .9-.4 1.7-1 2.3-.6.5-1.5.9-2.5 1.1v-.3c.9-.1 1.6-.5 2.1-1 .5-.5.7-1.2.7-2 0-.9-.5-1.7-1.3-2.2-.6-.4-1.4-.6-2.2-.6-.8 0-1.7.1-2.5.3-.8.2-1.6.5-2.2 1-.6.5-1.1 1.2-1.3 2-.2.8-.1 1.7.3 2.4.4.8 1 1.4 1.8 1.8.8.4 1.7.6 2.6.5.9-.1 1.8-.4 2.6-.9.8-.5 1.4-1.2 1.7-2.1.2-.5.3-1 .3-1.5h1.1c0 .7-.2 1.3-.5 1.9z" />
    <path d="M10.8 10.1c-.2-.4-.3-.8-.3-1.3 0-.6.2-1.2.6-1.7.4-.5 1-.9 1.7-1.2.7-.3 1.5-.4 2.3-.4h.4c-.3.4-.5.8-.5 1.3 0 .6-.2 1.2-.6 1.7-.4.5-1 .9-1.7 1.2-.7.3-1.5.4-2.3.4h-.4c.3-.4.5-.8.5-1.3z" />
    <path d="M12.9 6.2c-.2-.4-.3-.8-.3-1.3 0-.6.2-1.2.6-1.7.4-.5 1-.9 1.7-1.2.7-.3 1.5-.4 2.3-.4h.4c-.3.4-.5.8-.5 1.3 0 .6-.2 1.2-.6 1.7-.4.5-1 .9-1.7 1.2-.7.3-1.5.4-2.3.4h-.4c.3-.4.5-.8.5-1.3z" />
  </svg>
);

/* Python — Dual Snake Loops */
const PythonGlyph = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-[#387EB8]" aria-hidden="true">
    <path d="M11.91 2c-3.1 0-5.11 1.36-5.11 3.41v2.5h5.11v.74H4.56C2.5 8.65 2 10.66 2 12.72c0 2.06.49 4.07 2.56 4.07h1.64v-2.32c0-2.34 1.97-4.27 4.31-4.27h5.11V7.74c0-2.05-1.81-3.74-3.71-3.74h-.01zM8.99 3.82c.48 0 .86.38.86.86 0 .47-.38.86-.86.86a.86.86 0 110-1.72z" />
    <path d="M12.09 22c3.1 0 5.11-1.36 5.11-3.41v-2.5h-5.11v-.74h7.35c2.06 0 2.56-2.01 2.56-4.07 0-2.06-.49-4.07-2.56-4.07h-1.64v2.32c0 2.34-1.97 4.27-4.31 4.27H8.38v2.46c0 2.05 1.81 3.74 3.71 3.74zm2.92-1.82c-.48 0-.86-.38-.86-.86 0-.47.38-.86.86-.86.48 0 .86.39.86.86 0 .48-.38.86-.86.86z" fill="#FFE052" />
  </svg>
);

/* React — Orbiting Ellipses */
const ReactGlyph = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#0284C7" strokeWidth="1.8" className="w-4 h-4" aria-hidden="true">
    <ellipse cx="12" cy="12" rx="10" ry="4.2" />
    <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
    <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
    <circle cx="12" cy="12" r="1.8" fill="#0284C7" />
  </svg>
);

/* FastAPI — Lightning Bolt Emblem */
const FastApiGlyph = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4 text-[#009688]" aria-hidden="true">
    <circle cx="12" cy="12" r="10" fill="#009688" fillOpacity="0.15" stroke="#009688" strokeWidth="1.5" />
    <path d="M12.5 5.5L7.5 13h4.2l-1.2 5.5 6-7.5h-4.3l1.3-5.5z" fill="#009688" />
  </svg>
);

/* MySQL — Relational Database Cylinder Emblem */
const MySqlGlyph = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#00758F" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
    <ellipse cx="12" cy="6" rx="8" ry="2.8" fill="#00758F" fillOpacity="0.15" />
    <path d="M4 6v6c0 1.55 3.58 2.8 8 2.8s8-1.25 8-2.8V6" />
    <path d="M4 12v6c0 1.55 3.58 2.8 8 2.8s8-1.25 8-2.8v-6" />
  </svg>
);

/* 5 tech badges evenly spaced around the circular orbit alongside Solution.java at top-right */
const ORBIT_BADGES = [
  { name: 'Java',    glyph: <JavaGlyph />,    posClass: 'left-[18%] min-[375px]:left-[20%] top-[18%] sm:top-[20%]', anim: 'anim-float-slow' },
  { name: 'FastAPI', glyph: <FastApiGlyph />, posClass: 'left-[82%] min-[375px]:left-[85%] sm:left-[91%] top-[55%]', anim: 'anim-float-reverse' },
  { name: 'React',   glyph: <ReactGlyph />,   posClass: 'left-[74%] top-[85.5%]',             anim: 'anim-float-gentle' },
  { name: 'MySQL',   glyph: <MySqlGlyph />,   posClass: 'left-[26%] top-[85.5%]',             anim: 'anim-float-reverse' },
  { name: 'Python',  glyph: <PythonGlyph />,  posClass: 'left-[18%] min-[375px]:left-[15%] sm:left-[9%] top-[55%]', anim: 'anim-float-slow' },
];

/* ─────────────────────────────────────────────────────────
   DEVELOPER WORKSPACE COMPONENT
───────────────────────────────────────────────────────── */
export const DeveloperWorkspace: React.FC = () => {
  return (
    <div
      className="relative w-full max-w-[288px] min-[375px]:max-w-[330px] sm:max-w-[430px] lg:max-w-[460px] aspect-square flex items-center justify-center mx-auto select-none anim-scale-in"
      aria-label="Software Developer 3D Workspace Illustration"
    >
      {/* ── 1. AMBIENT GLOW ─────────────────────────────────────── */}
      <div
        aria-hidden="true"
        className="absolute w-[62%] h-[62%] rounded-full bg-[#6425D5]/12 blur-3xl -z-10 pointer-events-none anim-ambient-glow"
      />

      {/* ── 2. FLOATING JAVA CODE EDITOR (Top-right behind laptop) ─ */}
      <div
        className="absolute top-[5%] min-[375px]:top-[7.5%] sm:top-[8.5%] right-[1%] min-[375px]:right-[3%] w-[148px] min-[375px]:w-[168px] sm:w-[195px] rounded-xl bg-[#130E2E]/95 backdrop-blur-md border border-[#6425D5]/30 shadow-[0_12px_28px_rgba(14,14,36,0.18)] p-2 sm:p-2.5 z-10 anim-float-slow"
      >
        <div className="flex items-center justify-between pb-1 mb-1 border-b border-white/10">
          <div className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#EF4444]" />
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#F59E0B]" />
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#10B981]" />
          </div>
          <span className="text-[8.5px] sm:text-[9.5px] font-mono text-[#C4A8FF] font-medium tracking-wide">
            Solution.java
          </span>
          <div className="w-2" />
        </div>

        <div className="font-mono text-[8px] sm:text-[9px] leading-[1.42] text-slate-300 space-y-0.5">
          <p className="text-slate-400 italic">// Building practical software</p>
          <p>
            <span className="text-[#C4A8FF] font-semibold">public class</span>{' '}
            <span className="text-[#38BDF8]">Solution</span> &#123;
          </p>
          <p className="pl-2.5">
            <span className="text-[#C4A8FF]">Engine</span> app ={' '}
            <span className="text-[#C4A8FF]">new</span>{' '}
            <span className="text-[#38BDF8]">Engine</span>();
          </p>
          <p className="pl-2.5">
            app.<span className="text-[#34D399]">optimize</span>();
          </p>
          <p className="pl-2.5 text-slate-400">
            System.out.<span className="text-[#34D399]">println</span>(
            <span className="text-[#FDE047]">&quot;Ready ✓&quot;</span>);
          </p>
          <p>&#125;</p>
        </div>
      </div>

      {/* ── 3. CENTRAL SLEEK LAPTOP ────────────────────────────── */}
      <div className="relative z-20 flex flex-col items-center mt-4 sm:mt-6 anim-float-slow">

        {/* Laptop Screen / Lid Frame */}
        <div
          className="relative w-[184px] min-[375px]:w-[205px] sm:w-[248px] lg:w-[258px] h-[120px] min-[375px]:h-[132px] sm:h-[158px] lg:h-[164px] rounded-2xl bg-gradient-to-b from-[#2B234D] via-[#1B1536] to-[#0E0B22] p-2 sm:p-2.5 border border-[#6425D5]/35 shadow-[0_20px_50px_-10px_rgba(100,37,213,0.34)] flex flex-col justify-between overflow-hidden"
        >
          {/* Top Webcam Dot */}
          <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#3D3160] border border-white/20" />

          {/* Screen Display Inner Glass */}
          <div className="relative w-full h-full rounded-xl bg-gradient-to-b from-[#130E2E] to-[#0A061B] border border-[#392A6B] p-2 sm:p-2.5 flex flex-col justify-between overflow-hidden">

            {/* Subtle Screen Dot Grid */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(#8252E8_1px,transparent_1px)] [background-size:14px_14px] opacity-15 pointer-events-none"
            />

            {/* Screen Header Bar */}
            <div className="flex items-center justify-between text-[7px] sm:text-[8px] font-mono text-[#A898D0] border-b border-white/5 pb-1">
              <span className="flex min-w-0 items-center gap-1 whitespace-nowrap">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                terminal · sakthi@dev
              </span>
              <span className="ml-2 shrink-0 text-[#C4A8FF]">UTF-8</span>
            </div>

            {/* Glowing Purple "SS" Monogram in Center */}
            <div className="flex flex-col items-center justify-center my-auto relative">
              <div
                aria-hidden="true"
                className="absolute w-16 h-16 rounded-full bg-[#8252E8]/25 blur-xl pointer-events-none"
              />

              <div               className="w-11 h-11 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-2xl bg-gradient-to-tr from-[#6425D5] via-[#8252E8] to-[#A77BFF] p-[2px] shadow-[0_0_18px_rgba(100,37,213,0.42)] flex items-center justify-center">
                <div className="w-full h-full rounded-2xl bg-[#0F0A26] flex items-center justify-center">
                  <span className="font-sans font-extrabold text-white text-sm sm:text-base tracking-wider drop-shadow-[0_0_10px_rgba(167,123,255,0.9)]">
                    SS
                  </span>
                </div>
              </div>

              <span className="text-[7.5px] sm:text-[8.5px] font-mono uppercase font-bold tracking-widest text-[#C4A8FF] mt-1.5 text-center">
                Software Developer
              </span>
              <span className="mt-1 text-[6px] sm:text-[7px] font-mono font-medium tracking-wide text-[#A898D0] text-center whitespace-nowrap">
                Java · Python · Full-Stack
              </span>
            </div>

            {/* Screen Bottom Status Bar */}
            <div className="flex items-center justify-between text-[7px] sm:text-[7.5px] font-mono text-[#8B7BB5] border-t border-white/5 pt-1">
              <span className="text-slate-400 whitespace-nowrap">&gt; build: passing · 0 errors</span>
              <span className="text-[#34D399] font-medium flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-ping" />
                sys.ready
              </span>
            </div>
          </div>
        </div>

        {/* Laptop Keyboard Base Deck */}
        <div className="relative w-[216px] min-[375px]:w-[240px] sm:w-[292px] lg:w-[304px] h-[11px] sm:h-[12px] rounded-b-xl bg-gradient-to-b from-[#DCD5F2] via-[#C5BAE8] to-[#9483C2] shadow-[0_14px_28px_rgba(100,37,213,0.2)] border-t border-white/90 flex justify-center -mt-0.5">
          <div className="w-12 h-1.5 rounded-b-md bg-[#645296]/50 mx-auto" />
        </div>

        {/* Soft Ground Shadow Under Laptop */}
        <div
          aria-hidden="true"
          className="w-[224px] min-[375px]:w-[255px] sm:w-[306px] h-2.5 rounded-full bg-[#6425D5]/20 blur-md -mt-1 mx-auto pointer-events-none"
        />
      </div>

      {/* ── 4. SYMMETRIC CIRCULAR ORBIT BADGES ─────────────────── */}
      {ORBIT_BADGES.map((badge) => (
        <div
          key={badge.name}
          className={`absolute ${badge.posClass} -translate-x-1/2 -translate-y-1/2 z-30`}
        >
          <div
            className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-[#E9DFFF] shadow-[0_6px_18px_rgba(100,37,213,0.08)] hover:scale-[1.02] hover:border-[#7C3AED]/45 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${badge.anim}`}
          >
            {badge.glyph}
            <span className="text-[10.5px] sm:text-[11px] font-bold text-[#111128] font-sans whitespace-nowrap">
              {badge.name}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};
