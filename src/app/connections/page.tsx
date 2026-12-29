import type { Metadata } from 'next';
import { Connections } from '@/components/connections';
export const metadata: Metadata = {
  title: 'Engineering Atlas — Connections',
  description:
    'Explore the source-backed graph connecting Prakalya’s projects, technologies and engineering capabilities.',
  alternates: { canonical: '/connections' },
};
export default function ConnectionsPage() {
  return (
    <>
      <section className="page-intro section-shell">
        <span className="eyebrow">SOURCE-BACKED / INTERCONNECTED</span>
        <h1>
          The Engineering <em>Atlas.</em>
        </h1>
        <p>
          The same ideas surface in different systems. Follow a connection to see which projects
          share a technology, and exactly where it appears in the source.
        </p>
      </section>
      <section className="page-content section-shell">
        <Connections />
      </section>
    </>
  );
}
