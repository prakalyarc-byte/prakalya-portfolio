import Link from 'next/link';
import { ArrowDown, ArrowUpRight, ArrowRight } from 'lucide-react';
import { Fingerprint } from '@/components/fingerprint';
import { ProjectList } from '@/components/project-list';
import { Conversation } from '@/components/conversation';
import { Activity } from '@/components/activity';
import { MorphStory } from '@/components/morph-story';
import { projects, profile } from '@/content/projects';

export default function Home() {
  return (
    <>
      <section className="hero section-shell">
        <div className="hero-topline">
          <span className="eyebrow">PRAKALYA K R / ENGINEER IN THE MAKING</span>
          <span className="availability">
            <span className="status-dot" />
            OPEN TO OPPORTUNITIES
          </span>
        </div>
        <div className="hero-main">
          <div className="hero-copy">
            <div className="hero-edition">
              <span className="tiny-cross">✳</span>
              <span>
                THE DIGITAL MIND
                <br />A LIVING ENGINEERING FINGERPRINT
              </span>
            </div>
            <h1>
              Always curious.
              <br />
              Always
              <br />
              <em>creating.</em>
            </h1>
            <p className="hero-description">
              Exploring intelligence, security
              <br className="desktop-break" /> and software through engineering.
            </p>
            <div className="hero-actions">
              <Link href="#selected-work" className="button">
                Explore my work <ArrowDown size={16} />
              </Link>
              <a href="/Prakalya-K-R-Resume.pdf" download className="resume-link">
                Download résumé <ArrowUpRight size={15} />
              </a>
            </div>
            <p className="hero-education">Computer Science · SASTRA University · Class of 2027</p>
          </div>
          <div className="hero-sculpture">
            <Fingerprint />
          </div>
        </div>
        <div className="hero-bottom">
          <span>AN INTERSECTION OF CURIOSITY & CODE</span>
          <p>
            Every project leaves a trace.
            <br />
            Together, they form my fingerprint.
          </p>
          <a href="#selected-work" className="scroll-cue" aria-label="Scroll to selected work">
            <ArrowDown size={17} />
          </a>
        </div>
      </section>
      <section id="selected-work" className="selected-work section-shell">
        <div className="section-heading">
          <div>
            <span className="eyebrow">01 / SELECTED WORK</span>
            <h2>
              Ideas, made <em>real.</em>
            </h2>
          </div>
          <div className="heading-aside">
            <p>
              Four different questions.
              <br />
              One instinct to build.
            </p>
            <Link className="text-link" href="/work">
              View the archive <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
        <ProjectList />
      </section>
      <MorphStory />
      <section className="explore-band section-shell">
        <div className="section-heading">
          <div>
            <span className="eyebrow">02 / BENEATH THE SURFACE</span>
            <h2>
              Don’t just see it.
              <br />
              <em>Take it apart.</em>
            </h2>
          </div>
          <div className="heading-aside">
            <p>
              Follow a request. Replay a decision.
              <br />
              Get closer to the engineering.
            </p>
            <Link href="/explore" className="button button-secondary">
              Enter the exhibition <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
        <div className="experiment-index">
          {projects.map((p, i) => (
            <Link href={`/explore?project=${p.id}#exhibit`} key={p.id}>
              <span className="experiment-no">0{i + 1}</span>
              <span className="experiment-name">
                {p.experiment}
                <small>
                  {p.name} /{' '}
                  {p.id === 'aarta'
                    ? 'SIMULATED'
                    : p.id === 'eco-loop-building-agents'
                      ? 'RECORDED'
                      : p.id === 'pcos-detection'
                        ? 'AGGREGATE EVALUATION'
                        : 'ILLUSTRATIVE REQUEST'}
                </small>
              </span>
              <ArrowUpRight size={24} />
            </Link>
          ))}
        </div>
      </section>
      <section className="about-teaser section-shell">
        <span className="eyebrow">03 / THE PERSON IN THE PATTERN</span>
        <div>
          <h2>
            A curious mind.
            <br />
            An engineer’s <em>instinct.</em>
          </h2>
          <p>
            I’m Prakalya, a computer science student exploring the space where intelligent systems,
            secure software and useful ideas meet. I learn by building, looking beneath the surface,
            and asking what could work better.
          </p>
          <Link className="text-link" href="/about">
            A little more about me <ArrowUpRight size={17} />
          </Link>
          <div className="profile-quick">
            <span>
              SASTRA UNIVERSITY
              <br />
              <strong>B.Tech CSE · 2027</strong>
            </span>
            <span>
              FOCUS
              <br />
              <strong>Cybersecurity & Blockchain Technology</strong>
            </span>
          </div>
        </div>
      </section>
      <section className="conversation-section section-shell">
        <Conversation />
      </section>
      <section className="activity-section section-shell">
        <Activity />
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Person',
            name: profile.name,
            url: 'https://prakalya.dev',
            sameAs: [profile.github, profile.linkedin],
            affiliation: { '@type': 'CollegeOrUniversity', name: profile.university },
            description:
              'Computer science student, graduating in 2027, exploring software engineering, AI and cybersecurity.',
          }),
        }}
      />
      <Link href="/contact" className="floating-contact" aria-label="Contact Prakalya">
        <ArrowRight size={18} />
        <span>LET’S CONNECT</span>
      </Link>
    </>
  );
}
