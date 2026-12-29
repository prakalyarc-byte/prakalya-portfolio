'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Maximize2, Minus, Plus, RotateCcw, Focus, Network } from 'lucide-react';
import { graphNodes, graphEdges, connectedNodes, matchingProjects } from '@/lib/graph';
import {
  atlasCategories,
  atlasCategory,
  layoutAtlas,
  type AtlasSize,
  type AtlasCategory,
} from '@/lib/atlas-layout';
import { projects, projectById } from '@/content/projects';
import { InterestPicker } from './interest-picker';
import { layoutConstellation } from '@/lib/constellation-layout';
import { useInterest } from './providers';

export function EngineeringAtlas() {
  const [selected, setSelected] = useState('python');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<AtlasCategory | ''>('');
  const [focused, setFocused] = useState(true);
  const [constellation, setConstellation] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [width, setWidth] = useState(720);
  const [measured, setMeasured] = useState<Record<string, AtlasSize>>({});
  const [showAllEdges, setShowAllEdges] = useState(false);
  const canvas = useRef<HTMLDivElement>(null);
  const elements = useRef(new Map<string, HTMLElement>());
  const pan = useRef<{ x: number; y: number; left: number; top: number } | null>(null);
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
  const visible = graphNodes.filter((n) => {
    if (query) return n.label.toLowerCase().includes(query.toLowerCase());
    if (category)
      return (
        atlasCategory(n) === category ||
        (n.kind === 'project' &&
          graphNodes.some((t) => atlasCategory(t) === category && connectedNodes(t.id).has(n.id)))
      );
    return (
      (constellation && width < 600 ? false : !focused) || active.has(n.id) || n.id === selected
    );
  });
  const visibleKey = visible.map((n) => n.id).join('|');
  const isFocused = focused || (constellation && width < 600);
  useEffect(() => {
    const root = canvas.current;
    if (!root) return;
    let alive = true;
    const measure = () => {
      if (!alive) return;
      setWidth(Math.max(240, root.clientWidth));
      const sizes: Record<string, AtlasSize> = {};
      elements.current.forEach((el, id) => {
        sizes[id] = { width: el.offsetWidth, height: el.offsetHeight };
      });
      setMeasured((previous) =>
        JSON.stringify(previous) === JSON.stringify(sizes) ? previous : sizes,
      );
    };
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    elements.current.forEach((el) => observer.observe(el));
    document.fonts.ready.then(measure);
    return () => {
      alive = false;
      observer.disconnect();
    };
  }, [visibleKey, constellation]);
  const layout =
    constellation && width >= 600
      ? layoutConstellation(visible, measured, width)
      : layoutAtlas(visible, measured, width);
  const positions = new Map(layout.boxes.map((b) => [b.id, b]));
  const ready = visible.every((n) => measured[n.id]);
  const nodeWidth = layout.columnWidth - 24;
  const choose = (id: string) => {
    setSelected(id);
    setQuery('');
    setCategory('');
    setFocused(true);
  };
  const reset = () => {
    choose('python');
    setZoom(1);
    setShowAllEdges(false);
    canvas.current?.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  };
  const scale = (next: number) =>
    setZoom(Math.max(constellation ? 0.4 : 0.75, Math.min(1.6, next)));
  const nodeRefs = useMemo(
    () =>
      new Map<string, (el: HTMLButtonElement | null) => void>(
        graphNodes.map((n) => [
          n.id,
          (el) => {
            if (el) elements.current.set(n.id, el);
            else elements.current.delete(n.id);
          },
        ]),
      ),
    [],
  );
  return (
    <div className={`engineering-atlas ${constellation ? 'constellation-mode' : ''}`}>
      <div className="atlas-mode-switch" role="group" aria-label="Atlas presentation">
        <button aria-pressed={!constellation} onClick={() => setConstellation(false)}>
          Categorized map
        </button>
        <button
          aria-pressed={constellation}
          onClick={() => {
            setConstellation(true);
            setFocused(false);
            setQuery('');
            setCategory('');
            setZoom(1);
          }}
        >
          Constellation View
        </button>
      </div>
      {constellation && (
        <p className="small-note constellation-guidance">
          Project hubs anchor a measured constellation. Select one relationship at a time. On narrow
          screens, the same evidence uses the touch-friendly focused map.
        </p>
      )}
      <details className="atlas-lens">
        <summary>Personalize the map by engineering role</summary>
        <InterestPicker />
      </details>
      <div className="atlas-filterbar">
        <label className="atlas-search-label">
          Find a connection
          <input
            className="field graph-search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setFocused(false);
            }}
            placeholder="Python, React, a project…"
            aria-label="Search engineering graph"
            maxLength={100}
          />
        </label>
        <label className="select-label">
          Category
          <select
            aria-label="Filter Atlas by category"
            value={category}
            onChange={(e) => {
              setCategory(e.target.value as AtlasCategory | '');
              setQuery('');
              setFocused(false);
            }}
          >
            <option value="">Every category</option>
            {atlasCategories.map(([id, label]) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="connections-layout atlas-layout">
        <div className="graph-panel atlas-panel">
          <div className="atlas-controls" role="group" aria-label="Graph view controls">
            <button
              className={isFocused ? 'active' : ''}
              aria-pressed={isFocused}
              onClick={() => {
                setFocused(true);
                setQuery('');
                setCategory('');
              }}
            >
              <Focus size={16} /> Focus
            </button>
            <button
              className={!isFocused ? 'active' : ''}
              aria-pressed={!isFocused}
              onClick={() => {
                if (constellation && width < 600) setConstellation(false);
                setFocused(false);
                setQuery('');
                setCategory('');
              }}
            >
              <Network size={16} /> All nodes
            </button>
            <div className="atlas-zoom-controls">
              <button aria-label="Zoom graph out" onClick={() => scale(zoom - 0.15)}>
                <Minus size={17} />
              </button>
              <output aria-label="Graph zoom">{Math.round(zoom * 100)}%</output>
              <button aria-label="Zoom graph in" onClick={() => scale(zoom + 0.15)}>
                <Plus size={17} />
              </button>
              <button
                aria-label="Fit graph to screen"
                onClick={() => {
                  scale(Math.min(1, width / layout.width, 620 / layout.height));
                  canvas.current?.scrollTo({ top: 0, left: 0 });
                }}
              >
                <Maximize2 size={17} />
              </button>
              <button aria-label="Reset graph view" onClick={reset}>
                <RotateCcw size={17} />
              </button>
            </div>
          </div>
          <div
            className="atlas-canvas"
            style={{ height: Math.min(620, layout.height) }}
            ref={canvas}
            role="region"
            aria-label="Engineering Atlas interactive map"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.target !== e.currentTarget) return;
              const moves: Record<string, [number, number]> = {
                ArrowDown: [0, 100],
                ArrowUp: [0, -100],
                ArrowLeft: [-100, 0],
                ArrowRight: [100, 0],
              };
              if (moves[e.key]) {
                e.preventDefault();
                e.currentTarget.scrollBy(...moves[e.key]);
              }
            }}
            onPointerDown={(e) => {
              if (
                e.pointerType !== 'mouse' ||
                e.button !== 0 ||
                (e.target as HTMLElement).closest('button,a')
              )
                return;
              pan.current = {
                x: e.clientX,
                y: e.clientY,
                left: e.currentTarget.scrollLeft,
                top: e.currentTarget.scrollTop,
              };
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerMove={(e) => {
              if (pan.current) {
                e.currentTarget.scrollLeft = pan.current.left - (e.clientX - pan.current.x);
                e.currentTarget.scrollTop = pan.current.top - (e.clientY - pan.current.y);
              }
            }}
            onPointerUp={() => {
              pan.current = null;
            }}
            onPointerCancel={() => {
              pan.current = null;
            }}
          >
            <div
              className="atlas-extent"
              style={{ width: layout.width * zoom, height: layout.height * zoom }}
            >
              <div
                className="atlas-world"
                data-ready={ready}
                style={{ width: layout.width, height: layout.height, transform: `scale(${zoom})` }}
              >
                <svg
                  className="atlas-edges"
                  width={layout.width}
                  height={layout.height}
                  aria-hidden="true"
                >
                  {graphEdges.map((edge, i) => {
                    const a = positions.get(edge.source),
                      b = positions.get(edge.target);
                    if (!a || !b) return null;
                    const highlighted = edge.source === selected || edge.target === selected;
                    if (!highlighted && !showAllEdges) return null;
                    const ax = a.x + a.width / 2,
                      ay = a.y + a.height / 2,
                      bx = b.x + b.width / 2,
                      by = b.y + b.height / 2;
                    return (
                      <path
                        key={i}
                        d={`M${ax},${ay} C${ax},${(ay + by) / 2} ${bx},${(ay + by) / 2} ${bx},${by}`}
                        className={highlighted ? 'atlas-edge selected' : 'atlas-edge'}
                      />
                    );
                  })}
                </svg>
                {layout.groups.map((g) => (
                  <div
                    className="atlas-cluster"
                    key={g.id}
                    style={{ left: g.x, top: g.y, width: g.width, height: g.height }}
                  >
                    <span
                      className="atlas-category-heading"
                      ref={(el) => {
                        if (el) elements.current.set(`group:${g.id}`, el);
                        else elements.current.delete(`group:${g.id}`);
                      }}
                      style={{ width: nodeWidth }}
                    >
                      {g.label}
                    </span>
                  </div>
                ))}
                {visible.map((n, i) => {
                  const box = positions.get(n.id)!;
                  const emphasized = n.id === selected || active.has(n.id);
                  const roleMatch =
                    interest === 'All work' ||
                    relevant.some(
                      (p) =>
                        p.id === n.id ||
                        n.id in p.technologies ||
                        p.disciplines.some((d) => n.id === `discipline:${d}`),
                    );
                  return (
                    <button
                      ref={nodeRefs.get(n.id)}
                      className={`atlas-node ${n.kind === 'project' ? 'atlas-project' : ''} ${n.id === selected ? 'selected' : ''} ${emphasized && roleMatch ? 'related' : 'subdued'}`}
                      key={n.id}
                      data-node-id={n.id}
                      style={
                        {
                          left: box.x,
                          top: box.y,
                          width:
                            constellation && width >= 600
                              ? n.kind === 'project'
                                ? 184
                                : 164
                              : nodeWidth,
                          '--node-accent': projectById(n.id)?.accent ?? 'var(--accent)',
                        } as React.CSSProperties
                      }
                      aria-pressed={n.id === selected}
                      title={`${n.label} · ${connectedNodes(n.id).size - 1} source-backed connections`}
                      onClick={() => choose(n.id)}
                      onKeyDown={(e) => {
                        const direction =
                          e.key === 'ArrowRight' || e.key === 'ArrowDown'
                            ? 1
                            : e.key === 'ArrowLeft' || e.key === 'ArrowUp'
                              ? -1
                              : 0;
                        if (direction) {
                          e.preventDefault();
                          elements.current
                            .get(visible[(i + direction + visible.length) % visible.length].id)
                            ?.focus();
                        }
                      }}
                    >
                      <span className="atlas-node-marker" aria-hidden="true" />
                      <span>
                        {n.label}
                        {n.kind === 'project' && <small>Project · select to expand</small>}
                      </span>
                    </button>
                  );
                })}
                {!visible.length && (
                  <p className="atlas-empty">
                    No matching nodes. Try Python, React or a project name.
                  </p>
                )}
              </div>
            </div>
          </div>
          <div className="graph-legend atlas-legend">
            <span>
              <i className="project-dot" /> Project
            </span>
            <span>
              <i /> Technology / capability
            </span>
            <span>
              {showAllEdges ? 'All visible relationships' : 'Selected relationships only'}
            </span>
          </div>
          <label className="atlas-edge-toggle">
            <input
              type="checkbox"
              checked={showAllEdges}
              onChange={(e) => setShowAllEdges(e.target.checked)}
            />{' '}
            Show other visible relationships
          </label>
          <p className="atlas-help">
            Select a node to follow its evidence. Drag the background to pan, or use arrow keys.
            Zoom controls and the list below provide alternatives.
          </p>
        </div>
        <aside
          className="graph-inspector atlas-inspector"
          aria-label="Selected connection details"
          aria-live="polite"
        >
          <span className="eyebrow">SELECTED / {node.kind.toUpperCase()}</span>
          <h2>{node.label}</h2>
          <p>
            {project
              ? project.summary
              : `${node.label} connects ${linked.filter((l) => l.node.kind === 'project').length} reviewed projects. Each link below opens the implementation evidence.`}
          </p>
          {project && (
            <Link className="text-link" href={`/work/${project.id}`}>
              Open the case study <ArrowUpRight size={16} />
            </Link>
          )}
          <div className="connection-list">
            {linked.map(({ node: n, edge }) => (
              <div key={n.id}>
                <button onClick={() => choose(n.id)}>
                  {n.label} <ArrowUpRight size={14} />
                </button>
                <a className="source-link" href={edge.evidence[0]} target="_blank" rel="noreferrer">
                  {n.kind === 'project' && project
                    ? 'Shared technology evidence'
                    : 'Implementation evidence'}{' '}
                  <ArrowUpRight size={14} />
                </a>
                {n.kind === 'project' && !project && (
                  <Link className="source-link" href={`/work/${n.id}`}>
                    Case study <ArrowUpRight size={14} />
                  </Link>
                )}
              </div>
            ))}
          </div>
        </aside>
      </div>
      <details className="graph-text-list atlas-list" open>
        <summary>Explore the graph as an accessible list</summary>
        <div className="atlas-list-groups">
          {atlasCategories.map(([id, label]) => {
            const members = graphNodes.filter(
              (n) =>
                atlasCategory(n) === id &&
                (!query || n.label.toLowerCase().includes(query.toLowerCase())),
            );
            return members.length ? (
              <details key={id} open={!!query || id === 'projects' || id === 'languages'}>
                <summary>
                  {label} <span>{members.length}</span>
                </summary>
                <ul>
                  {members.map((n) => (
                    <li key={n.id}>
                      <button onClick={() => choose(n.id)} aria-pressed={selected === n.id}>
                        {n.label}
                      </button>
                      <small>{connectedNodes(n.id).size - 1} connections</small>
                      {n.kind === 'project' && (
                        <Link className="source-link" href={`/work/${n.id}`}>
                          Open case study ↗
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </details>
            ) : null;
          })}
        </div>
      </details>
      <p className="small-note">
        {projects.length} reviewed projects · {graphNodes.length} nodes · {graphEdges.length}{' '}
        evidenced relationships. Categories organize the map; they do not add skill claims. Node
        prominence identifies projects, not proficiency.
      </p>
    </div>
  );
}
