import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowUpRight,
  Download,
  CodeXml as Github,
  BriefcaseBusiness as Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { profile } from '@/content/projects';
import { experience, certification, resumeDocument, resumeSkills } from '@/content/profile';
import { RecruiterProjects } from '@/components/recruiter-projects';
export const metadata: Metadata = {
  title: 'Recruiter View',
  description:
    'Prakalya K R at a glance: software engineering, AI and cybersecurity projects, education, internship, verified outcomes and résumé.',
  alternates: { canonical: '/recruiter' },
};
export default function Recruiter() {
  return (
    <>
      <section className="recruiter-intro section-shell">
        <div>
          <span className="eyebrow">RECRUITER VIEW / THE ESSENTIALS</span>
          <h1>
            Prakalya <em>K R.</em>
          </h1>
          <p className="recruiter-lede">
            Computer science student building intelligent, secure software.
          </p>
          <p>
            My work spans React and TypeScript, Java and Spring Boot, Python, agent orchestration
            and applied machine learning. I’m looking for internships and graduate engineering
            opportunities.
          </p>
          <div className="personal-links">
            <Link className="button" href="/resume">
              View résumé <ArrowUpRight size={17} />
            </Link>
            <a className="button button-secondary" href={resumeDocument.href} download>
              Download PDF <Download size={17} />
            </a>
          </div>
        </div>
        <aside className="recruiter-contact">
          <span className="availability">
            <span className="status-dot" /> {profile.availability}
          </span>
          <a href={`mailto:${profile.email}`}>
            <Mail size={18} />
            {profile.email}
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer">
            <Github size={18} /> GitHub <ArrowUpRight size={15} />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            <Linkedin size={18} /> LinkedIn <ArrowUpRight size={15} />
          </a>
          <p>
            <MapPin size={18} />
            {profile.locations}
          </p>
          <Link href="/contact" className="text-link">
            Contact <ArrowUpRight size={16} />
          </Link>
        </aside>
      </section>
      <section className="recruiter-facts section-shell" aria-label="Education and experience">
        <article>
          <span className="eyebrow">EDUCATION / MAY 2027</span>
          <h2>B.Tech Computer Science & Engineering</h2>
          <p>
            {profile.university}
            <br />
            {profile.specialization}
          </p>
          <p className="small-note">Expected graduation · {profile.graduationMonth}</p>
        </article>
        <article>
          <span className="eyebrow">EXPERIENCE / {experience.date}</span>
          <h2>{experience.role}</h2>
          <p>
            <strong>{experience.company}</strong>
          </p>
          <p>{experience.description}</p>
          <a href={experience.source} className="source-link">
            Résumé evidence <ArrowUpRight size={14} />
          </a>
        </article>
        <article>
          <span className="eyebrow">CERTIFICATION / {certification.date}</span>
          <h2>{certification.name}</h2>
          <p>{certification.organization}</p>
          <a href={certification.source} className="source-link">
            Résumé evidence <ArrowUpRight size={14} />
          </a>
        </article>
      </section>
      <section className="recruiter-work section-shell">
        <div className="section-heading">
          <div>
            <span className="eyebrow">FOUR FLAGSHIP PROJECTS</span>
            <h2>
              Engineering, <em>with evidence.</em>
            </h2>
          </div>
          <Link className="text-link" href="/connections">
            Inspect technical competencies <ArrowUpRight size={17} />
          </Link>
        </div>
        <RecruiterProjects />
        <div className="recruiter-reading-links">
          <Link className="text-link" href="/compare">
            Compare verified capabilities ↗
          </Link>
          <Link className="text-link" href="/decisions">
            Inside the engineering decisions ↗
          </Link>
        </div>
      </section>
      <section className="recruiter-skills section-shell">
        <h2>Core technical competencies</h2>
        <dl>
          <div>
            <dt>Software & full stack</dt>
            <dd>React, TypeScript, Java, Spring Boot, Spring Security, Django, MySQL, SQLite</dd>
          </div>
          <div>
            <dt>AI & machine learning</dt>
            <dd>
              Python, scikit-learn, pandas, NumPy, FastMCP, agent orchestration and evidence
              retrieval
            </dd>
          </div>
          <div>
            <dt>Delivery & reliability</dt>
            <dd>Docker, GitHub Actions, Flyway and deterministic validation</dd>
          </div>
        </dl>
        <p className="small-note">
          Competencies are linked to reviewed implementation in the{' '}
          <Link href="/connections">Engineering Atlas</Link>, without proficiency scores.
        </p>
        <details className="graph-text-list">
          <summary>Skills from my updated résumé</summary>
          {resumeSkills.map((skill) => (
            <p className="small-note" key={skill.label}>
              <strong>{skill.label}:</strong> {skill.value}
            </p>
          ))}
          <a className="source-link" href={resumeDocument.href}>
            Résumé source ↗
          </a>
        </details>
        <div className="personal-links">
          <Link className="text-link" href="/about">
            About me <ArrowUpRight size={16} />
          </Link>
          <Link className="text-link" href="/evolution">
            Experience timeline <ArrowUpRight size={16} />
          </Link>
          <Link className="text-link" href="/">
            Explore the creative portfolio <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
