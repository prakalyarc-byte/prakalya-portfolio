'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { ArrowUpRight, Search, CodeXml as Github, FlaskConical } from 'lucide-react';
import { projects, techName, technologies, sourceUrl } from '@/content/projects';
import { useInterest } from './providers';
import { InterestPicker } from './interest-picker';
import { TransitionLink } from './motion-system';

export function ProjectList({ archive = false }: { archive?: boolean }) {
  const { interest } = useInterest();
  const [query, setQuery] = useState('');
  const [technology, setTechnology] = useState('');
  const matching = projects
    .filter(
      (p) =>
        `${p.name} ${p.summary} ${Object.keys(p.technologies).map(techName).join(' ')}`
          .toLowerCase()
          .includes(query.toLowerCase()) &&
        (!technology || technology in p.technologies),
    )
    .sort(
      (a, b) => Number(b.disciplines.includes(interest)) - Number(a.disciplines.includes(interest)),
    );
  return (
    <>
      <InterestPicker />
      {archive && (
        <div className="archive-search">
          <label className="search-input">
            <Search size={18} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search the work…"
              aria-label="Search projects"
              maxLength={120}
            />
          </label>
          <label className="select-label">
            Technology
            <select
              value={technology}
              onChange={(e) => setTechnology(e.target.value)}
              aria-label="Filter projects by technology"
            >
              <option value="">All technologies</option>
              {technologies.map((t) => (
                <option value={t.id} key={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          </label>
        </div>
      )}
      <div className="project-grid exhibition-projects">
        {matching.map((p, i) => {
          const relevant = interest === 'All work' || p.disciplines.includes(interest);
          const mode =
            p.id === 'eco-loop-building-agents'
              ? 'RECORDED SIMULATION'
              : p.id === 'aarta'
                ? 'SIMULATED RESEARCH'
                : p.id === 'pcos-detection'
                  ? 'ACADEMIC APPLICATION'
                  : 'FULL-STACK APPLICATION';
          return (
            <article
              className={`project-feature ${relevant ? '' : 'project-muted'}`}
              key={p.id}
              data-project={p.id}
              style={
                {
                  '--project-accent': p.accent,
                  '--project-background': p.background,
                } as React.CSSProperties
              }
              data-reveal
            >
              <TransitionLink
                className={`project-visual visual-${p.id}`}
                href={`/work/${p.id}`}
                style={{ viewTransitionName: `project-${p.id}` }}
              >
                <span className="sr-only">Explore {p.name}. </span>
                <span className="project-image-label">{mode}</span>
                <div className={`screenshot-stage ${p.id}-stage`}>
                  <Image
                    src={p.screenshots[0].src}
                    alt={p.screenshots[0].alt}
                    width={1440}
                    height={1080}
                    sizes="(max-width: 700px) 100vw, (max-width:1100px) 80vw, 60vw"
                  />
                  {p.id === 'campus-marketplace' && (
                    <Image
                      src="/images/campus-mobile.webp"
                      alt="Genuine Campus Marketplace mobile interface"
                      width={390}
                      height={844}
                      sizes="180px"
                      className="project-mobile-image"
                    />
                  )}
                </div>
                <span className="project-image-caption">
                  Genuine project interface{' '}
                  <span>
                    0{projects.indexOf(p) + 1} / {p.year}
                  </span>
                </span>
                <span className="project-open">
                  <ArrowUpRight size={23} />
                </span>
              </TransitionLink>
              <div className="project-heading">
                <span className="eyebrow">
                  0{i + 1} / {p.category}
                </span>
                {interest !== 'All work' && relevant && (
                  <span className="relevant-label">Matches your lens</span>
                )}
                <TransitionLink href={`/work/${p.id}`}>
                  <h3>
                    {p.name}
                    <ArrowUpRight size={24} />
                  </h3>
                </TransitionLink>
                <p className="project-short">{p.short}</p>
                <p>{p.summary}</p>
                <div className="project-outcome">
                  {p.metrics.slice(0, 1).map((m) => (
                    <a href={sourceUrl(p, m.source)} target="_blank" rel="noreferrer" key={m.label}>
                      <strong>{m.value}</strong>
                      <span>
                        {m.label}
                        <small>{m.context}</small>
                      </span>
                      <ArrowUpRight size={15} />
                    </a>
                  ))}
                </div>
                <p className="project-qualification">
                  {p.id === 'eco-loop-building-agents'
                    ? 'One recorded week; comfort compliance fell and the comfort-budget flag failed.'
                    : p.id === 'aarta'
                      ? 'Educational fixtures. No real-world effectiveness claim.'
                      : p.id === 'pcos-detection'
                        ? 'Supplied holdout, with leakage limitations. No clinical validation.'
                        : 'Repository implementation, including authentication and ownership checks.'}
                </p>
                <div className="project-tech">
                  {Object.keys(p.technologies).slice(0, 5).map(techName).join(' / ')}
                </div>
                <div className="project-links">
                  <TransitionLink className="text-link" href={`/work/${p.id}`}>
                    View case study <ArrowUpRight size={16} />
                  </TransitionLink>
                  <a
                    className="project-repository"
                    href={`https://github.com/prakalyarc-byte/${p.repo}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Github size={16} /> Repository
                  </a>
                  <Link className="project-demo" href={`/explore?project=${p.id}#exhibit`}>
                    <FlaskConical size={16} /> Try demo
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      {!matching.length && (
        <p className="empty-state">
          No projects match those filters.{' '}
          <button
            className="text-link"
            onClick={() => {
              setQuery('');
              setTechnology('');
            }}
          >
            Reset search
          </button>
        </p>
      )}
      <p className="small-note">
        {archive ? 'Complete reviewed archive: four public projects. ' : ''}
        {interest !== 'All work'
          ? 'Your lens highlights related work; all matching projects remain visible. '
          : ''}
        Technology relationships are backed by source evidence.{' '}
        <Link href="/connections">Explore the connections ↗</Link>
      </p>
    </>
  );
}
