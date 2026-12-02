'use client';

import Image from 'next/image';
import React from 'react';

import { prefix } from '@/app/prefix';

const skills = [
    { name: 'GCP', image: '/skills/gcp.svg' },
    { name: 'Kubernetes', image: '/skills/k8s.svg' },
    { name: 'ArgoCD', image: '/skills/argocd.svg' },
    { name: 'Terraform', image: '/skills/terraform.svg' },
    { name: 'JavaScript', image: '/skills/js.svg' },
    { name: 'TypeScript', image: '/skills/ts.svg' },
    { name: 'React', image: '/skills/react.svg' },
    { name: 'Next.js', image: '/skills/nextjs.svg' },
    { name: 'TailwindCSS', image: '/skills/tailwind.svg' },
    { name: 'Python', image: '/skills/python.svg' },
    { name: 'Java', image: '/skills/java.svg' },
    { name: 'C/C++', image: '/skills/c.svg' },
    { name: 'PyTorch', image: '/skills/pytorch.svg' },
];

type Skill = (typeof skills)[number];

const SkillIcon = ({ skill }: { skill: Skill }) => (
    <li className="skill-cell" tabIndex={0}>
        <div className="skill-face">
            <Image
                src={`${prefix}${skill.image}`}
                alt=""
                width={48}
                height={48}
                unoptimized
                className="skill-icon"
            />
            <span className="skill-name">{skill.name}</span>
        </div>
    </li>
);

const Skills: React.FC = () => (
    <section id="skills" className="section-block skills-section" aria-labelledby="skills-title">
        <p className="eyebrow">03 / TOOLKIT</p>
        <h2 id="skills-title" className="section-title">Tools I build with.</h2>
        <div className="toolkit-layout">
        <p className="toolkit-intro">From infrastructure<br />to interfaces.<span>A few things in my toolbox.</span></p>
        <ul className="skills-honeycomb" aria-label="Technical skills">
            {skills.map((skill) => <SkillIcon key={skill.name} skill={skill} />)}
        </ul>
        </div>
    </section>
);

export default Skills;
