import { Plus } from 'lucide-react';
import { contentId } from '@/app/content-id';

type Experience = { position: string; company: string; start: string; end: string; description: string };
const impacts = [
  'GitOps workflows & developer infrastructure',
  'Machine learning for wildfire prediction',
  'Led an eight-person engineering team',
  'Legal document pipelines & LLM tools',
  'Advanced data structures',
];
function years(start: string, end: string) {
  const first = start.slice(-4), last = end.slice(-4);
  return first === last ? first : `${first}–${last.slice(-2)}`;
}

export default function Experience({ experiences = [] }: { experiences?: Experience[] }) {
  return (
    <section id="experience" className="section-block experience-section" aria-labelledby="experience-title">
      <p className="eyebrow">02 / EXPERIENCE</p>
      <h2 id="experience-title" className="section-title">Where I’ve contributed.</h2>
      <div className="experience-list">
        {experiences.map((experience, index) => (
          <details id={contentId('experience', experience.company)} key={`${experience.company}-${experience.start}`} className="experience-row">
            <summary>
              <span className="experience-date"><span className="timeline-dot" aria-hidden="true" /><span className="year-badge">{years(experience.start, experience.end)}</span></span>
              <span className="experience-role"><strong>{experience.position}</strong><span>{experience.company}</span></span>
              <span className="experience-impact">{impacts[index] || experience.description}</span>
              <Plus className="details-plus" size={16} aria-hidden="true" />
            </summary>
            <div className="experience-description"><p className="experience-period">{experience.start} — {experience.end}</p><p>{experience.description}</p></div>
          </details>
        ))}
      </div>
    </section>
  );
}
