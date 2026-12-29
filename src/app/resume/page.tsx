import type { Metadata } from 'next';
import Link from 'next/link';
import { Download, ArrowUpRight } from 'lucide-react';
import { profile, projects } from '@/content/projects';
import {
  experience,
  certification,
  resumeSkills,
  resumeDocument,
  resumeProjects,
  coursework,
} from '@/content/profile';
import { PrintButton } from '@/components/print-button';
export const metadata: Metadata = {
  title: 'Résumé',
  description:
    'Prakalya K R’s professional résumé: education, internship, engineering projects, skills and certification. Download the public PDF.',
  alternates: { canonical: '/resume' },
};
export default function Resume() {
  return (
    <>
      <section className="page-intro section-shell resume-page">
        <span className="eyebrow">A PROFESSIONAL SNAPSHOT</span>
        <h1>
          The short <em>version.</em>
        </h1>
        <p>
          Engineering work, education and experience.
          <br />
          The details are one click deeper.
        </p>
      </section>
      <section className="page-content section-shell resume-page">
        <div className="resume-toolbar">
          <a className="button" href={resumeDocument.href} download>
            Download résumé
            <Download size={15} />
          </a>
          <PrintButton />
          <Link href="/contact" className="text-link">
            Contact
            <ArrowUpRight size={14} />
          </Link>
        </div>
        <h2 className="resume-name">{profile.name}</h2>
        <p className="small-note">
          <a href={`mailto:${profile.email}`}>{profile.email}</a> · prakalya.dev ·{' '}
          <a href={profile.github}>GitHub</a> · <a href={profile.linkedin}>LinkedIn</a>
        </p>
        <section className="resume-section">
          <span className="eyebrow">EDUCATION</span>
          <div>
            <h3>{profile.university}</h3>
            <small>
              EXPECTED {profile.graduationMonth.toUpperCase()} / CGPA {profile.cgpa}
            </small>
            <p>
              {profile.degree}
              <br />
              {profile.specialization}
            </p>
          </div>
        </section>
        <section className="resume-section">
          <span className="eyebrow">COURSEWORK</span>
          <div>
            <p>{coursework.join(' · ')}</p>
          </div>
        </section>
        <section className="resume-section">
          <span className="eyebrow">EXPERIENCE</span>
          <div>
            <h3>
              {experience.role} · {experience.company}
            </h3>
            <small>{experience.date.toUpperCase()}</small>
            <p>{experience.description}</p>
          </div>
        </section>
        <section className="resume-section">
          <span className="eyebrow">SELECTED PROJECTS</span>
          <div>
            {projects.map((p) => (
              <div key={p.id} className="resume-project">
                <Link href={`/work/${p.id}`}>
                  <h3>{resumeProjects[p.id].name} ↗</h3>
                </Link>
                <small>{resumeProjects[p.id].period}</small>
                <p>{resumeProjects[p.id].summary}</p>
                {p.id === 'eco-loop-building-agents' && (
                  <small>
                    RECORDED SIMULATION / 0.35% ENERGY REDUCTION, WITH COMFORT TRADE-OFF
                  </small>
                )}
                {p.id === 'aarta' && (
                  <small>SIMULATED RESEARCH / NO REAL-WORLD EFFECTIVENESS CLAIM</small>
                )}
                {p.id === 'pcos-detection' && (
                  <small>ACADEMIC EVALUATION / LEAKAGE LIMITATIONS, NO CLINICAL VALIDATION</small>
                )}
              </div>
            ))}
          </div>
        </section>
        <section className="resume-section">
          <span className="eyebrow">SKILLS</span>
          <div>
            {resumeSkills.map((s) => (
              <p key={s.label}>
                <strong>{s.label}:</strong> {s.value}
              </p>
            ))}
          </div>
        </section>
        <section className="resume-section">
          <span className="eyebrow">CERTIFICATION</span>
          <div>
            <h3>{certification.name}</h3>
            <p>
              {certification.organization} · {certification.date}
            </p>
          </div>
        </section>
        <section className="resume-section">
          <span className="eyebrow">AVAILABILITY</span>
          <div>
            <p>
              {profile.availability}.<br />
              Preferred locations: {profile.locations}.
            </p>
          </div>
        </section>
        <p className="small-note">
          Project case studies include source evidence, evaluation context and technical
          limitations.
        </p>
      </section>
    </>
  );
}
