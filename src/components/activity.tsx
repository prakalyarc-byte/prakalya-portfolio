'use client';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { activitySnapshot, reviewedAt, type ActivityItem } from '@/content/activity';
import { projects, techName } from '@/content/projects';
export function Activity() {
  const [data, setData] = useState({
    source: 'snapshot',
    checkedAt: reviewedAt,
    items: activitySnapshot,
  });
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const abort = new AbortController();
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          observer.disconnect();
          fetch('/api/activity', { signal: abort.signal })
            .then((r) => {
              if (!r.ok) throw new Error();
              return r.json();
            })
            .then((d) => {
              if (
                Array.isArray(d.items) &&
                d.items.length <= 10 &&
                ['github', 'snapshot'].includes(d.source) &&
                typeof d.checkedAt === 'string' &&
                Number.isFinite(Date.parse(d.checkedAt)) &&
                d.items.every(
                  (item: ActivityItem) =>
                    item &&
                    activitySnapshot.some(
                      (reviewed) => reviewed.name === item.name && reviewed.url === item.url,
                    ) &&
                    typeof item.language === 'string' &&
                    item.language.length <= 40 &&
                    typeof item.pushedAt === 'string' &&
                    Number.isFinite(Date.parse(item.pushedAt)),
                )
              )
                setData(d);
            })
            .catch(() => {});
        }
      },
      { rootMargin: '100px' },
    );
    if (root.current) observer.observe(root.current);
    return () => {
      abort.abort();
      observer.disconnect();
    };
  }, []);
  return (
    <div ref={root}>
      <div className="activity-heading">
        <div>
          <span className="eyebrow">05 / IN PROGRESS</span>
          <h2>
            Still <em>building.</em>
          </h2>
        </div>
        <span className="small-note">
          {data.source === 'github'
            ? 'Public GitHub · cached hourly'
            : 'Reviewed snapshot · GitHub fallback'}
          <br />
          Checked{' '}
          {new Date(data.checkedAt).toLocaleDateString('en-GB', {
            timeZone: 'UTC',
            day: 'numeric',
            month: 'short',
            year: 'numeric',
          })}
        </span>
      </div>
      <div className="activity-list">
        {[...data.items]
          .sort((a: ActivityItem, b: ActivityItem) => b.pushedAt.localeCompare(a.pushedAt))
          .map((item) => (
            <a key={item.name} href={item.url} target="_blank" rel="noreferrer">
              <span>
                <span className="status-dot" />
                {item.name}
              </span>
              <span className="activity-stack">
                <strong>
                  {Object.keys(projects.find((p) => p.repo === item.name)?.technologies ?? {})
                    .slice(0, 3)
                    .map(techName)
                    .join(' · ')}
                </strong>
                <small>GitHub primary language: {item.language}</small>
              </span>
              <time dateTime={item.pushedAt}>
                Pushed{' '}
                {new Date(item.pushedAt).toLocaleDateString('en-GB', {
                  timeZone: 'UTC',
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </time>
              <ArrowUpRight size={16} />
            </a>
          ))}
      </div>
      <p className="small-note">
        Repository push dates describe public activity, not project inception. New work enters the
        fingerprint after review.
      </p>
    </div>
  );
}
