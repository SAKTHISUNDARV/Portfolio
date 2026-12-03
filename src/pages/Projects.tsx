import React, { useState, useEffect, useCallback } from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { GithubIcon } from '../components/SocialLinks';
import { showcaseProjects, ShowcaseProject } from '../data/projects';
import { useReveal } from '../hooks/useReveal';

export const ProjectsPage: React.FC = () => {
  const [modalProject, setModalProject] = useState<ShowcaseProject | null>(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const headerReveal = useReveal<HTMLElement>({ threshold: 0.08 });
  const gridReveal = useReveal<HTMLDivElement>({ threshold: 0.06 });
  const [settledCards, setSettledCards] = useState<Record<string, boolean>>({});

  const openModal = useCallback((project: ShowcaseProject) => {
    setModalProject(project);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setIsModalVisible(true));
    });
  }, []);

  const closeModal = useCallback(() => {
    setIsModalVisible(false);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setTimeout(() => setModalProject(null), reduced ? 0 : 200);
  }, []);

  useEffect(() => {
    if (!modalProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
    };
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    const prevBodyPaddingRight = document.body.style.paddingRight;

    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      document.body.style.paddingRight = prevBodyPaddingRight;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [modalProject, closeModal]);

  return (
    <div
      className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-8 min-h-[calc(100vh-84px)] flex flex-col justify-center"
      aria-labelledby="projects-heading"
    >
      {/* Centered Minimal Section Label */}
      <p
        className={`w-full text-center text-[14px] font-semibold tracking-[3px] uppercase text-[#92909F] bg-transparent select-none mb-2 reveal-up ${
          headerReveal.isVisible ? 'is-visible' : ''
        }`}
      >
        MY WORK / SELECTED PROJECTS
      </p>

      {/* Compact Section Header */}
      <header
        ref={headerReveal.ref}
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5 lg:mb-6"
      >
        <div className="text-left max-w-2xl">
          <h2
            id="projects-heading"
            style={{ '--reveal-delay': '60ms' } as React.CSSProperties}
            className={`text-2xl sm:text-[1.85rem] lg:text-[2rem] font-extrabold tracking-tight text-[#111128] leading-[1.15] reveal-up ${
              headerReveal.isVisible ? 'is-visible' : ''
            }`}
          >
            Selected Projects
          </h2>
          <p
            style={{ '--reveal-delay': '135ms' } as React.CSSProperties}
            className={`mt-1 text-xs sm:text-[13.5px] text-[#5C5C72] leading-snug font-normal reveal-up ${
              headerReveal.isVisible ? 'is-visible' : ''
            }`}
          >
            Applications and software solutions built through engineering practice and real-world problem-solving.
          </p>
        </div>

        <span
          style={{ '--reveal-delay': '160ms' } as React.CSSProperties}
          className={`font-mono text-xs font-semibold tracking-[2px] uppercase text-[#92909F] shrink-0 self-start sm:self-end pb-0.5 select-none reveal-up ${
            headerReveal.isVisible ? 'is-visible' : ''
          }`}
        >
          {String(showcaseProjects.length).padStart(2, '0')} PROJECTS
        </span>
      </header>

      {/* Compact 2 × 2 Project Grid */}
      <div
        ref={gridReveal.ref}
        className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6 items-stretch"
      >
        {showcaseProjects.map((project, index) => {
          const visibleTech = project.technologies.slice(0, 4);
          const extraTechCount = Math.max(0, project.technologies.length - visibleTech.length);
          const isSettled = Boolean(settledCards[project.id]);

          return (
            <article
              key={project.id}
              onClick={() => openModal(project)}
              onAnimationEnd={(e) => {
                if (e.animationName === 'fadeUp') {
                  setSettledCards((prev) => ({ ...prev, [project.id]: true }));
                }
              }}
              style={!isSettled ? ({ '--reveal-delay': `${index * 85}ms` } as React.CSSProperties) : undefined}
              className={`group cursor-pointer bg-white rounded-[16px] border border-[#E9DFFF] shadow-[0_3px_16px_rgba(124,58,237,0.04)] hover:shadow-[0_12px_28px_rgba(124,58,237,0.1)] hover:border-[#8B5CF6]/50 hover:-translate-y-1 hover:scale-[1.015] active:scale-[0.99] motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100 transition-all duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)] p-3.5 sm:p-4 flex flex-col ${
                !isSettled ? `reveal-up ${gridReveal.isVisible ? 'is-visible' : ''}` : ''
              }`}
            >
              {/* Top Section: Full Uncropped Demo Image with Safe Hover-Zoom Buffer */}
              <div className="w-full aspect-[2/1] rounded-xl overflow-hidden bg-[#FCFAFF] border border-[#EFEAFF] p-2.5 flex items-center justify-center shrink-0">
                <img
                  src={project.imageUrl}
                  alt={project.imageAlt || `${project.title} screenshot`}
                  loading="lazy"
                  className="max-w-full max-h-full w-auto h-auto rounded-[12px] border border-[#EAE3FA]/80 shadow-[0_2px_10px_rgba(17,17,40,0.05)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02] motion-reduce:group-hover:scale-100"
                />
              </div>

              {/* Bottom Section: Compact Info & Actions */}
              <div className="flex flex-col flex-1 pt-3 sm:pt-3.5">
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#7C3AED] leading-none">
                      {project.category}
                    </span>
                    <span className="text-[11px] font-medium text-[#92909F] group-hover:text-[#7C3AED] group-hover:translate-x-0.5 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]">
                      Details &rarr;
                    </span>
                  </div>

                  <h3 className="mt-1">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openModal(project);
                      }}
                      className="text-left text-base sm:text-[1.0625rem] font-bold text-[#111128] group-hover:text-[#7C3AED] transition-colors duration-200 leading-snug focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] rounded"
                    >
                      {project.title}
                    </button>
                  </h3>

                  <p className="mt-1 text-[13px] text-[#5C5C72] leading-[1.45] line-clamp-2">
                    {project.description}
                  </p>

                  {/* Tech Stack Tags (Single compact row) */}
                  <div className="mt-2.5 flex flex-wrap items-center gap-1.5" aria-label="Technologies used">
                    {visibleTech.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-md bg-[#FAF8FF] border border-[#E9DFFF] text-[11px] font-semibold text-[#5C5C72] select-none"
                      >
                        {tech}
                      </span>
                    ))}
                    {extraTechCount > 0 && (
                      <span className="px-2 py-0.5 rounded-md bg-[#F3EDFF] text-[11px] font-semibold text-[#7C3AED] select-none">
                        +{extraTechCount}
                      </span>
                    )}
                  </div>
                </div>

                {/* Action Links */}
                <div className="mt-2.5 pt-2.5 border-t border-[#F3EDFF] flex items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 min-h-[38px] sm:min-h-[32px] px-3.5 sm:px-3 py-1.5 sm:py-1 rounded-lg bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-semibold shadow-xs hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] focus-visible:ring-offset-1"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 min-h-[38px] sm:min-h-[32px] px-3.5 sm:px-3 py-1.5 sm:py-1 rounded-lg bg-white border border-[#E9DFFF] text-[#111128] text-xs font-semibold hover:bg-[#F5F3FF] hover:border-[#7C3AED]/40 hover:text-[#7C3AED] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] focus-visible:ring-offset-1"
                      >
                        <GithubIcon className="w-3.5 h-3.5" />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>

                  {project.contribution && (
                    <span className="hidden xl:inline-block text-[11px] text-[#77758F] truncate max-w-[210px]" title={project.contribution}>
                      {project.contribution}
                    </span>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* ══════════════════════════════════════════════════════════
          PROJECT DETAILS MODAL (Animated Open / Close)
      ══════════════════════════════════════════════════════════ */}
      {modalProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${modalProject.title} project details`}
          onClick={closeModal}
          className={`fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-8 bg-[#111128]/55 backdrop-blur-sm transition-opacity duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
            isModalVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full max-w-3xl max-h-[90dvh] sm:max-h-[86vh] flex flex-col overflow-hidden bg-white rounded-2xl border border-[#E9DFFF] shadow-[0_24px_60px_rgba(17,17,40,0.22)] transition-all duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
              isModalVisible ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-2'
            }`}
          >
            {/* Fixed Modal Header (Close Button never scrolls or overlaps image) */}
            <div className="shrink-0 flex items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b border-[#EFEAFF] bg-white">
              <div className="flex flex-wrap items-center gap-2 min-w-0">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#7C3AED]">
                  {modalProject.category}
                </span>
                {modalProject.status && (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[#065F46] text-[11px] font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                    {modalProject.status}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={closeModal}
                aria-label="Close project details"
                className="shrink-0 w-10 h-10 sm:w-8 sm:h-8 rounded-full bg-[#FAF8FF] border border-[#E9DFFF] text-[#5C5C72] hover:text-[#7C3AED] hover:border-[#7C3AED]/40 hover:bg-[#F3EDFF] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto overscroll-contain">
              {/* Full Uncropped Demo Screenshot */}
              <div className="w-full bg-[#FAF8FF] border-b border-[#EFEAFF] p-3 sm:p-4">
                <div className="w-full aspect-[2/1] rounded-xl overflow-hidden border border-[#E9DFFF] bg-white p-2 flex items-center justify-center">
                  <img
                    src={modalProject.imageUrl}
                    alt={modalProject.imageAlt || `${modalProject.title} screenshot`}
                    className="max-w-full max-h-full w-auto h-auto rounded-[12px] border border-[#EAE3FA]/80 shadow-[0_2px_10px_rgba(17,17,40,0.05)]"
                  />
                </div>
              </div>

              {/* Project Details */}
              <div className="p-4 sm:p-6 space-y-4">
                <div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#111128] leading-tight">
                    {modalProject.title}
                  </h3>

                  <p className="mt-1.5 text-sm text-[#5C5C72] leading-relaxed">
                    {modalProject.description}
                  </p>

                  {modalProject.contribution && (
                    <p className="mt-2.5 text-xs sm:text-sm text-[#5C5C72] bg-[#FAF8FF] border border-[#E9DFFF] rounded-xl px-3.5 py-2">
                      <span className="font-semibold text-[#111128]">Contribution: </span>
                      {modalProject.contribution}
                    </p>
                  )}
                </div>

                {/* Key Features */}
                {modalProject.features.length > 0 && (
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#92909F] mb-2">
                      Key Features
                    </h4>
                    <ul className="space-y-1.5">
                      {modalProject.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2 text-xs sm:text-sm text-[#5C5C72] leading-relaxed">
                          <span className="w-4 h-4 rounded-full bg-[#F3EDFF] text-[#7C3AED] flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-2.5 h-2.5" strokeWidth={2.5} />
                          </span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Full Technology Stack */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#92909F] mb-2">
                    Technologies Used
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {modalProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg bg-[#FAF8FF] border border-[#E9DFFF] text-xs font-semibold text-[#111128]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Pinned Footer Action Links */}
            {(modalProject.demoUrl || modalProject.githubUrl) && (
              <div className="shrink-0 px-4 sm:px-6 py-3.5 border-t border-[#F3EDFF] bg-white flex flex-wrap items-center gap-2.5 sm:gap-3">
                {modalProject.demoUrl && (
                  <a
                    href={modalProject.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 sm:flex-initial items-center justify-center gap-1.5 min-h-[42px] px-4 py-2 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-sm font-semibold shadow-sm hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] focus-visible:ring-offset-2"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}

                {modalProject.githubUrl && (
                  <a
                    href={modalProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 sm:flex-initial items-center justify-center gap-1.5 min-h-[42px] px-4 py-2 rounded-xl bg-white border border-[#E9DFFF] text-[#111128] text-sm font-semibold hover:bg-[#F5F3FF] hover:border-[#7C3AED]/40 hover:text-[#7C3AED] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] focus-visible:ring-offset-2 whitespace-nowrap"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>GitHub Repository</span>
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
