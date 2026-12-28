import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { profile, projects, technologies, sourceUrl } from '@/content/projects';
import { experience, certification, resumeSkills } from '@/content/profile';
import { fingerprintPaths } from '@/lib/fingerprint';
export const metadata: Metadata = {
  title: 'About',
  description:
    'Meet Prakalya K R: SASTRA computer science student, class of 2027, exploring software engineering, intelligent systems and cybersecurity.',
  alternates: { canonical: '/about' },
};
export default function About() {
  return (
    <>
      <section className="page-intro section-shell">
        <span className="eyebrow">THE PERSON IN THE PATTERN</span>
        <h1>
          Curiosity is
          <br />
          the <em>constant.</em>
        </h1>
      </section>
      <section className="page-content section-shell">
        <div className="about-layout">
          <div>
            <div className="about-portrait">
              <svg viewBox="0 0 600 600" aria-hidden="true">
                {fingerprintPaths().map((p, i) => (
                  <path key={i} d={p.d} fill="none" stroke="currentColor" strokeWidth=".6" />
                ))}
              </svg>
              <span className="monogram">PKR</span>
              <span className="eyebrow">PRAKALYA K R / AN ENGINEERING PORTRAIT</span>
            </div>
            <div className="case-actions">
              <a href={profile.github} target="_blank" rel="noreferrer" className="text-link">
                GitHub <ArrowUpRight size={13} />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="text-link">
                LinkedIn <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
          <div className="about-body">
            <p>
              I’m Prakalya K R, a computer science student at SASTRA Deemed to be University,
              specializing in Cybersecurity and Blockchain Technology.
            </p>
            <p>
              My work explores intelligent agents, secure applications and applied machine learning.
              Across a building simulation, a security research prototype, a campus marketplace and
              an academic ML application, the connecting thread is engineering systems that can be
              inspected and understood.
            </p>
            <div className="about-block">
              <span className="eyebrow">EDUCATION / EXPECTED MAY 2027</span>
              <h2>
                Computer science.
                <br />A security perspective.
              </h2>
              <p>
                {profile.degree}
                <br />
                {profile.specialization}
                <br />
                {profile.university}
                <br />
                CGPA: 7.85/10, as listed in the supplied résumé.
              </p>
              <p>
                Coursework includes Data Structures & Algorithms, Database Management Systems,
                Computer Networks, Operating Systems, Design & Analysis of Algorithms, Machine
                Learning and Linux Programming.
              </p>
              <Link className="source-link" href="/resume">
                Professional résumé <ArrowUpRight size={12} />
              </Link>
            </div>
            <div className="about-block">
              <span className="eyebrow">EXPERIENCE / {experience.date.toUpperCase()}</span>
              <h3>{experience.role}</h3>
              <p>
                <strong>{experience.company}</strong>
                <br />
                {experience.description}
              </p>
              <a className="source-link" href={experience.source}>
                Résumé source
                <ArrowUpRight size={12} />
              </a>
            </div>
            <div className="about-block">
              <span className="eyebrow">CERTIFICATION / {certification.date.toUpperCase()}</span>
              <h3>{certification.name}</h3>
              <p>{certification.organization}</p>
              <a className="source-link" href={certification.source}>
                Résumé source
                <ArrowUpRight size={12} />
              </a>
            </div>
            <div className="about-block">
              <span className="eyebrow">WHAT’S NEXT</span>
              <h3>Useful problems. Thoughtful teams.</h3>
              <p>
                Open to suitable internships and graduate full-time opportunities in software
                engineering, AI/ML, agentic AI, cybersecurity, full-stack development, SRE and
                automation. Preferred locations: {profile.locations}.
              </p>
              <Link className="text-link" href="/contact">
                Start a conversation
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </div>
        <div className="skills-evidence">
          <div className="section-heading">
            <div>
              <span className="eyebrow">CAPABILITIES, WITH CONTEXT</span>
              <h2>
                Follow the <em>evidence.</em>
              </h2>
            </div>
            <Link href="/connections" className="text-link">
              Explore the graph
              <ArrowUpRight size={15} />
            </Link>
          </div>
          <div className="skills-table">
            {technologies.map((t) => (
              <div key={t.id} className="skill-cell">
                <strong>{t.name}</strong>
                <div>
                  {projects
                    .filter((p) => t.id in p.technologies)
                    .map((p) => (
                      <a
                        key={p.id}
                        href={sourceUrl(p, p.technologies[t.id])}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {p.name} ↗
                      </a>
                    ))}
                </div>
              </div>
            ))}
          </div>
          <details className="graph-text-list">
            <summary>Additional skills listed in the supplied résumé</summary>
            {resumeSkills.map((s) => (
              <p key={s.label} className="small-note">
                <strong>{s.label}:</strong> {s.value}
              </p>
            ))}
            <a className="source-link" href="/Prakalya-K-R-Resume.pdf">
              Résumé source ↗
            </a>
          </details>
          <p className="small-note" style={{ marginTop: 20 }}>
            Repository evidence shows use in a project, not a proficiency score. Résumé-listed
            skills remain distinct from graph relationships until supported by reviewed project
            source.
          </p>
        </div>
      </section>
    </>
  );
}
