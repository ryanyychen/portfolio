import { ArrowUpRight, FileText, Github, Instagram, Linkedin } from 'lucide-react';

export default function Connect({ onResumeClick }: { onResumeClick: () => void }) {
  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-title">
      <div className="contact-content">
        <p className="eyebrow">HAVE AN IDEA? SAY HELLO.</p>
        <h2 id="contact-title">Let’s build something useful.</h2>
        <a className="contact-email" href="mailto:yuyou.chen@usc.edu">yuyou.chen@usc.edu <ArrowUpRight aria-hidden="true" /></a>
        <div className="social-links">
          <a href="https://github.com/ryanyychen" target="_blank" rel="noopener noreferrer"><Github size={18} aria-hidden="true" /> GitHub <ArrowUpRight size={13} aria-hidden="true" /></a>
          <a href="https://linkedin.com/in/yuyouchen/" target="_blank" rel="noopener noreferrer"><Linkedin size={18} aria-hidden="true" /> LinkedIn <ArrowUpRight size={13} aria-hidden="true" /></a>
          <button onClick={onResumeClick}><FileText size={18} aria-hidden="true" /> Resume <ArrowUpRight size={13} aria-hidden="true" /></button>
          <a href="https://instagram.com/ryanyychen" target="_blank" rel="noopener noreferrer"><Instagram size={18} aria-hidden="true" /> Instagram <ArrowUpRight size={13} aria-hidden="true" /></a>
        </div>
        <a className="secondary-email" href="mailto:ryan.yychen@gmail.com">Or reach me at ryan.yychen@gmail.com <ArrowUpRight size={13} aria-hidden="true" /></a>
      </div>
      <div className="contact-shapes" aria-hidden="true"><i /><i /></div>
    </section>
  );
}
