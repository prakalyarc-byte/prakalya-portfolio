import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { notes, decisions, decisionEvidence } from '@/content/journal';
export function generateStaticParams() {
  return notes.map((n) => ({ slug: n.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const n = notes.find((n) => n.slug === slug);
  return n
    ? { title: n.title, description: n.question, alternates: { canonical: `/notes/${n.slug}` } }
    : { title: 'Note not found' };
}
export default async function Note({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const n = notes.find((n) => n.slug === slug);
  if (!n) notFound();
  const records = n.decisions.map((id) => decisions.find((d) => d.id === id)!);
  const { project: p, href } = decisionEvidence(records[0]);
  return (
    <article className="engineering-note section-shell page-content">
      <div className="breadcrumb">
        <Link href="/notes">Engineering Notes</Link>
        <span>/</span>
        <span>{p.name}</span>
      </div>
      <header>
        <span className="eyebrow">IMPLEMENTATION ANALYSIS / {p.name}</span>
        <h1>{n.title}</h1>
        <p className="note-question">{n.question}</p>
      </header>
      <p>
        {n.intro}{' '}
        <a href={href} target="_blank" rel="noreferrer">
          Implementation evidence ↗
        </a>
      </p>
      <ol className="note-diagram" aria-label="Illustrative implementation flow">
        {n.diagram.map((s, i) => (
          <li key={s}>
            <span>0{i + 1}</span>
            {s}
          </li>
        ))}
      </ol>
      <p className="small-note">
        Conceptual sequence for reading the implementation; the case study retains the complete
        architecture and evaluation context.
      </p>
      {records.map((d) => {
        const { record, href } = decisionEvidence(d);
        return (
          <section key={d.id}>
            <h2>{d.question}</h2>
            <p>
              {record.text}{' '}
              <a href={href} target="_blank" rel="noreferrer">
                Source ↗
              </a>
            </p>
            <p>{d.tradeoff}</p>
            {d.alternatives && (
              <p>
                {d.alternatives}{' '}
                <a href={href} target="_blank" rel="noreferrer">
                  Recorded comparison ↗
                </a>
              </p>
            )}
            <p className="note-callout">{d.contrast}</p>
            <Link className="text-link" href={`/decisions#${d.id}`}>
              Open the decision record ↗
            </Link>
          </section>
        );
      })}
      <section>
        <h2>Keep the boundary visible.</h2>
        <p>{n.conclusion}</p>
        <ul>
          {p.limitations.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
        <Link className="text-link" href={`/work/${p.id}#experiment`}>
          Evaluation, source evidence & limitations ↗
        </Link>
      </section>
      <section>
        <h2>A question to carry forward.</h2>
        <p>{n.explore}</p>
        <div className="personal-links">
          <Link className="text-link" href={`/work/${p.id}`}>
            Explore {p.name} ↗
          </Link>
          <Link className="text-link" href="/notes">
            All engineering notes ↗
          </Link>
        </div>
      </section>
    </article>
  );
}
