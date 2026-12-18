import { GraduationCap, MapPin } from 'lucide-react';

export default function Education() {
  return (
    <section id="about" className="section-block about-section" aria-labelledby="about-title">
      <p className="eyebrow">04 / ABOUT</p>
      <h2 id="about-title" className="section-title">Curious by default.</h2>
      <div className="about-grid">
        <div className="about-copy">
          <p>I enjoy tinkering with new technology and turning ideas into useful software. From infrastructure to interfaces, I like understanding how things work—and making them work better.</p>
          <span className="location"><MapPin size={16} aria-hidden="true" /> Los Angeles, CA</span>
        </div>
        <div className="education-list">
          <div className="education-card"><GraduationCap size={26} strokeWidth={1.5} aria-hidden="true" /><div><h3>University of Southern California</h3><p>M.S. Computer Science</p><p>Expected May 2027</p></div></div>
          <div className="education-card"><GraduationCap size={26} strokeWidth={1.5} aria-hidden="true" /><div><h3>UC San Diego</h3><p>B.S. Mathematics–Computer Science</p></div></div>
        </div>
      </div>
    </section>
  );
}
