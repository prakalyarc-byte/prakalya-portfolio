'use client';
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight, Copy, Layers, Play, Pause, RotateCcw } from 'lucide-react';
import type { Project } from '@/lib/types';
import { sourceUrl } from '@/content/projects';
import excerpts from '@/content/source-excerpts.json';

const layers = ['Experience', 'Architecture', 'Source', 'Evidence'];
function Highlight({ code }: { code: string }) {
  const tokens = code.split(
    /(#[^\n]*|\/\/[^\n]*|"[^"\n]*"|'[^'\n]*'|\b(?:def|return|if|else|for|in|not|and|or|class|import|from|public|private|final|new|CREATE|TABLE|REFERENCES|PRIMARY|KEY|NOT|NULL)\b)/g,
  );
  return (
    <>
      {tokens.map((s, i) => (
        <span
          className={
            s.startsWith('#') || s.startsWith('//')
              ? 'code-comment'
              : /^['"]/.test(s)
                ? 'code-string'
                : /^(def|return|if|else|for|in|not|and|or|class|import|from|public|private|final|new|CREATE|TABLE|REFERENCES|PRIMARY|KEY|NOT|NULL)$/.test(
                      s,
                    )
                  ? 'code-keyword'
                  : undefined
          }
          key={i}
        >
          {s}
        </span>
      ))}
    </>
  );
}
function SourceExcerpt({
  project,
  item,
}: {
  project: Project;
  item: { path: string; code: string; startLine: number };
}) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="source-excerpt">
      <div className="source-excerpt-header">
        <span>
          {item.path}
          <br />
          <span className="muted">
            COMMIT {project.commit.slice(0, 7)} · LINE {item.startLine}
          </span>
        </span>
        <div>
          <button
            className="code-copy"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(item.code);
                setCopied(true);
              } catch {
                setCopied(false);
              }
            }}
            aria-label={`Copy source from ${item.path}`}
          >
            <Copy size={11} />
            <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
          </button>
          <a
            href={sourceUrl(project, item.path, item.startLine)}
            target="_blank"
            rel="noreferrer"
            aria-label={`View ${item.path} on GitHub`}
          >
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
      <pre>
        <code>
          <Highlight code={item.code} />
        </code>
      </pre>
    </div>
  );
}
export function UnderHood({ project }: { project: Project }) {
  const [layer, setLayer] = useState(0);
  const [component, setComponent] = useState(0);
  const [lens, setLens] = useState(false);
  const [tracing, setTracing] = useState(false);
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!tracing || layer !== 1) return;
    let visible = true;
    const observer = new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
    });
    if (root.current) observer.observe(root.current);
    const timer = setInterval(() => {
      if (visible && !document.hidden)
        setComponent((value) => (value + 1) % project.architecture.length);
    }, 1800);
    return () => {
      clearInterval(timer);
      observer.disconnect();
    };
  }, [tracing, layer, project.architecture.length]);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const node = project.architecture[component];
  const keyboard = (event: KeyboardEvent, index: number) => {
    const next =
      event.key === 'ArrowRight'
        ? (index + 1) % 4
        : event.key === 'ArrowLeft'
          ? (index + 3) % 4
          : event.key === 'Home'
            ? 0
            : event.key === 'End'
              ? 3
              : -1;
    if (next >= 0) {
      event.preventDefault();
      setLayer(next);
      setTracing(false);
      tabs.current[next]?.focus();
    }
  };
  return (
    <section className="under-hood" id="under-the-hood" ref={root}>
      <div className="under-hood-heading">
        <div>
          <span className="eyebrow">ENGINEERING X-RAY / FOUR LAYERS</span>
          <h2>
            Under the <em>Hood.</em>
          </h2>
        </div>
        <p>
          Four connected layers.
          <br />
          From the experience to the evidence.
        </p>
      </div>
      <div className="layer-tabs" role="tablist" aria-label="Under the Hood layers">
        {layers.map((l, i) => (
          <button
            ref={(el) => {
              tabs.current[i] = el;
            }}
            key={l}
            role="tab"
            id={`${project.id}-tab-${i}`}
            aria-selected={layer === i}
            tabIndex={layer === i ? 0 : -1}
            aria-controls={`${project.id}-panel`}
            onClick={() => {
              setLayer(i);
              setTracing(false);
            }}
            onKeyDown={(e) => keyboard(e, i)}
            className={layer === i ? 'active' : ''}
          >
            <span>0{i + 1}</span>
            {l}
          </button>
        ))}
      </div>
      <div
        id={`${project.id}-panel`}
        className="layer-content"
        role="tabpanel"
        aria-labelledby={`${project.id}-tab-${layer}`}
        key={layer}
        tabIndex={0}
      >
        {layer === 0 && (
          <>
            <p className="layer-description">{project.problem}</p>
            <div className="lens-control">
              <button
                className="button button-secondary button-small"
                aria-pressed={lens}
                onClick={() => setLens(!lens)}
              >
                <Layers size={13} />
                {lens ? 'Close discovery layer' : 'Reveal the engineering layer'}
              </button>
              <span className="small-note">A button-controlled discovery lens.</span>
            </div>
            {project.screenshots.length ? (
              <div className="screenshot-gallery">
                {project.screenshots.map((s, i) => (
                  <figure key={s.src}>
                    <div className="lens-image-wrap">
                      <Image
                        src={s.src}
                        width={1440}
                        height={1080}
                        alt={s.alt}
                        sizes="(max-width: 700px) 100vw, 1000px"
                      />
                      {lens && i === 0 && (
                        <div className="architecture-overlay">
                          <span>UNDER THE SURFACE / VERIFIED COMPONENTS</span>
                          {project.architecture.map((n, index) => (
                            <div key={n.id}>
                              <small>0{index + 1}</small>
                              {n.name}
                              <ArrowRight size={15} />
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    <figcaption>
                      {s.alt} ·{' '}
                      <a href={sourceUrl(project, s.source)} target="_blank" rel="noreferrer">
                        Source material ↗
                      </a>
                    </figcaption>
                  </figure>
                ))}
              </div>
            ) : (
              <div className="evidence-caveat">
                <h3>The recorded system, without a mockup.</h3>
                <p>
                  The original repository includes an interactive EnergyPlus dashboard and an
                  authorized demonstration video. Explore the exact recorded samples below, or open
                  the original source.
                </p>
                <a
                  className="text-link"
                  href={sourceUrl(project, 'web/index.html')}
                  target="_blank"
                  rel="noreferrer"
                >
                  Original dashboard source <ArrowUpRight size={13} />
                </a>
                <p className="small-note" style={{ marginTop: 20 }}>
                  The building structure used in this portfolio is procedural artwork, not a
                  screenshot or a physical model.
                </p>
                {lens && (
                  <div className="architecture-alt">
                    {project.architecture.map((n) => (
                      <p key={n.id}>
                        <strong>{n.name}:</strong> {n.role}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            )}
          </>
        )}
        {layer === 1 && (
          <>
            <div className="architecture-playback">
              <button
                className="button button-secondary"
                onClick={() => setTracing((value) => !value)}
              >
                {tracing ? <Pause size={16} /> : <Play size={16} />}{' '}
                {tracing ? 'Pause architecture trace' : 'Trace architecture'}
              </button>
              <button
                className="text-link"
                aria-label="Reset architecture trace"
                onClick={() => {
                  setTracing(false);
                  setComponent(0);
                }}
              >
                <RotateCcw size={16} /> Reset
              </button>
              <span>Explanatory flow · no backend execution</span>
            </div>
            <p className="layer-description">
              Select a component to inspect its responsibility and open the actual implementation.
              Arrows describe the verified primary flow; component details describe branches and
              boundaries.
            </p>
            <div
              className="architecture-nodes"
              role="group"
              aria-label={`${project.name} architecture`}
            >
              {project.architecture.map((n, i) => (
                <button
                  key={n.id}
                  className={`architecture-node ${i === component ? 'active' : ''}`}
                  onClick={() => {
                    setComponent(i);
                    setTracing(false);
                  }}
                  aria-pressed={i === component}
                >
                  <span>0{i + 1}</span>
                  <strong>{n.name}</strong>
                </button>
              ))}
            </div>
            <div className="architecture-detail" aria-live="polite">
              <h3>{node.name}</h3>
              <p>{node.role}</p>
              <a
                className="source-link"
                href={sourceUrl(project, node.source)}
                target="_blank"
                rel="noreferrer"
              >
                {node.source}
                <ArrowUpRight size={13} />
              </a>
            </div>
            <details className="architecture-alt">
              <summary>Read the complete architecture as text</summary>
              <ol>
                {project.architecture.map((n) => (
                  <li key={n.id}>
                    <strong>{n.name}:</strong> {n.role}
                  </li>
                ))}
              </ol>
            </details>
          </>
        )}
        {layer === 2 && (
          <>
            <p className="layer-description">
              Verbatim excerpts from the reviewed public commit. Follow the file link to inspect the
              surrounding implementation.
            </p>
            {excerpts[project.id].map((item, i) => (
              <SourceExcerpt key={i} project={project} item={item} />
            ))}
            <p className="source-note">
              Excerpts are part of the original project source. Source and asset rights remain with
              their respective owners; no blanket license is assigned.
            </p>
          </>
        )}
        {layer === 3 && (
          <>
            <p className="layer-description">
              Results are useful when their context travels with them. These references pin the
              project’s implementation and evaluation to a reviewed commit.
            </p>
            <div className="evidence-list">
              {project.sources.map((s) => (
                <a
                  key={s.path}
                  href={sourceUrl(project, s.path, s.startLine)}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>
                    {s.label}
                    <small>{s.path}</small>
                  </span>
                  <ArrowUpRight size={16} />
                </a>
              ))}
            </div>
            <div className="evidence-caveat">
              <span className="eyebrow">LIMITATIONS & EVALUATION CONTEXT</span>
              <ul>
                {project.limitations.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
              <p className="small-note">
                Original application test sources and verification documents were inspected. Those
                upstream test suites were not rerun as part of this portfolio. Portfolio tests are
                documented separately.
              </p>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
