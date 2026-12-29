import type { Metadata } from 'next';
import Link from 'next/link';
import { notes, decisions } from '@/content/journal';
import { projectById } from '@/content/projects';
export const metadata: Metadata = {
  title: 'Engineering Notes',
  description:
    'Four concise, source-linked implementation notes on agent boundaries, authorization, model evaluation and research evidence.',
  alternates: { canonical: '/notes' },
};
export default function Notes() {
  return (
    <>
      <section className="page-intro section-shell">
        <span className="eyebrow">ENGINEERING NOTES / FIELD STUDIES</span>
        <h1>
          Look closer.
          <br />
          <em>Ask a better question.</em>
        </h1>
        <p>
          Short readings of real implementations. Each note follows the evidence, preserves the
          limitations, and leaves a useful question open.
        </p>
        <p className="small-note">
          Source-based implementation analysis, without invented personal opinions or research
          contributions.
        </p>
      </section>
      <section className="notes-index section-shell page-content">
        {notes.map((n, i) => {
          const p = projectById(decisions.find((d) => d.id === n.decisions[0])!.project)!;
          return (
            <Link
              className="note-preview"
              href={`/notes/${n.slug}`}
              key={n.slug}
              style={{ '--project-accent': p.accent } as React.CSSProperties}
            >
              <span className="note-number">0{i + 1}</span>
              <div>
                <span className="eyebrow">{p.name} / IMPLEMENTATION NOTE</span>
                <h2>{n.title}</h2>
                <p>{n.question}</p>
              </div>
              <span className="note-open" aria-label={`Read ${n.title}`}>
                ↗
              </span>
            </Link>
          );
        })}
      </section>
    </>
  );
}
