'use client';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { projects, techName } from '@/content/projects';
import { resumeProjects, resumeDocument } from '@/content/profile';
import { InterestPicker } from './interest-picker';
import { useInterest } from './providers';
export function RecruiterProjects() {
  const { interest } = useInterest();
  const ordered = [...projects].sort(
    (a, b) => Number(b.disciplines.includes(interest)) - Number(a.disciplines.includes(interest)),
  );
  return (
    <>
      <InterestPicker />
      <div className="recruiter-projects">
        {ordered.map((p) => (
          <article
            key={p.id}
            data-project={p.id}
            className={
              interest === 'All work' || p.disciplines.includes(interest)
                ? 'recruiter-project relevant'
                : 'recruiter-project'
            }
            style={{ '--project-accent': p.accent } as React.CSSProperties}
          >
            <span className="eyebrow">{p.category}</span>
            <h3>{p.name}</h3>
            <p className="small-note">Résumé project period · {resumeProjects[p.id].period}</p>
            <p>{p.summary}</p>
            <ul className="recruiter-outcomes">
              {p.metrics.slice(0, 2).map((m) => (
                <li key={m.label}>
                  <strong>{m.value}</strong> {m.label}
                  <span>{m.context}</span>
                </li>
              ))}
            </ul>
            <p className="recruiter-tech">
              {Object.keys(p.technologies).map(techName).join(' · ')}
            </p>
            <p className="small-note">
              {p.id === 'eco-loop-building-agents'
                ? 'Recorded comfort compliance fell from 99.24% to 98.03%; the comfort-budget flag failed.'
                : p.id === 'aarta'
                  ? 'Simulated scenarios only; the fixture known-negative indicator rate is 100%.'
                  : p.id === 'pcos-detection'
                    ? 'Supplied holdout; pre-split leakage limitations and no clinical validation.'
                    : 'Repository implementation; no claim of hosted marketplace operations.'}
            </p>
            <div className="personal-links">
              <Link className="text-link" href={`/work/${p.id}`}>
                Case study <ArrowUpRight size={15} />
              </Link>
              <a
                className="text-link"
                href={`https://github.com/prakalyarc-byte/${p.repo}`}
                target="_blank"
                rel="noreferrer"
              >
                Repository <ArrowUpRight size={15} />
              </a>
            </div>
          </article>
        ))}
      </div>
      <p className="small-note">
        Your selected lens puts related projects first. Every project remains available. Project
        periods follow the <a href={resumeDocument.href}>updated résumé</a>.
      </p>
    </>
  );
}
