'use client';

import { useState } from 'react';
import Self from '@/components/Self';
import Navbar from '@/components/Navbar';
import Skills from '@/components/Skills';
import Connect from '@/components/Connect';
import Projects from '@/components/Projects';
import Education from '@/components/Education';
import Experience from '@/components/Experience';
import ResumeOverlay from '@/components/ResumeOverlay';
import projectsData from '@/app/projects.json';
import experienceData from '@/app/experience.json';

export default function Home() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const openResume = () => setIsResumeOpen(true);

  return (
    <div id="page" className="portfolio">
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="site-shell">
        <Navbar onResumeClick={openResume} />
        <main id="main">
          <Self />
          <Projects projects={projectsData} />
          <Experience experiences={experienceData} />
          <Skills />
          <Education />
          <Connect onResumeClick={openResume} />
        </main>
        <footer className="site-footer">
          <span>© {new Date().getFullYear()} Yu You Chen</span>
          <a href="#top">uuchen.dev <span aria-hidden="true">↑</span></a>
        </footer>
      </div>
      <ResumeOverlay isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </div>
  );
}
