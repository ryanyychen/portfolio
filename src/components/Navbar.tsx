import { ArrowUpRight } from 'lucide-react';
import ThemeSwitcher from './ThemeSwitcher';

export default function Navbar({ onResumeClick }: { onResumeClick: () => void }) {
  return (
    <header id="top" className="site-header">
      <a href="#top" className="wordmark" aria-label="Yu You Chen home">yu you.<span>uuchen.dev</span></a>
      <nav className="main-nav" aria-label="Main navigation">
        <a href="#work">Work</a>
        <a href="#experience">Experience</a>
        <a href="#skills">Skills</a>
        <a href="#about">About</a>
      </nav>
      <div className="header-actions">
        <ThemeSwitcher />
        <button className="resume-button" onClick={onResumeClick}>Resume <ArrowUpRight size={15} aria-hidden="true" /></button>
      </div>
    </header>
  );
}
