import Image from 'next/image';
import { ArrowUpRight, ChevronDown, Github } from 'lucide-react';
import { prefix } from '@/app/prefix';
import { contentId } from '@/app/content-id';

type Project = { image: string; title: string; date: string; description: string; link: string; tags: string[] };
const summaries: Record<string, string> = {
  'RL Autonomous Vehicle': 'A reinforcement-learning-based autonomous driving system in a custom intersection simulator.',
  'Personal TA': 'A personalized tutoring assistant with retrieval-augmented generation and Gemini.',
  'HKN Membership Portal': 'A membership platform for IEEE HKN with member management, events, and internal tools.',
};

function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  return (
    <article id={contentId('project', project.title)} className={`project-card${featured ? ' project-featured' : ''}`}>
      <a className="project-image-link" href={project.link} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} repository`}>
        <Image src={`${prefix}${project.image}`} alt={`${project.title} preview`} width={900} height={600} className="project-image" unoptimized />
        <span className="project-image-arrow" aria-hidden="true"><ArrowUpRight size={20} /></span>
      </a>
      <div className="project-copy">
        <h3><a href={project.link} target="_blank" rel="noopener noreferrer">{project.title}<ArrowUpRight size={20} aria-hidden="true" /></a></h3>
        <div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
        <p>{summaries[project.title] || project.description}</p>
        <details className="project-details"><summary>Project notes <span aria-hidden="true">+</span></summary><p>{project.description}</p><small>{project.date}</small></details>
      </div>
    </article>
  );
}

export default function Projects({ projects = [] }: { projects?: Project[] }) {
  return (
    <section id="work" className="work-section section-block" aria-labelledby="work-title">
      <p className="eyebrow">01 / SELECTED WORK</p>
      <h2 id="work-title" className="section-title">A few things I’ve built.</h2>
      <div className="project-grid">
        {projects.slice(0, 3).map((project, index) => <ProjectCard key={project.title} project={project} featured={index === 0} />)}
      </div>
      {projects.length > 3 && (
        <details className="more-projects">
          <summary>
            <span className="more-projects-copy">
              <span className="more-projects-heading">More experiments <span className="project-count">{projects.length - 3} projects</span></span>
              <span className="more-projects-preview">{projects.slice(3).map(project => project.title).join(' · ')}</span>
            </span>
            <span className="more-projects-action"><span className="when-closed">View projects</span><span className="when-open">Hide projects</span><ChevronDown size={20} aria-hidden="true" /></span>
          </summary>
          <div className="extra-project-grid">{projects.slice(3).map(project => <ProjectCard key={project.title} project={project} />)}</div>
        </details>
      )}
      <a className="text-link github-link" href="https://github.com/ryanyychen" target="_blank" rel="noopener noreferrer"><Github size={17} aria-hidden="true" /> More on GitHub <ArrowUpRight size={16} aria-hidden="true" /></a>
    </section>
  );
}
