import type { Metadata } from 'next';
import Link from 'next/link';
import { DecisionJournal } from '@/components/decision-journal';
export const metadata: Metadata = {
  title: 'Inside My Decisions',
  description:
    'An evidence-linked engineering decision journal: safety boundaries, shared evidence, resource ownership and honest model evaluation.',
  alternates: { canonical: '/decisions' },
};
export default function Decisions() {
  return (
    <>
      <section className="page-intro section-shell">
        <span className="eyebrow">INSIDE MY DECISIONS / ENGINEERING JOURNAL</span>
        <h1>
          The interesting part
          <br />
          is <em>the trade-off.</em>
        </h1>
        <p>
          Open a decision. Follow its implementation. Explore what it makes possible, and where its
          evidence ends.
        </p>
        <div className="personal-links">
          <Link className="text-link" href="/compare">
            Compare the projects ↗
          </Link>
          <Link className="text-link" href="/notes">
            Read the engineering notes ↗
          </Link>
        </div>
      </section>
      <section className="page-content section-shell">
        <DecisionJournal />
      </section>
    </>
  );
}
