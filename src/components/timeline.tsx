'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { projects, disciplines } from '@/content/projects';
import type { Discipline } from '@/lib/types';

const milestones = [
  {
    date: '2024-05',
    label: 'May 2024',
    kind: 'RÉSUMÉ-REPORTED CERTIFICATE',
    title: 'A foundation in cybersecurity.',
    text: 'Cybersecurity Professional Certificate — Cognizance’24, IIT Roorkee.',
    project: '',
    disciplines: ['Cybersecurity'],
    source: '/Prakalya-K-R-Resume.pdf',
  },
  {
    date: '2025-06',
    label: 'June 2025',
    kind: 'RÉSUMÉ-REPORTED INTERNSHIP',
    title: 'Building for a working team.',
    text: 'Web Development Intern at Bull Machines Pvt. Ltd. Contributed to an Employee Task Management Dashboard using HTML, CSS, JavaScript, PHP, Apache and MySQL.',
    project: '',
    disciplines: ['Full-stack engineering', 'Software engineering'],
    source: '/Prakalya-K-R-Resume.pdf',
  },
  ...projects.map((p) => ({
    date: p.published,
    label: new Date(`${p.published}T00:00:00Z`).toLocaleDateString('en-GB', {
      timeZone: 'UTC',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }),
    kind: 'PUBLIC REPOSITORY CREATED',
    title: p.name,
    text: `${p.summary} This date marks public repository creation, not the beginning of development.`,
    project: p.id,
    disciplines: p.disciplines as string[],
    source: `https://github.com/prakalyarc-byte/${p.repo}`,
  })),
  {
    date: '2027-05',
    label: 'May 2027',
    kind: 'EXPECTED ACADEMIC MILESTONE',
    title: 'The next chapter.',
    text: 'Expected B.Tech graduation from SASTRA Deemed to be University, specializing in Cybersecurity and Blockchain Technology.',
    project: '',
    disciplines: [],
    source: '/Prakalya-K-R-Resume.pdf',
  },
];
export function Timeline() {
  const [project, setProject] = useState('');
  const [year, setYear] = useState('');
  const [discipline, setDiscipline] = useState<Discipline>('All work');
  const visible = milestones.filter(
    (m) =>
      (!project || m.project === project) &&
      (!year || m.date.startsWith(year)) &&
      (discipline === 'All work' || m.disciplines.includes(discipline)),
  );
  return (
    <>
      <div className="timeline-controls">
        <label className="select-label">
          Project
          <select aria-label="Project" value={project} onChange={(e) => setProject(e.target.value)}>
            <option value="">All milestones</option>
            {projects.map((p) => (
              <option value={p.id} key={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </label>
        <label className="select-label">
          Year
          <select aria-label="Year" value={year} onChange={(e) => setYear(e.target.value)}>
            <option value="">All years</option>
            {['2024', '2025', '2026', '2027'].map((y) => (
              <option key={y}>{y}</option>
            ))}
          </select>
        </label>
        <label className="select-label">
          Discipline
          <select
            aria-label="Discipline"
            value={discipline}
            onChange={(e) => setDiscipline(e.target.value as Discipline)}
          >
            {disciplines.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="timeline-list">
        {visible.map((m) => (
          <article key={m.title} className="timeline-entry">
            <div className="timeline-date">
              <time dateTime={m.date}>{m.label}</time>
              <span>{m.kind}</span>
            </div>
            <div>
              <h2>{m.title}</h2>
              <p>{m.text}</p>
              <a
                className="source-link"
                href={m.source}
                target={m.source.startsWith('https:') ? '_blank' : undefined}
                rel="noreferrer"
              >
                {m.project ? 'Public repository' : 'Supplied résumé'}
                <ArrowUpRight size={12} />
              </a>
              {m.project && (
                <Link
                  href={`/work/${m.project}`}
                  className="source-link"
                  style={{ marginLeft: 20 }}
                >
                  Case study
                  <ArrowUpRight size={12} />
                </Link>
              )}
            </div>
          </article>
        ))}
      </div>
      {!visible.length && (
        <p className="empty-state">
          No verified milestones match these filters.{' '}
          <button
            className="text-link"
            onClick={() => {
              setProject('');
              setYear('');
              setDiscipline('All work');
            }}
          >
            Reset filters
          </button>
        </p>
      )}
      <p className="small-note">
        Only supported milestones appear here. The current graph describes reviewed implementation
        snapshots; older graph states and historical screenshots have not been reconstructed.
      </p>
    </>
  );
}
