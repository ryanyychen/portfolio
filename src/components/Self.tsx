'use client';

import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Layers3, BrainCircuit, Code2, ChevronRight, RotateCcw } from 'lucide-react';
import Signature from './Signature';

const interests = [
  {
    icon: Layers3, title: 'Infrastructure', number: '01',
    description: 'Building dependable paths from code to production with GCP, Kubernetes, Terraform, and GitOps.',
    links: [
      { label: 'Developer infrastructure at Dematic', href: '#experience-dematic' },
      { label: 'Explore my K3s App Platform', href: '#project-k3s-app-platform' },
    ],
  },
  {
    icon: BrainCircuit, title: 'AI & machine learning', number: '02',
    description: 'Exploring how machines learn, reason, and help people—from autonomous driving to personalized tutoring.',
    links: [
      { label: 'RL Autonomous Vehicle', href: '#project-rl-autonomous-vehicle' },
      { label: 'Personal TA', href: '#project-personal-ta' },
      { label: 'Wildfire research at FORTIS Lab', href: '#experience-fortis-lab-at-usc' },
    ],
  },
  {
    icon: Code2, title: 'Full-stack development', number: '03',
    description: 'Turning ideas into complete applications, connecting thoughtful interfaces with useful tools and dependable backends.',
    links: [
      { label: 'HKN Membership Portal', href: '#project-hkn-membership-portal' },
      { label: 'Leading the IEEE HKN engineering team', href: '#experience-ieee-hkn-honors-society-at-uc-san-diego' },
    ],
  },
];

export default function Self() {
  const [signatureVersion, setSignatureVersion] = useState(0);
  const [openInterest, setOpenInterest] = useState<string | null>(null);
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow hero-eyebrow">YU YOU / UU</p>
        <h1 id="hero-title">Yu You Chen.</h1>
        <p className="hero-headline">Thoughtful software.<br />Useful ideas.</p>
        <p className="hero-intro">Software engineer &amp; USC computer science graduate student. Exploring AI, infrastructure, and thoughtful software.</p>
        <p className="hero-alias">Also known as Ryan Chen.</p>
        <div className="hero-actions">
          <a className="button button-lavender" href="#work">Explore my work <ArrowDownRight size={18} aria-hidden="true" /></a>
          <a className="button button-yellow" href="#contact">Get in touch <ArrowUpRight size={18} aria-hidden="true" /></a>
        </div>
      </div>
      <div className="hero-aside">
        <span className="code-flourish" aria-hidden="true">{'\\ /'}</span>
        <div className="interest-window">
          <div className="window-bar" aria-hidden="true"><i /><i /><i /><span>interests.ts</span></div>
          {interests.map(({ icon: Icon, title, number, description, links }) => (
            <div key={number} className="interest-item" data-interest={number}>
              <button
                type="button"
                id={`interest-trigger-${number}`}
                className="interest-row"
                aria-expanded={openInterest === number}
                aria-controls={`interest-panel-${number}`}
                onClick={() => setOpenInterest(current => current === number ? null : number)}
              >
                <Icon size={23} strokeWidth={1.6} aria-hidden="true" />
                <span><small>{number} /</small> {title}</span><ChevronRight size={16} aria-hidden="true" />
              </button>
              <div
                id={`interest-panel-${number}`}
                className="interest-panel"
                role="region"
                aria-labelledby={`interest-trigger-${number}`}
                hidden={openInterest !== number}
              >
                <p>{description}</p>
                <ul>{links.map(link => (
                  <li key={link.href}><a href={link.href} onClick={() => {
                    const target = document.getElementById(link.href.slice(1));
                    if (target instanceof HTMLDetailsElement) target.open = true;
                  }}>{link.label}<ArrowDownRight size={14} aria-hidden="true" /></a></li>
                ))}</ul>
              </div>
            </div>
          ))}
          <p className="window-note"><span aria-hidden="true">↳</span> always curious, always building</p>
        </div>
        <button
          type="button"
          className="hero-signature"
          onClick={() => setSignatureVersion(version => version + 1)}
          aria-label="Replay handwritten signature animation"
          title="Replay signature"
        >
          <Signature key={signatureVersion} />
          <RotateCcw className="signature-replay" size={16} aria-hidden="true" />
        </button>
      </div>
      <div className="hero-shapes" aria-hidden="true"><i /><i /><i /></div>
    </section>
  );
}
