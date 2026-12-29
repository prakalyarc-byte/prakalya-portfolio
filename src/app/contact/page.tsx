import type { Metadata } from 'next';
import { ArrowUpRight, Mail, Download } from 'lucide-react';
import { profile } from '@/content/projects';
import { resumeDocument } from '@/content/profile';
import { CopyButton } from '@/components/shell';
export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact Prakalya K R about internships, graduate engineering roles and suitable opportunities.',
  alternates: { canonical: '/contact' },
};
export default function Contact() {
  return (
    <>
      <section className="page-intro section-shell">
        <span className="eyebrow">THE NEXT CONNECTION</span>
        <h1>
          Good things start
          <br />
          with <em>hello.</em>
        </h1>
        <p>
          A role, a project or a thoughtful conversation.
          <br />
          I’d like to hear from you.
        </p>
      </section>
      <section className="page-content section-shell">
        <div className="contact-layout">
          <div>
            <a className="contact-email" href={`mailto:${profile.email}`}>
              {profile.email}
              <ArrowUpRight />
            </a>
            <div className="contact-actions">
              <a className="button" href={`mailto:${profile.email}`}>
                Send an email
                <Mail size={15} />
              </a>
              <CopyButton text={profile.email} />
            </div>
            <div className="contact-socials">
              <a href={profile.github} target="_blank" rel="noreferrer">
                <span>GitHub / prakalyarc-byte</span>
                <ArrowUpRight size={17} />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <span>LinkedIn / Prakalya K R</span>
                <ArrowUpRight size={17} />
              </a>
              <a href={resumeDocument.href} download>
                <span>Download the résumé</span>
                <Download size={16} />
              </a>
            </div>
          </div>
          <aside className="contact-aside">
            <div>
              <span className="eyebrow">CURRENTLY</span>
              <p>
                <span className="status-dot" />
                {profile.availability}.
              </p>
            </div>
            <div>
              <span className="eyebrow">PREFERRED LOCATIONS</span>
              <p>{profile.locations}</p>
            </div>
            <div>
              <span className="eyebrow">EDUCATION</span>
              <p>
                {profile.degree}
                <br />
                {profile.university}
                <br />
                Expected {profile.graduationMonth}
              </p>
            </div>
            <div>
              <span className="eyebrow">INTERESTS</span>
              <p>
                Software engineering · AI/ML · Agentic AI · Cybersecurity · Full-stack · SRE &
                automation
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
