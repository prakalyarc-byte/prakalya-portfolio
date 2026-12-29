import type { Metadata } from 'next';
import { ProjectList } from '@/components/project-list';
import Link from 'next/link';
export const metadata: Metadata = {
  title: 'Selected work',
  description:
    'Four source-linked engineering case studies spanning agentic AI, security, full-stack software and applied machine learning.',
  alternates: { canonical: '/work' },
};
export default function Work() {
  return (
    <>
      <section className="page-intro section-shell">
        <span className="eyebrow">THE WORK / 2026</span>
        <h1>
          Curiosity,
          <br />
          <em>in practice.</em>
        </h1>
        <p>
          Different problems. Connected thinking. A closer look at the systems I’ve built, the
          decisions behind them, and the evidence that keeps the story honest.
        </p>
        <div className="personal-links">
          <Link className="text-link" href="/compare">
            Compare the four projects ↗
          </Link>
          <Link className="text-link" href="/decisions">
            Explore engineering decisions ↗
          </Link>
        </div>
      </section>
      <section className="page-content section-shell work-page">
        <ProjectList archive />
      </section>
    </>
  );
}
