import Link from 'next/link';
import {
  ArrowDown,
  ArrowUpRight,
  ArrowRight,
  CodeXml as Github,
  BriefcaseBusiness as Linkedin,
  Fingerprint as FingerprintIcon,
  Layers3,
  FlaskConical,
  Network,
} from 'lucide-react';
import { Fingerprint } from './fingerprint';
import { ProjectList } from './project-list';
import { MorphStory } from './morph-story';
import { Conversation } from './conversation';
import { Activity } from './activity';
import { projects, profile, sourceUrl } from '@/content/projects';
import { experience, certification, resumeDocument } from '@/content/profile';
import { decisions, decisionEvidence, notes } from '@/content/journal';

export function HomeExhibition() {
  const glimpses = [
    { value: '04', label: 'Flagship projects', context: 'Software · AI · security', href: '/work' },
    {
      value: '168',
      label: 'Validated HVAC actions',
      context: 'Eco-Loop · recorded simulation',
      href: sourceUrl(projects[0], 'web/demo-run.json'),
    },
    {
      value: '04',
      label: 'Agentic architectures',
      context: 'AARTA · simulated benchmark',
      href: sourceUrl(projects[1], 'aarta/benchmark.py'),
    },
    {
      value: '13',
      label: 'Evaluated classifiers',
      context: 'PCOS · academic evaluation',
      href: sourceUrl(projects[3], 'docs/evaluation/model-comparison.csv'),
    },
  ];
  return (
    <>
      <section className="hero exhibition-hero section-shell">
        <div className="hero-topline">
          <span className="eyebrow">THE DIGITAL MIND / AN ENGINEERING EXHIBITION</span>
          <span className="availability">
            <span className="status-dot" /> Open to opportunities
          </span>
        </div>
        <div className="hero-main">
          <div className="hero-copy">
            <span className="hero-edition">
              <FingerprintIcon size={20} /> CURIOUS BY NATURE. ENGINEER BY PRACTICE.
            </span>
            <h1>
              Prakalya <em>K R.</em>
            </h1>
            <h2 className="hero-role">
              Engineering intelligent,
              <br />
              secure systems.
            </h2>
            <p className="hero-description">
              Computer science student building thoughtful software, intelligent agents and secure
              applications.
            </p>
            <div className="hero-actions">
              <Link className="button" href="#selected-work">
                Explore my work <ArrowDown size={17} />
              </Link>
              <Link href="/resume" className="button button-secondary">
                View résumé <ArrowUpRight size={17} />
              </Link>
            </div>
            <div className="hero-socials">
              <a href={profile.github} target="_blank" rel="noreferrer">
                <Github size={17} /> GitHub <ArrowUpRight size={13} />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <Linkedin size={17} /> LinkedIn <ArrowUpRight size={13} />
              </a>
              <a href={resumeDocument.href} className="resume-link" download>
                Download résumé <ArrowUpRight size={14} />
              </a>
            </div>
            <p className="hero-education">
              {profile.university} · Class of {profile.graduation}
              <br />
              <span>Software Engineering · AI & ML · Cybersecurity</span>
            </p>
          </div>
          <div className="hero-sculpture">
            <div className="sculpture-edition">
              <span>01 / THE ENGINEERING FINGERPRINT</span>
              <span>LIVE GENERATIVE STUDY</span>
            </div>
            <Fingerprint />
            <p className="sculpture-caption">
              A source-backed portrait of how my work connects.
              <span>Always curious. Always creating.</span>
            </p>
          </div>
        </div>
        <div className="hero-bottom">
          <span>EXPLORE THE MIND BEHIND THE SYSTEMS</span>
          <p>
            Four projects. Shared ideas.
            <br />
            Every connection has a source.
          </p>
          <a
            href="#at-a-glance"
            className="scroll-cue"
            aria-label="Discover engineering at a glance"
          >
            <ArrowDown size={20} />
          </a>
        </div>
      </section>
      <section
        className="engineering-glance section-shell"
        id="at-a-glance"
        aria-label="Engineering at a glance"
      >
        <div className="glance-heading">
          <span className="eyebrow">ENGINEERING AT A GLANCE</span>
          <p>Small details. Substantial engineering.</p>
        </div>
        <div className="glance-metrics">
          {glimpses.map((m) => (
            <a href={m.href} key={m.label} className="glance-metric" data-reveal>
              <span className="glance-value">
                {m.value}
                <ArrowUpRight size={19} />
              </span>
              <strong>{m.label}</strong>
              <span>{m.context}</span>
            </a>
          ))}
        </div>
        <p className="small-note">
          Project-specific evidence, rather than claims of production impact. Open any result for
          its context.
        </p>
      </section>
      <section id="selected-work" className="selected-work section-shell">
        <div className="section-heading" data-reveal>
          <div>
            <span className="eyebrow">01 / SELECTED WORK</span>
            <h2>
              Different questions.
              <br />
              <em>One engineering instinct.</em>
            </h2>
          </div>
          <div className="heading-aside">
            <p>From a room’s thermostat to an application’s trust boundary.</p>
            <Link href="/work" className="text-link">
              Explore the archive <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
        <ProjectList />
      </section>
      <MorphStory />
      <section className="atlas-entrance section-shell" data-reveal>
        <div>
          <span className="eyebrow">02 / THE ENGINEERING ATLAS</span>
          <h2>
            Follow a thread.
            <br />
            <em>Find the connections.</em>
          </h2>
          <p>
            Explore the languages, systems and capabilities connecting these projects. Every
            relationship leads to implementation evidence.
          </p>
          <Link className="button button-secondary" href="/connections">
            Enter the Atlas <Network size={18} />
          </Link>
        </div>
        <Link href="/connections" className="atlas-preview">
          <span className="atlas-preview-caption">A SOURCE-BACKED MAP</span>
          <div className="atlas-preview-map">
            <span className="atlas-preview-hub">Python</span>
            <div>
              {projects
                .filter((p) => 'python' in p.technologies)
                .map((p) => (
                  <span key={p.id}>
                    <i style={{ background: p.accent }} />
                    {p.name}
                  </span>
                ))}
            </div>
          </div>
          <span className="small-note">
            One technology. Three project contexts. <ArrowUpRight size={17} />
          </span>
        </Link>
      </section>
      <section className="journal-entrance section-shell" id="inside-my-decisions">
        <div className="section-heading" data-reveal>
          <div>
            <span className="eyebrow">INSIDE MY DECISIONS</span>
            <h2>
              Beyond the build.
              <br />
              <em>Inside the reasoning.</em>
            </h2>
          </div>
          <div className="heading-aside">
            <p>Trace a boundary, weigh a trade-off, follow the evidence.</p>
            <Link className="text-link" href="/decisions">
              Open the decision journal <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
        <div className="journal-preview-grid">
          {decisions
            .filter((_, i) => i % 2 === 0)
            .map((d, i) => {
              const { project: p } = decisionEvidence(d);
              return (
                <Link
                  key={d.id}
                  href={`/decisions#${d.id}`}
                  className="journal-preview-card"
                  style={{ '--project-accent': p.accent } as React.CSSProperties}
                >
                  <span className="eyebrow">
                    0{i + 1} / {p.name}
                  </span>
                  <h3>{d.question}</h3>
                  <span>
                    Implementation analysis <ArrowUpRight size={17} />
                  </span>
                </Link>
              );
            })}
        </div>
        <div className="comparison-invitation">
          <p>
            <span className="eyebrow">FOUR PROJECTS. CONNECTED CAPABILITIES.</span>
            <strong>See what the systems share.</strong>
          </p>
          <Link href="/compare" className="button button-secondary">
            Compare the projects <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
      <section className="explore-band section-shell" data-reveal>
        <div className="section-heading">
          <div>
            <span className="eyebrow">03 / THE ENGINEERING LAB</span>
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
              Explore the work from the inside.
            </p>
            <Link href="/explore" className="button button-secondary">
              Enter the exhibition <FlaskConical size={18} />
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
      <section className="notes-entrance section-shell" data-reveal>
        <div className="section-heading">
          <div>
            <span className="eyebrow">ENGINEERING NOTES</span>
            <h2>
              Ideas worth
              <br />
              <em>taking apart.</em>
            </h2>
          </div>
          <Link className="text-link" href="/notes">
            Read all four notes <ArrowUpRight size={17} />
          </Link>
        </div>
        <div className="home-notes">
          {notes.slice(0, 2).map((n, i) => (
            <Link href={`/notes/${n.slug}`} key={n.slug}>
              <span className="eyebrow">NOTE 0{i + 1} / IMPLEMENTATION STUDY</span>
              <h3>{n.title}</h3>
              <p>{n.question}</p>
              <ArrowUpRight size={22} />
            </Link>
          ))}
        </div>
      </section>
      <section className="behind-mind section-shell" data-reveal>
        <div className="mind-monogram" aria-label="Prakalya K R monogram">
          <span className="eyebrow">BEHIND THE MIND</span>
          <span className="monogram-letters">
            p<span>kr.</span>
          </span>
          <span className="small-note">Curiosity, with a point of view.</span>
        </div>
        <div>
          <span className="eyebrow">04 / MEET PRAKALYA</span>
          <h2>
            Thoughtful systems.
            <br />
            <em>A curious person.</em>
          </h2>
          <p>
            I’m studying computer science at SASTRA, with a specialization in Cybersecurity and
            Blockchain Technology. My projects explore intelligent agents, secure web applications
            and applied machine learning.
          </p>
          <p>
            I’m looking for teams where I can keep building, inspecting and improving useful
            software.
          </p>
          <div className="experience-note">
            <Layers3 size={20} />
            <div>
              <strong>
                {experience.role} · {experience.company}
              </strong>
              <span>{experience.date} · Responsive dashboards, PHP & MySQL</span>
            </div>
          </div>
          <div className="personal-links">
            <Link href="/about" className="text-link">
              Behind the mind <ArrowUpRight size={16} />
            </Link>
            <Link href="/evolution" className="text-link">
              My evolution <ArrowRight size={16} />
            </Link>
            <Link href="/recruiter" className="text-link">
              Recruiter view <ArrowUpRight size={16} />
            </Link>
          </div>
          <p className="small-note">
            {certification.name} · {certification.organization}
          </p>
        </div>
      </section>
      <section className="conversation-section section-shell" id="ask-prakalya">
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
    </>
  );
}
