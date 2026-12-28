import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Mark } from '@/components/mark';
export default function NotFound() {
  return (
    <section className="not-found section-shell">
      <span className="eyebrow">AN UNMAPPED CONNECTION</span>
      <h1>
        404<span style={{ fontSize: '.25em' }}>↗</span>
      </h1>
      <h2>A little off the graph.</h2>
      <p>This page hasn’t found its place in the fingerprint. There’s still plenty to explore.</p>
      <Link href="/work" className="button">
        Back to the work
        <ArrowUpRight size={15} />
      </Link>
      <Mark />
    </section>
  );
}
