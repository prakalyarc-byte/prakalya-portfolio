import { profile, projects, sourceUrl, techName } from '@/content/projects';
import { resumeDocument, resumeSkills, resumeProjects, experience } from '@/content/profile';
import { decisions, decisionEvidence } from '@/content/journal';
export type Answer = { text: string; sources: { label: string; href: string }[] };
export function answerQuestion(input: string): Answer {
  const q = input.trim().slice(0, 400).toLowerCase();
  if (
    /\b(?:cgpa|gpa)\b|grade[ -]?point|academic (?:grades?|scores?)|(?:academic|college|university) marks/.test(
      q,
    )
  )
    return {
      text: 'My academic grade information is not publicly displayed. Please contact me directly for additional academic details.',
      sources: [{ label: 'Contact Prakalya', href: '/contact' }],
    };
  if (!q)
    return {
      text: 'Ask about a project, a technology, my education or availability.',
      sources: [],
    };
  if (/compar(?:e|ison)|shared capabilit|distinct capabilit/.test(q))
    return {
      text: 'Project Comparison places the four reviewed projects side by side across languages, architecture, AI, security, delivery and evaluation. Shared technologies come directly from the source-backed graph; no proficiency scores are assigned.',
      sources: [
        { label: 'Compare projects', href: '/compare' },
        { label: 'Engineering Atlas', href: '/connections' },
      ],
    };
  if (/engineering notes|technical (?:writing|notes)|read.*notes/.test(q))
    return {
      text: 'Engineering Notes contains source-linked implementation readings on agent permission boundaries, authentication and ownership, model evaluation, and confidence with evidence. They analyze the reviewed work without inferring undocumented personal intent.',
      sources: [{ label: 'Engineering Notes', href: '/notes' }],
    };
  if (
    /decision|trade.?off|chosen approach|architectural choice/.test(q) &&
    !/validate.*decision/.test(q)
  ) {
    const project = projects.find((p) => q.includes(p.id.split('-')[0]));
    const records = decisions.filter((d) => !project || d.project === project.id).slice(0, 2);
    return {
      text:
        records
          .map((d) => {
            const { record } = decisionEvidence(d);
            return `${record.text} ${d.tradeoff}`;
          })
          .join(' ') +
        ' These are implementation analyses; undocumented personal reasoning is not inferred.',
      sources: records.map((d) => ({ label: d.question, href: `/decisions#${d.id}` })),
    };
  }
  if (/constellation/.test(q))
    return {
      text: 'Constellation View is an optional presentation of the same reviewed project–technology graph. Project hubs and measured labels preserve its evidence; narrow screens use a touch-friendly focused map. Python connects Eco-Loop, AARTA and PCOS Detection.',
      sources: [{ label: 'Engineering Atlas', href: '/connections' }],
    };
  if (/linkedin|linked.in|professional (?:profile|network)/.test(q))
    return {
      text: `${profile.name}’s LinkedIn profile is ${profile.linkedin}. You can also explore the reviewed engineering work on GitHub.`,
      sources: [
        { label: 'LinkedIn profile', href: profile.linkedin },
        { label: 'GitHub', href: profile.github },
      ],
    };
  if (/résumé|resume|cv\b/.test(q) && /skills|technolog/.test(q))
    return {
      text: resumeSkills.map((skill) => `${skill.label}: ${skill.value}.`).join(' '),
      sources: [
        { label: 'Updated résumé', href: resumeDocument.href },
        { label: 'Project-backed relationships', href: '/connections' },
      ],
    };
  const datedProject = projects.find((project) => q.includes(project.id.split('-')[0]));
  if (datedProject && /\b(?:when|period|timeline|dates?)\b/.test(q))
    return {
      text: `The updated résumé lists ${datedProject.name} for ${resumeProjects[datedProject.id].period}. This is the résumé’s development period, separate from public repository creation and reviewed snapshot dates.`,
      sources: [
        { label: 'Updated résumé', href: resumeDocument.href },
        { label: 'Project case study', href: `/work/${datedProject.id}` },
      ],
    };
  if (/strongest|core.*skill|technical skill/.test(q))
    return {
      text: 'My reviewed projects demonstrate Python and agent orchestration in Eco-Loop and AARTA, React / TypeScript and Spring Boot in Campus Marketplace, and Django / scikit-learn in the PCOS academic project. These are source-backed examples of use, rather than proficiency scores.',
      sources: projects.map((p) => ({ label: p.name, href: `/work/${p.id}` })),
    };
  if (/sre|automation|devops|reliability/.test(q))
    return {
      text: 'Eco-Loop demonstrates deterministic checks before recorded HVAC actions, Docker packaging and an auditable control loop. Campus Marketplace uses Docker, GitHub Actions and Flyway for build, test and database delivery. These repository examples do not establish experience operating production SRE systems.',
      sources: [
        { label: 'Eco-Loop validation', href: sourceUrl(projects[0], 'worker/tools.py') },
        { label: 'Marketplace delivery', href: '/work/campus-marketplace' },
      ],
    };
  if (/graduate|graduation|university|education|degree/.test(q))
    return {
      text: `${profile.name} is pursuing ${profile.degree}, specializing in ${profile.specialization}, at ${profile.university}. Expected graduation: ${profile.graduationMonth}.`,
      sources: [
        { label: 'Public résumé', href: resumeDocument.href },
        { label: 'About Prakalya', href: '/about' },
      ],
    };
  if (/résumé|resume|download|cv\b/.test(q))
    return {
      text: 'The public résumé is available as a PDF. It includes education, the web development internship, projects, skills and certification.',
      sources: [
        { label: 'Download résumé', href: resumeDocument.href },
        { label: 'Professional summary', href: '/resume' },
      ],
    };
  if (/contact|email|opportunit|internship|available|location/.test(q))
    return {
      text: `Prakalya is open to internships and graduate full-time opportunities. Preferred locations: ${profile.locations}. Reach her at ${profile.email}. In ${experience.date}, she worked as a ${experience.role} at ${experience.company} on a responsive Employee Task Management Dashboard, MySQL operations and Apache deployment.`,
      sources: [
        { label: 'Contact & availability', href: '/contact' },
        { label: 'Résumé', href: '/resume' },
        { label: 'LinkedIn profile', href: profile.linkedin },
      ],
    };
  if (/python/.test(q)) {
    const ps = projects.filter((p) => 'python' in p.technologies);
    return {
      text: `Python appears in ${ps.map((p) => p.name).join(', ')}. These span an EnergyPlus decision loop, an educational multi-agent security prototype and an academic Django / ML application.`,
      sources: ps.map((p) => ({
        label: `${p.name} · Python evidence`,
        href: sourceUrl(p, p.technologies.python),
      })),
    };
  }
  if (/eco|hvac|comfort|setpoint|deadband|validate.*decision/.test(q)) {
    const p = projects[0];
    return {
      text: 'Eco-Loop validates proposed HVAC setpoints deterministically before issuing a single-use action token. Checks include occupancy-specific bounds, at least a 2°C deadband and movement limits when current setpoints are in range. apply_setpoints consumes the token. The recorded qwen2.5:1.5b run saved 0.35% electricity, but comfort compliance fell from 99.24% to 98.03% and its comfort-budget flag is false. Those results predate the current Groq / Qwen3 configuration.',
      sources: [
        { label: 'Safety implementation', href: sourceUrl(p, 'worker/tools.py') },
        { label: 'Recorded results', href: sourceUrl(p, 'web/demo-run.json') },
        { label: 'Eco-Loop case study', href: '/work/eco-loop-building-agents' },
      ],
    };
  }
  if (/aarta|cyber|security|gating|scope/.test(q) && !/market|authentication|jwt/.test(q)) {
    const p = projects[1];
    return {
      text: 'AARTA is an educational cybersecurity research prototype. Its agents share structured evidence across scope validation, reconnaissance, analysis, confidence gating, simulated validation and reporting. It uses Pydantic, evidence retrieval and SQLite history. Four research variants are compared on three hand-authored scenarios. Fixture agreement is not real-world detection effectiveness. Campus Marketplace also demonstrates backend authentication and listing-ownership checks.',
      sources: [
        { label: 'AARTA architecture', href: sourceUrl(p, 'ARCHITECTURE.md') },
        { label: 'Benchmark definitions', href: sourceUrl(p, 'aarta/benchmark.py') },
        { label: 'Marketplace case study', href: '/work/campus-marketplace' },
      ],
    };
  }
  if (/market|spring|react|authentication|jwt|full.stack|java\b/.test(q)) {
    const p = projects[2];
    return {
      text: 'Campus Marketplace combines React / TypeScript with Java 21, Spring Boot, Spring Security, JWTs and MySQL. It implements registration, email verification, listings, validated images, search, wishlists and moderation. Ownership is checked in backend services. Flyway versions the database; Docker and GitHub Actions support delivery. Payments, live chat and enrollment verification are not implemented.',
      sources: [
        { label: 'Security configuration', href: sourceUrl(p, p.sources[2].path) },
        { label: 'Listing ownership rules', href: sourceUrl(p, p.sources[1].path) },
        { label: 'Case study', href: '/work/campus-marketplace' },
      ],
    };
  }
  if (/pcos|classifier|random forest|accuracy|model|machine learning|\bml\b|diet/.test(q)) {
    const p = projects[3];
    return {
      text: 'The PCOS academic project evaluates 13 classifiers and deploys the supplied Random Forest, which scores 92.66% accuracy and 0.9680 ROC-AUC on 109 supplied holdout records. Logistic Regression, AdaBoost and XGBoost each score 93.58% accuracy on that same holdout. Pre-split imputation and feature selection, plus model selection on the holdout, can inflate these results. There is no independent clinical validation. The meal planner is rule-based. The portfolio offers aggregate exploration and no health inference.',
      sources: [
        { label: 'Model card & limitations', href: sourceUrl(p, 'MODEL_CARD.md') },
        {
          label: 'All classifier results',
          href: sourceUrl(p, 'docs/evaluation/model-comparison.csv'),
        },
        { label: 'Model observatory', href: '/explore?project=pcos-detection#exhibit' },
      ],
    };
  }
  if (/\bai\b|agent|intelligen/.test(q))
    return {
      text: 'Eco-Loop explores bounded autonomous HVAC decisions. AARTA explores evidence-grounded multi-agent workflows in simulated security scenarios. PCOS Detection applies classical machine learning in an academic Django application. Each case study links to its implementation and limitations.',
      sources: [projects[0], projects[1], projects[3]].map((p) => ({
        label: p.name,
        href: `/work/${p.id}`,
      })),
    };
  const tech = projects.filter((p) =>
    Object.keys(p.technologies).some((t) => techName(t).toLowerCase().includes(q)),
  );
  if (tech.length)
    return {
      text: `${tech.map((p) => p.name).join(', ')} include this technology in the reviewed public implementation. Follow the case studies for its role and source evidence.`,
      sources: tech.map((p) => ({ label: p.name, href: `/work/${p.id}` })),
    };
  return {
    text: 'I don’t have enough reviewed evidence to answer that. Try asking about the four projects, Python, authentication, model evaluation, education or availability. You can also contact Prakalya directly.',
    sources: [
      { label: 'Reviewed work', href: '/work' },
      { label: 'Contact Prakalya', href: '/contact' },
    ],
  };
}
