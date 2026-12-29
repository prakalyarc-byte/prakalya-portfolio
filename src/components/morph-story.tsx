'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { projects, sourceUrl } from '@/content/projects';
import type { Form } from '@/lib/fingerprint';
import { Fingerprint } from './fingerprint';
const notes = [
  'A building study. Filaments become floor plates as telemetry meets a bounded decision loop.',
  'An agent network. The same ridges gather around evidence, orchestration and validation gates.',
  'A software cutaway. Connected layers trace the interface, API, service and relational data.',
  'A branching data field. Features flow through a classical machine learning pipeline.',
];
const studyNames = [
  'The Living Building',
  'The Intelligence Network',
  'The Software Ecosystem',
  'Intelligence from Data',
];
export function MorphStory() {
  const root = useRef<HTMLDivElement>(null);
  const [form, setForm] = useState<Form>('fingerprint');
  useEffect(() => {
    const elements = root.current?.querySelectorAll<HTMLElement>('[data-morph]');
    if (!elements) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setForm((visible.target as HTMLElement).dataset.morph as Form);
      },
      { rootMargin: '-30% 0px -30% 0px', threshold: [0, 0.3, 0.7] },
    );
    elements.forEach((e) => observer.observe(e));
    return () => observer.disconnect();
  }, []);
  return (
    <section className="morph-story section-shell" ref={root}>
      <div className="morph-sticky">
        <span className="eyebrow">THE SIGNATURE STUDIES / SCROLL TO TRANSFORM</span>
        <h2>
          The shape
          <br />
          of the <em>work.</em>
        </h2>
        <Fingerprint compact externalForm={form} onFormChange={setForm} />
        <p className="small-note">
          Scroll or select a study. These forms are artistic representations of the verified project
          graph.
        </p>
      </div>
      <div className="morph-chapters">
        {projects.map((p, i) => (
          <article
            key={p.id}
            data-morph={p.id}
            className={form === p.id ? 'active' : ''}
            style={{ '--project-accent': p.accent } as React.CSSProperties}
          >
            <span className="eyebrow">
              STUDY 0{i + 1} / {p.category.split(' / ')[0]}
            </span>
            <button
              className="morph-title"
              aria-pressed={form === p.id}
              onClick={() => setForm(p.id)}
            >
              {p.name}
              <ArrowUpRight size={21} />
            </button>
            <p>{notes[i]}</p>
            <strong className="eyebrow">{studyNames[i]}</strong>
            <div className="chapter-flow" aria-label={`${p.name} architecture preview`}>
              {p.architecture.slice(0, 4).map((node, index) => (
                <a
                  key={node.id}
                  href={sourceUrl(p, node.source)}
                  target="_blank"
                  rel="noreferrer"
                  style={{ '--step': index } as React.CSSProperties}
                  title={node.role}
                >
                  {node.name}
                  <ArrowUpRight size={13} />
                </a>
              ))}
            </div>
            <p className="small-note">
              {p.id === 'eco-loop-building-agents'
                ? 'Conceptual building geometry. Recorded telemetry and energy trajectories are available in the replay; the current provider settings are a separate configuration.'
                : p.id === 'aarta'
                  ? 'Simulated research scope. Agent flows are illustrative and execute no security tools.'
                  : p.id === 'campus-marketplace'
                    ? 'An architectural cutaway. The case study retains genuine application captures and backend authorization evidence.'
                    : 'An academic ML workflow. Feature selection and holdout limitations remain visible; no clinical inference is provided.'}
            </p>
            <Link className="text-link" href={`/work/${p.id}`}>
              Follow the engineering
              <ArrowUpRight size={13} />
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
