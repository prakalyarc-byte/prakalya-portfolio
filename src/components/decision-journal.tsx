'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, GitBranch, Plus } from 'lucide-react';
import { decisions, decisionEvidence } from '@/content/journal';
import { projects, sourceUrl } from '@/content/projects';

export function DecisionJournal({
  compact = false,
  project = '',
}: {
  compact?: boolean;
  project?: string;
}) {
  const [filter, setFilter] = useState(project);
  const [query, setQuery] = useState('');
  const entries = decisions.filter(
    (d) =>
      (!filter || d.project === filter) &&
      `${d.question} ${d.tradeoff}`.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <div className="decision-journal">
      {!compact && (
        <div className="journal-filters">
          <label className="select-label">
            Project
            <select
              aria-label="Filter decisions by project"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="">All four projects</option>
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </label>
          <label className="select-label">
            Find a decision
            <input
              className="field"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              maxLength={100}
              placeholder="Ownership, evidence, evaluation…"
            />
          </label>
          <button
            className="text-link"
            onClick={() => {
              setFilter('');
              setQuery('');
            }}
          >
            Reset journal
          </button>
        </div>
      )}
      <p className="small-note journal-method">
        Implementation analysis · source-linked explanations of the reviewed code. Personal intent
        and undocumented design history are not inferred.
      </p>
      <div className="decision-records">
        {(compact ? entries.slice(0, 4) : entries).map((d, i) => {
          const { project: p, record, href } = decisionEvidence(d);
          return (
            <details
              className="decision-record"
              key={d.id}
              id={d.id}
              style={{ '--project-accent': p.accent } as React.CSSProperties}
            >
              <summary>
                <span className="decision-index">{String(i + 1).padStart(2, '0')}</span>
                <span>
                  <small>{p.name} / IMPLEMENTATION ANALYSIS</small>
                  <strong>{d.question}</strong>
                </span>
                <Plus size={22} className="decision-expand" />
              </summary>
              <div className="decision-body">
                <p className="decision-context">
                  <strong>The problem.</strong> {p.problem}{' '}
                  <a href={sourceUrl(p, p.architecture[0].source)} target="_blank" rel="noreferrer">
                    Context evidence ↗
                  </a>
                </p>
                <div className="decision-branches" aria-label="Decision analysis">
                  <div className="decision-branch chosen">
                    <GitBranch size={20} />
                    <span className="eyebrow">IMPLEMENTED APPROACH</span>
                    <h3>{record.title}</h3>
                    <p>{record.text}</p>
                    <a href={href} target="_blank" rel="noreferrer">
                      Inspect implementation ↗
                    </a>
                  </div>
                  <div className="decision-branch">
                    <span className="eyebrow">
                      {d.alternatives ? 'DOCUMENTED COMPARISON' : 'ANALYTICAL COMPARISON'}
                    </span>
                    <p>{d.alternatives ?? d.contrast}</p>
                    {d.alternatives && <p>{d.contrast}</p>}
                    <a href={href} target="_blank" rel="noreferrer">
                      Supporting evidence ↗
                    </a>
                  </div>
                </div>
                <div className="decision-tradeoffs">
                  <div>
                    <h3>The trade-off</h3>
                    <p>
                      {d.tradeoff}{' '}
                      <a href={href} target="_blank" rel="noreferrer">
                        Source ↗
                      </a>
                    </p>
                  </div>
                  <div>
                    <h3>The boundary</h3>
                    <p>
                      {p.limitations[0]}{' '}
                      <Link href={`/work/${p.id}#experiment`}>Evaluation & limitations ↗</Link>
                    </p>
                  </div>
                </div>
                <p className="decision-future">
                  <strong>A useful next question.</strong> {p.next}{' '}
                  <Link href={`/work/${p.id}`}>
                    Full case study <ArrowUpRight size={14} />
                  </Link>
                </p>
              </div>
            </details>
          );
        })}
      </div>
      {!entries.length && (
        <p className="empty-state" role="status">
          No matching decisions. Try a project or reset the journal.
        </p>
      )}
      {!compact && (
        <p className="small-note" role="status">
          {entries.length} evidence-linked decision records.
        </p>
      )}
    </div>
  );
}
