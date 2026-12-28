import type { Metadata } from 'next';
import { Timeline } from '@/components/timeline';
export const metadata: Metadata = {
  title: 'Evolution',
  description:
    'Verified education, professional and public repository milestones in Prakalya’s engineering journey.',
  alternates: { canonical: '/evolution' },
};
export default function Evolution() {
  return (
    <>
      <section className="page-intro section-shell">
        <span className="eyebrow">THE WORK, OVER TIME</span>
        <h1>
          Always
          <br />
          <em>becoming.</em>
        </h1>
        <p>
          A few documented moments in an ongoing engineering journey. Academic milestones, a first
          internship and the work finding its way into the open.
        </p>
      </section>
      <section className="page-content section-shell">
        <Timeline />
      </section>
    </>
  );
}
