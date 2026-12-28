'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { ArrowUpRight, Search } from 'lucide-react';
import { projects, techName, technologies } from '@/content/projects';
import { useInterest } from './providers';
import { ProjectArt } from './project-art';
import { InterestPicker } from './interest-picker';

export function ProjectList({ archive = false }: { archive?: boolean }) {
  const { interest } = useInterest();
  const [query, setQuery] = useState('');
  const [technology, setTechnology] = useState('');
  const matching = projects.filter(
    (p) =>
      `${p.name} ${p.summary} ${Object.keys(p.technologies).map(techName).join(' ')}`
        .toLowerCase()
        .includes(query.toLowerCase()) &&
      (!technology || technology in p.technologies),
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
      <div className="project-grid">
        {matching.map((p, i) => {
          const relevant = interest === 'All work' || p.disciplines.includes(interest);
          return (
            <article
              className={`project-feature ${relevant ? '' : 'project-muted'}`}
              key={p.id}
              data-project={p.id}
            >
              <Link className="project-visual" href={`/work/${p.id}`}>
                <span className="sr-only">Explore {p.name}. </span>
                {p.id === 'campus-marketplace' ? (
                  <div className="screenshot-stage campus-stage">
                    <Image
                      src={p.screenshots[0].src}
                      alt={p.screenshots[0].alt}
                      width={1400}
                      height={1000}
                      sizes="(max-width: 700px) 100vw, 50vw"
                    />
                  </div>
                ) : p.id === 'aarta' ? (
                  <div className="screenshot-stage aarta-stage">
                    <Image
                      src={p.screenshots[0].src}
                      alt={p.screenshots[0].alt}
                      width={1400}
                      height={1000}
                      sizes="(max-width: 700px) 100vw, 50vw"
                    />
                    <span className="image-note">EDUCATIONAL RESEARCH / SIMULATED SCENARIO</span>
                  </div>
                ) : (
                  <ProjectArt project={p} />
                )}
                <span className="project-open">
                  <ArrowUpRight size={23} />
                </span>
              </Link>
              <div className="project-heading">
                <span className="eyebrow">
                  0{i + 1} / {p.category}
                </span>
                {interest !== 'All work' && relevant && (
                  <span className="relevant-label">Matches your lens</span>
                )}
                <Link href={`/work/${p.id}`}>
                  <h3>
                    {p.name}
                    <ArrowUpRight size={24} />
                  </h3>
                </Link>
                <p>{p.summary}</p>
                <div className="project-tech">
                  {Object.keys(p.technologies).slice(0, 4).map(techName).join(' / ')}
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
