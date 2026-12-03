import React from 'react';
import { Hero } from '../components/Hero';
import { Stats } from '../components/Stats';
import { ProjectsPage } from './Projects';
import { About } from './About';
import { Skills } from './Skills';
import { Journey } from './Journey';
import { Contact } from './Contact';
import { portfolioData } from '../data/portfolio';


/**
 * Full one‑page portfolio that scrolls to sections via the Navbar hash links.
 * Sections: Home (hero + stats), About, Projects, Skills, Education, Contact.
 */
export const Portfolio: React.FC = () => {
  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) {
      const navbarHeight = 84;
      const elementPosition = el.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = Math.max(0, elementPosition - navbarHeight);
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: offsetPosition, behavior: reduced ? 'auto' : 'smooth' });
    }
  };

  const scrollToAbout = () => {
    const el = document.getElementById('about');
    if (el) {
      const navbarHeight = 84;
      const elementPosition = el.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = Math.max(0, elementPosition - navbarHeight);
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: offsetPosition, behavior: reduced ? 'auto' : 'smooth' });
    }
  };

  return (
    <div className="bg-white text-[#111127]">
      {/* Home section */}
      <section id="home" className="relative w-full overflow-hidden pb-10 sm:pb-14 lg:pb-16">
        <Hero
          personal={portfolioData.personal}
          socialLinks={portfolioData.socialLinks}
          onViewProjects={scrollToProjects}
          onViewAbout={scrollToAbout}
        />
        <Stats stats={portfolioData.stats} />
      </section>

      {/* About section */}
      <section id="about" className="bg-white min-h-[calc(100vh-84px)] flex flex-col justify-center py-6 sm:py-8 lg:py-4 scroll-mt-24">
        <About />
      </section>

      {/* Projects section */}
      <section id="projects" className="w-full bg-white scroll-mt-24">
        <ProjectsPage />
      </section>

      {/* Skills section */}
      <section id="skills" className="bg-white min-h-[calc(100vh-84px)] flex flex-col justify-center py-6 sm:py-8 lg:py-6 scroll-mt-24">
        <Skills />
      </section>

      {/* Journey section */}
      <section id="journey" className="bg-white min-h-[calc(100vh-84px)] flex flex-col justify-start pt-2 sm:pt-3 lg:pt-4 pb-6 sm:pb-8 lg:pb-8 scroll-mt-24">
        <Journey />
      </section>

      {/* Contact section */}
      <Contact />
    </div>
  );
};
