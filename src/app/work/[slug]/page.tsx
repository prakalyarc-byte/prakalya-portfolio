import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { projects, projectById, sourceUrl, techName } from '@/content/projects';
import { resumeDocument, resumeProjects } from '@/content/profile';
import { UnderHood } from '@/components/under-hood';
import { ProjectArt } from '@/components/project-art';
import { Experiment } from '@/components/experiments';
import { DecisionJournal } from '@/components/decision-journal';
import { ProjectWalkthrough } from '@/components/project-walkthrough';
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.id }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const p = projectById((await params).slug);
  return p
    ? {
        title: p.name,
        description: p.summary,
        alternates: { canonical: `/work/${p.id}` },
        openGraph: {
          title: `${p.name} — Prakalya K R`,
          description: p.summary,
          url: `/work/${p.id}`,
          images: [
            {
              url: `/work/${p.id}/opengraph-image`,
              width: 1200,
              height: 630,
              alt: `${p.name} — Prakalya K R`,
            },
          ],
        },
      }
    : { title: 'Project not found' };
}
export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const p = projectById((await params).slug);
  if (!p) notFound();
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <>
      <section className="case-intro section-shell">
        <div className="breadcrumb">
          <Link href="/work">Work</Link>
          <span>/</span>
          <span>{p.name}</span>
        </div>
        <div className="case-topline">
          <span className="eyebrow">{p.category}</span>
          <span className="eyebrow">{p.year}</span>
        </div>
        <h1>{p.headline}</h1>
        <div className="case-overview">
          <p>{p.summary}</p>
          <div className="case-meta">
            <div>
              <span className="eyebrow">PROJECT</span>
              <strong>{p.name}</strong>
            </div>
            <div>
              <span className="eyebrow">ENGINEERING DNA</span>
              <strong>{Object.keys(p.technologies).slice(0, 4).map(techName).join(' / ')}</strong>
            </div>
            <div>
              <span className="eyebrow">PUBLIC SNAPSHOT</span>
              <strong>{p.commit.slice(0, 7)}</strong>
            </div>
            <div>
              <span className="eyebrow">EXPERIENCE</span>
              <strong>
                {p.id === 'eco-loop-building-agents'
                  ? 'Recorded simulation'
                  : p.id === 'aarta'
                    ? 'Educational research prototype'
                    : p.id === 'pcos-detection'
                      ? 'Academic demonstration'
                      : 'Full-stack application'}
              </strong>
            </div>
          </div>
        </div>
        <p className="small-note">
          Résumé project period · {resumeProjects[p.id].period}.{' '}
          <a href={resumeDocument.href}>Updated résumé ↗</a>
        </p>
        <div className="case-actions">
          <Link className="button" href="#under-the-hood">
            Under the Hood <ArrowRight size={15} />
          </Link>
          <a
            className="text-link"
            href={`https://github.com/prakalyarc-byte/${p.repo}`}
            target="_blank"
            rel="noreferrer"
          >
            View repository <ArrowUpRight size={14} />
          </a>
          {p.demoVideo && (
            <a className="text-link" href={p.demoVideo} target="_blank" rel="noreferrer">
              Demo video · Google Drive <ArrowUpRight size={14} />
            </a>
          )}
        </div>
      </section>
      <div className="section-shell page-content">
        <div className="case-visual" style={{ viewTransitionName: `project-${p.id}` }}>
          {p.screenshots.length ? (
            <div className="case-visual-image" style={{ background: p.background }}>
              <Image
                src={p.screenshots[0].src}
                alt={p.screenshots[0].alt}
                width={1440}
                height={1080}
                priority
                sizes="(max-width: 700px) 100vw, 1100px"
              />
            </div>
          ) : (
            <ProjectArt project={p} />
          )}
          <div className="case-visual-caption">
            <span>
              {p.screenshots.length
                ? 'GENUINE APPLICATION CAPTURE / SOURCE LINKED BELOW'
                : 'PROCEDURAL BUILDING STUDY / ARTISTIC REPRESENTATION'}
            </span>
            <span>
              {p.name.toUpperCase()} / {p.year}
            </span>
          </div>
        </div>
        <div className="case-metrics">
          {p.metrics.map((m) => (
            <div className="case-metric" key={m.label}>
              <strong>{m.value}</strong>
              <span>{m.label}</span>
              <small>
                {m.context} ·{' '}
                <a href={sourceUrl(p, m.source)} target="_blank" rel="noreferrer">
                  Source ↗
                </a>
              </small>
            </div>
          ))}
        </div>
        <section className="case-section">
          <span className="eyebrow">01 / THE QUESTION</span>
          <div>
            <h2>{p.short}</h2>
            <p>{p.problem}</p>
            <ul className="feature-list">
              {p.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <p className="source-note">{p.contribution}</p>
          </div>
        </section>
        <UnderHood project={p} />
        <ProjectWalkthrough project={p.id} />
        <section className="case-section">
          <span className="eyebrow">02 / BEHIND THE BUILD</span>
          <div>
            {p.decisions.map((d) => (
              <div className="decision-item" key={d.title}>
                <h3>{d.title}</h3>
                <p>{d.text}</p>
                <a
                  className="source-link"
                  href={sourceUrl(p, d.source)}
                  target="_blank"
                  rel="noreferrer"
                >
                  Implementation evidence <ArrowUpRight size={12} />
                </a>
              </div>
            ))}
          </div>
        </section>
        <section id="experiment">
          <div className="exhibit-title">
            <div>
              <span className="eyebrow">03 / TRY THE ENGINEERING</span>
              <h2 style={{ marginTop: 20 }}>{p.experiment}</h2>
              <p>{p.experimentDescription}</p>
            </div>
          </div>
          <div className="experiment-shell">
            <Experiment project={p.id} />
          </div>
        </section>
        <section className="case-journal">
          <div className="section-heading">
            <div>
              <span className="eyebrow">INSIDE MY DECISIONS</span>
              <h2>
                The trade-offs,
                <br />
                <em>made visible.</em>
              </h2>
            </div>
            <Link className="text-link" href="/compare">
              Compare this project ↗
            </Link>
          </div>
          <DecisionJournal compact project={p.id} />
        </section>
        <section className="case-section" style={{ marginTop: 50 }}>
          <span className="eyebrow">04 / WHAT COMES NEXT</span>
          <div>
            <h2>A useful next question.</h2>
            <p>{p.next}</p>
            <h3>Limitations, kept visible.</h3>
            <ul className="feature-list">
              {p.limitations.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </div>
        </section>
        <div className="case-next">
          <Link href={`/work/${next.id}`}>
            <span className="eyebrow">NEXT / KEEP EXPLORING</span>
            <h3>{next.name}</h3>
          </Link>
          <Link href={`/work/${next.id}`} aria-label={`Next case study: ${next.name}`}>
            <ArrowUpRight />
          </Link>
        </div>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'SoftwareSourceCode',
            name: p.name,
            description: p.summary,
            codeRepository: `https://github.com/prakalyarc-byte/${p.repo}`,
            url: `https://prakalya.dev/work/${p.id}`,
            programmingLanguage: Object.keys(p.technologies)
              .filter((t) => ['python', 'java', 'typescript'].includes(t))
              .map(techName),
          }),
        }}
      />
    </>
  );
}
