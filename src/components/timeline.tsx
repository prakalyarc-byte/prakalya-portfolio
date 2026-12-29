'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { projects, disciplines, profile } from '@/content/projects';
import { resumeDocument, resumeProjects } from '@/content/profile';
import type { Discipline } from '@/lib/types';

const milestones = [
  {
    date: '2024-05',
    label: 'May 2024',
    kind: 'PROFESSIONAL CERTIFICATION',
    title: 'A foundation in cybersecurity.',
    text: 'Cybersecurity Professional Certificate — Cognizance’24, IIT Roorkee.',
    project: '',
    disciplines: ['Cybersecurity'],
    source: resumeDocument.href,
  },
  {
    date: '2025-06',
    label: 'June 2025',
    kind: 'WEB DEVELOPMENT INTERNSHIP',
    title: 'Building for a working team.',
    text: 'Web Development Intern at Bull Machines Pvt. Ltd. Contributed to an Employee Task Management Dashboard using HTML, CSS, JavaScript, PHP, Apache and MySQL.',
    project: '',
    disciplines: ['Full-stack engineering', 'Software engineering'],
    source: resumeDocument.href,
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
    text: `Expected B.Tech graduation from ${profile.university}, specializing in ${profile.specialization}.`,
    project: '',
    disciplines: [],
    source: resumeDocument.href,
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
      <nav className="timeline-year-nav" aria-label="Explore milestones by year">
        {['2024', '2025', '2026', '2027'].map((value) => (
          <button
            key={value}
            aria-pressed={year === value}
            onClick={() => setYear(year === value ? '' : value)}
          >
            {value}
            <span>
              {value === '2027'
                ? 'Expected graduation'
                : value === '2026'
                  ? 'Public projects'
                  : value === '2025'
                    ? 'Internship'
                    : 'Certification'}
            </span>
          </button>
        ))}
      </nav>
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
          <article
            key={m.title}
            className="timeline-entry"
            id={`milestone-${m.date}-${m.project || 'profile'}`}
            data-reveal
          >
            <div className="timeline-date">
              <time dateTime={m.date}>{m.label}</time>
              <span>{m.kind}</span>
            </div>
            <div>
              <h2>{m.title}</h2>
              <p>{m.text}</p>
              {m.project && (
                <p className="small-note">
                  Résumé development period ·{' '}
                  {resumeProjects[m.project as keyof typeof resumeProjects].period}.{' '}
                  <a href={resumeDocument.href}>Updated résumé ↗</a>
                </p>
              )}
              <details className="milestone-detail">
                <summary>Explore this milestone</summary>
                {m.project ? (
                  <>
                    <p>
                      Explore the current reviewed implementation and its technical evidence. These
                      technologies are not assigned historical start dates.
                    </p>
                    <div className="milestone-skills">
                      {Object.keys(projects.find((p) => p.id === m.project)!.technologies)
                        .slice(0, 5)
                        .map((technology) => (
                          <Link href="/connections" key={technology}>
                            {technology}
                          </Link>
                        ))}
                    </div>
                    <Link className="text-link" href={`/work/${m.project}`}>
                      Read the engineering story <ArrowUpRight size={15} />
                    </Link>
                  </>
                ) : (
                  <p>
                    {m.date === '2025-06'
                      ? 'The web development internship involved responsive interfaces, task recording, status tracking, MySQL operations and Apache deployment.'
                      : m.date === '2027-05'
                        ? 'Expected academic milestone, rather than a completed qualification. My focus is Computer Science and Engineering with Cybersecurity and Blockchain Technology.'
                        : 'Professional certificate recorded in my public résumé. It is presented separately from the source-backed project graph.'}
                  </p>
                )}
              </details>
              <a
                className="source-link"
                href={m.source}
                target={m.source.startsWith('https:') ? '_blank' : undefined}
                rel="noreferrer"
              >
                {m.project ? 'Public repository' : 'Public résumé'}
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
