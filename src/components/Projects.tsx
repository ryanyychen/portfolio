import Image from 'next/image';
import { ArrowUpRight, ChevronDown, Github } from 'lucide-react';
import { prefix } from '@/app/prefix';
import { contentId } from '@/app/content-id';

type Project = { pinned?: boolean; deployedOnServer?: boolean; image: string; imageFit?: string; title: string; date: string; description: string; link: string; siteLink?: string; siteLabel?: string; tags: string[] };
const summaries: Record<string, string> = {
  'Card Wallet': 'A private credit card tracker with PDF statement imports, spending summaries, and benefits tracking. Explore the public demo with sample data.',
  'Mahjong Tracker': 'A game-night companion for tracking mahjong results, rankings, trends, and settlements with friends.',
  'RangeLab — Poker GTO Trainer': 'A poker practice app with six-handed simulated play, preflop chart drills, and solved heads-up studies with decision feedback.',
  'K3s App Platform': 'An OVH-hosted K3s platform for my apps, with Terraform bootstrap, Argo CD deployments, and Cloudflare Tunnel routing.',
  'RL Autonomous Vehicle': 'A reinforcement-learning-based autonomous driving system in a custom intersection simulator.',
  'Personal TA': 'A personalized tutoring assistant with retrieval-augmented generation and Gemini.',
  'HKN Membership Portal': 'A membership platform for IEEE HKN with member management, events, and internal tools.',
};

function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  const previewLink = project.siteLink || project.link;
  const siteLabel = project.siteLabel || 'View live site';
  const previewLabel = project.siteLink ? (project.siteLabel || 'Open live site') : 'View on GitHub';

  return (
    <article id={contentId('project', project.title)} className={`project-card${featured ? ' project-featured' : ''}`}>
      <a className={`project-image-link${project.imageFit === 'contain' ? ' project-image-contain' : ''}`} href={previewLink} target="_blank" rel="noopener noreferrer" aria-label={`${previewLabel}: ${project.title} (opens in a new tab)`}>
        <Image src={`${prefix}${project.image}`} alt={`${project.title} preview`} width={900} height={600} className="project-image" unoptimized />
        <span className="project-image-destination" aria-hidden="true">{previewLabel}<ArrowUpRight size={14} /></span>
      </a>
      <div className="project-copy">
        <h3>{project.title}</h3>
        <div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
        <p>{summaries[project.title] || project.description}</p>
        <div className="project-actions">
          {project.siteLink && <a className="project-action project-action-primary" href={project.siteLink} target="_blank" rel="noopener noreferrer" aria-label={`${siteLabel}: ${project.title} (opens in a new tab)`}>{siteLabel} <ArrowUpRight size={14} aria-hidden="true" /></a>}
          <a className={`project-action${project.siteLink ? '' : ' project-action-primary'}`} href={project.link} target="_blank" rel="noopener noreferrer" aria-label={`View code on GitHub: ${project.title} (opens in a new tab)`}><Github size={14} aria-hidden="true" />View code on GitHub <ArrowUpRight size={14} aria-hidden="true" /></a>
        </div>
        <details className="project-details"><summary>Project notes <span aria-hidden="true">+</span></summary><p>{project.description}</p><small>{project.date}</small></details>
      </div>
    </article>
  );
}

export default function Projects({ projects = [] }: { projects?: Project[] }) {
  const priority = (project: Project) => project.pinned ? 0 : project.deployedOnServer ? 1 : 2;
  const orderedProjects = [...projects].sort((a, b) => priority(a) - priority(b));
  return (
    <section id="work" className="work-section section-block" aria-labelledby="work-title">
      <p className="eyebrow">01 / SELECTED WORK</p>
      <h2 id="work-title" className="section-title">A few things I’ve built.</h2>
      <div className="project-grid">
        {orderedProjects.slice(0, 3).map(project => <ProjectCard key={project.title} project={project} featured={project.pinned} />)}
      </div>
      {projects.length > 3 && (
        <details className="more-projects">
          <summary>
            <span className="more-projects-copy">
              <span className="more-projects-heading">More experiments <span className="project-count">{projects.length - 3} projects</span></span>
              <span className="more-projects-preview">{orderedProjects.slice(3).map(project => project.title).join(' · ')}</span>
            </span>
            <span className="more-projects-action"><span className="when-closed">View projects</span><span className="when-open">Hide projects</span><ChevronDown size={20} aria-hidden="true" /></span>
          </summary>
          <div className="extra-project-grid">{orderedProjects.slice(3).map(project => <ProjectCard key={project.title} project={project} />)}</div>
        </details>
      )}
      <a className="text-link github-link" href="https://github.com/ryanyychen" target="_blank" rel="noopener noreferrer"><Github size={17} aria-hidden="true" /> More on GitHub <ArrowUpRight size={16} aria-hidden="true" /></a>
    </section>
  );
}
