import type { Metadata } from 'next';
import { Suspense } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Exhibition } from '@/components/exhibition';
export const metadata: Metadata = {
  title: 'Experiments',
  description:
    'An interactive engineering exhibition: recorded AI decisions, simulated security workflows, application requests and aggregate model evaluation.',
  alternates: { canonical: '/explore' },
};
export default function Explore() {
  return (
    <>
      <section className="page-intro section-shell">
        <span className="eyebrow">THE ENGINEERING EXHIBITION</span>
        <h1>
          A closer <em>look.</em>
        </h1>
        <p>
          The interesting part is often beneath the surface. Four small windows into how the work
          actually works.
        </p>
      </section>
      <section className="page-content section-shell">
        <Suspense fallback={<div className="experiment-loading">Opening the exhibition…</div>}>
          <Exhibition />
        </Suspense>
        <div className="explore-links">
          <Link href="/connections">
            <span className="eyebrow">THE SHARED DNA</span>
            <h3>Connections</h3>
            <p>
              Find the technologies and ideas that connect these projects, with a source for every
              relationship.
            </p>
            <ArrowUpRight size={23} />
          </Link>
          <Link href="/evolution">
            <span className="eyebrow">THE JOURNEY</span>
            <h3>Evolution</h3>
            <p>
              Follow the verified academic, professional and public repository milestones behind the
              work.
            </p>
            <ArrowUpRight size={23} />
          </Link>
        </div>
      </section>
    </>
  );
}
