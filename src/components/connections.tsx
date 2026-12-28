'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { graphNodes, graphEdges, connectedNodes, matchingProjects } from '@/lib/graph';
import { projects, projectById, sourceUrl } from '@/content/projects';
import { InterestPicker } from './interest-picker';
import { useInterest } from './providers';

const technologyNodes = graphNodes.filter((n) => n.kind !== 'project' && n.kind !== 'discipline');
const positions = new Map(
  graphNodes.map((n) => {
    if (n.kind === 'project') {
      const i = projects.findIndex((p) => p.id === n.id);
      return [n.id, { x: i % 2 === 0 ? 258 : 444, y: i < 2 ? 173 : 333 }];
    }
    if (n.kind === 'discipline') {
      const i = graphNodes.filter((t) => t.kind === 'discipline').findIndex((t) => t.id === n.id);
      return [n.id, { x: 90 + i * 130, y: 480 }];
    }
    const i = technologyNodes.findIndex((t) => t.id === n.id);
    return [n.id, { x: i < 12 ? 90 : 610, y: 42 + (i % 12) * 37 }];
  }),
);
export function Connections() {
  const [selected, setSelected] = useState('python');
  const [query, setQuery] = useState('');
  const { interest } = useInterest();
  const active = connectedNodes(selected);
  const node = graphNodes.find((n) => n.id === selected)!;
  const project = projectById(selected);
  const relevant = matchingProjects(interest);
  const linked = graphEdges
    .filter((e) => e.source === selected || e.target === selected)
    .map((edge) => ({
      edge,
      node: graphNodes.find(
        (n) => n.id === (edge.source === selected ? edge.target : edge.source),
      )!,
    }));
  return (
    <>
      <InterestPicker />
      <input
        className="field graph-search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Find a technology, capability or project…"
        aria-label="Search engineering graph"
        maxLength={100}
      />
      <div className="connections-layout">
        <div className="graph-panel">
          <svg
            viewBox="0 0 700 510"
            aria-label="Engineering relationships. Select a node or use the equivalent list below."
            role="group"
          >
            {graphEdges.map((e, i) => {
              const a = positions.get(e.source)!,
                b = positions.get(e.target)!;
              return (
                <line
                  key={i}
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  className={`graph-edge ${e.source === selected || e.target === selected ? 'highlighted' : ''}`}
                />
              );
            })}
            {graphNodes.map((n) => {
              const pos = positions.get(n.id)!;
              const matches =
                (!query || n.label.toLowerCase().includes(query.toLowerCase())) &&
                (interest === 'All work' ||
                  relevant.some((p) => p.id === n.id || n.id in p.technologies));
              const dim = (!active.has(n.id) || !matches) && n.id !== selected;
              return (
                <g
                  key={n.id}
                  transform={`translate(${pos.x},${pos.y})`}
                  role="button"
                  tabIndex={0}
                  aria-label={`${n.label}, ${n.kind}. Select to inspect evidence.`}
                  aria-pressed={n.id === selected}
                  onClick={() => setSelected(n.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelected(n.id);
                    }
                  }}
                  className={`graph-node ${n.kind === 'project' ? 'project' : ''} ${n.id === selected ? 'active' : ''} ${dim ? 'dimmed' : ''}`}
                >
                  <circle r={n.kind === 'project' ? 7 : 4} />
                  <text
                    y={n.kind === 'project' ? -20 : 4}
                    x={n.kind === 'project' ? 0 : pos.x < 350 ? 12 : -12}
                    textAnchor={n.kind === 'project' ? 'middle' : pos.x < 350 ? 'start' : 'end'}
                  >
                    {n.label}
                  </text>
                </g>
              );
            })}
          </svg>
          <div className="graph-legend">
            <span>
              <i className="project-dot" />
              Project
            </span>
            <span>
              <i />
              Technology or capability
            </span>
            <span>Lines = source-backed relationships</span>
          </div>
        </div>
        <aside className="graph-inspector">
          <span className="eyebrow">SELECTED / {node.kind.toUpperCase()}</span>
          <h2>{node.label}</h2>
          <p>
            {project
              ? project.summary
              : `${node.label} connects ${linked.filter((l) => l.node.kind === 'project').length} reviewed projects. Each link below opens the implementation evidence.`}
          </p>
          {project && (
            <Link className="text-link" href={`/work/${project.id}`}>
              Open the case study
              <ArrowUpRight size={14} />
            </Link>
          )}
          <div className="connection-list">
            {linked.map(({ node: n, edge }) => (
              <div key={n.id}>
                <button onClick={() => setSelected(n.id)}>{n.label} ↗</button>
                <a className="source-link" href={edge.evidence[0]} target="_blank" rel="noreferrer">
                  {n.kind === 'project' && project
                    ? 'Shared technology evidence'
                    : 'Implementation evidence'}
                  <ArrowUpRight size={11} />
                </a>
                {n.kind === 'project' && !project && (
                  <Link
                    className="source-link"
                    style={{ display: 'flex', marginTop: 7 }}
                    href={`/work/${n.id}`}
                  >
                    Case study <ArrowUpRight size={11} />
                  </Link>
                )}
              </div>
            ))}
          </div>
        </aside>
      </div>
      <details className="graph-text-list" open>
        <summary>Explore the graph as an accessible list</summary>
        <ul>
          {graphNodes
            .filter((n) => !query || n.label.toLowerCase().includes(query.toLowerCase()))
            .map((n) => (
              <li key={n.id}>
                <button onClick={() => setSelected(n.id)} aria-pressed={selected === n.id}>
                  {n.label}
                </button>
                <small>
                  {n.kind} · {connectedNodes(n.id).size - 1} connections
                </small>
                {n.kind === 'project' && (
                  <Link className="source-link" href={`/work/${n.id}`}>
                    Open case study ↗
                  </Link>
                )}
              </li>
            ))}
        </ul>
        {!graphNodes.some((n) => n.label.toLowerCase().includes(query.toLowerCase())) && (
          <p className="small-note">No matching nodes. Try “Python”, “React” or a project name.</p>
        )}
      </details>
      <p className="small-note" style={{ marginTop: 20 }}>
        Node size identifies project nodes, not proficiency. Project-to-project links mean shared
        technologies. The fingerprint and this view use the same canonical graph. {projects.length}{' '}
        reviewed projects · {graphNodes.length} nodes · {graphEdges.length} evidenced relationships.
      </p>
      <a
        className="source-link"
        href={sourceUrl(projects[0], 'worker/tools.py')}
        target="_blank"
        rel="noreferrer"
      >
        Example: deterministic validation in Eco-Loop <ArrowUpRight size={12} />
      </a>
    </>
  );
}
