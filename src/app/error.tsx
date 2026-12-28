'use client';
import Link from 'next/link';
import { ArrowUpRight, RotateCcw } from 'lucide-react';
export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="not-found section-shell">
      <span className="eyebrow">A CONNECTION WAS INTERRUPTED</span>
      <h1 style={{ fontSize: 'clamp(65px,9vw,120px)' }}>
        A brief
        <br />
        <em>pause.</em>
      </h1>
      <p>
        This part of the experience couldn’t finish loading. Try opening it again, or head back to
        the work.
      </p>
      <div className="case-actions">
        <button className="button" onClick={reset}>
          Try again
          <RotateCcw size={15} />
        </button>
        <Link className="text-link" href="/work">
          Explore the work
          <ArrowUpRight size={14} />
        </Link>
      </div>
    </section>
  );
}
