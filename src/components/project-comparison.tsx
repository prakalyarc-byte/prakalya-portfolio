'use client';
import { useState } from 'react';
import Link from 'next/link';
import { projects, techName, sourceUrl } from '@/content/projects';
import { comparisonDimensions, sharedTechnologies } from '@/content/comparison';
import { matchingProjects } from '@/lib/graph';
import { useInterest } from './providers';
import { InterestPicker } from './interest-picker';

export function ProjectComparison() {
  const [ids, setIds] = useState<string[]>(projects.map((p) => p.id));
  const [lens, setLens] = useState('all');
  const { interest } = useInterest();
  const selected = projects.filter((p) => ids.includes(p.id));
  const shared = sharedTechnologies(ids);
  const dimensions = comparisonDimensions.filter((d) => {
    const count = selected.filter((p) => d.read(p)).length;
    return lens === 'shared'
      ? count === selected.length && count > 1
      : lens === 'distinct'
        ? count === 1
        : true;
  });
  return (
    <div className="project-comparison">
      <fieldset className="comparison-picks">
        <legend>Select projects to compare</legend>
        {projects.map((p) => (
          <label key={p.id} style={{ '--project-accent': p.accent } as React.CSSProperties}>
            <input
              type="checkbox"
              checked={ids.includes(p.id)}
              onChange={() =>
                setIds((old) =>
                  old.includes(p.id) ? old.filter((x) => x !== p.id) : [...old, p.id],
                )
              }
            />
            <span>{p.name}</span>
          </label>
        ))}
      </fieldset>
      <details className="comparison-role">
        <summary>Personalize by engineering role</summary>
        <InterestPicker />
        <button
          className="button button-secondary"
          onClick={() => setIds(matchingProjects(interest).map((p) => p.id))}
        >
          Compare projects for this role
        </button>
      </details>
      <div className="comparison-lenses" role="group" aria-label="Comparison lens">
        {[
          ['all', 'All dimensions'],
          ['shared', 'Shared capabilities'],
          ['distinct', 'Distinct capabilities'],
        ].map(([id, label]) => (
          <button key={id} aria-pressed={lens === id} onClick={() => setLens(id)}>
            {label}
          </button>
        ))}
        <button
          onClick={() => {
            setIds(projects.map((p) => p.id));
            setLens('all');
          }}
        >
          Reset comparison
        </button>
      </div>
      <div className="comparison-summary" aria-live="polite">
        <span className="eyebrow">THE COMMON THREAD</span>
        <p>
          {selected.length < 2
            ? 'Select at least two projects to reveal their shared technologies.'
            : shared.length
              ? shared.map((t) => t.name).join(' · ')
              : 'This selection has no single reviewed technology shared by every project.'}
        </p>
        <span className="small-note">
          Shared means present in every selected project. Distinct means evidenced in one selected
          project. These are relationships, without skill scores.
        </span>
      </div>
      {selected.length > 0 ? (
        <div
          className="comparison-scroll"
          tabIndex={0}
          role="region"
          aria-label="Project comparison table, scroll horizontally for more projects"
        >
          <table className="comparison-table">
            <caption>
              Verified engineering dimensions · {selected.length} selected projects. Each populated
              cell links to implementation evidence. “Not evidenced” describes this reviewed
              snapshot.
            </caption>
            <thead>
              <tr>
                <th scope="col">Engineering dimension</th>
                {selected.map((p) => (
                  <th
                    scope="col"
                    key={p.id}
                    style={{ '--project-accent': p.accent } as React.CSSProperties}
                  >
                    <i />
                    {p.name}
                    <Link href={`/work/${p.id}`}>Case study ↗</Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {dimensions.map((d) => {
                const count = selected.filter((p) => d.read(p)).length;
                return (
                  <tr
                    key={d.id}
                    data-relationship={
                      count === selected.length && count > 1
                        ? 'shared'
                        : count === 1
                          ? 'distinct'
                          : 'mixed'
                    }
                  >
                    <th scope="row">
                      {d.label}
                      {count === selected.length && count > 1 && <small>SHARED DIMENSION</small>}
                      {count === 1 && <small>DISTINCT IN THIS SELECTION</small>}
                    </th>
                    {selected.map((p) => {
                      const c = d.read(p);
                      return (
                        <td key={p.id}>
                          {c ? (
                            <a href={c.href} target="_blank" rel="noreferrer">
                              {c.value}
                              <span className="source-link">Evidence ↗</span>
                            </a>
                          ) : (
                            <span className="comparison-unknown">Not evidenced</span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="empty-state" role="status">
          Choose a project to begin.
        </p>
      )}
      <div className="comparison-unique">
        {selected.map((p) => (
          <details key={p.id}>
            <summary>{p.name} · technologies in context</summary>
            <p>
              {Object.keys(p.technologies).map((id) => (
                <a
                  key={id}
                  className={shared.some((t) => t.id === id) ? 'is-shared' : ''}
                  href={sourceUrl(p, p.technologies[id])}
                  target="_blank"
                  rel="noreferrer"
                >
                  {techName(id)}
                  {shared.some((t) => t.id === id) ? ' · shared' : ''} ↗
                </a>
              ))}
            </p>
          </details>
        ))}
      </div>
    </div>
  );
}
