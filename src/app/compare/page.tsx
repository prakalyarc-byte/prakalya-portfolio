import type { Metadata } from 'next';
import Link from 'next/link';
import { ProjectComparison } from '@/components/project-comparison';
export const metadata: Metadata = {
  title: 'Compare Projects',
  description:
    'Compare four reviewed projects across languages, architecture, AI, security, delivery and evaluation, with implementation evidence.',
  alternates: { canonical: '/compare' },
};
export default function Compare() {
  return (
    <>
      <section className="page-intro section-shell">
        <span className="eyebrow">FOUR PROJECTS. CONNECTED CAPABILITIES.</span>
        <h1>
          Different systems.
          <br />
          <em>Connected thinking.</em>
        </h1>
        <p>
          A side-by-side view of what the work demonstrates. Select projects, follow a role, or
          trace the capabilities they share.
        </p>
        <Link className="text-link" href="/decisions">
          Explore the decisions behind the systems ↗
        </Link>
      </section>
      <section className="page-content section-shell">
        <ProjectComparison />
      </section>
    </>
  );
}
