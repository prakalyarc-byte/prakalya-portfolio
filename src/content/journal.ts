import { projects, sourceUrl } from './projects';
import type { ProjectId } from '@/lib/types';

export type Decision = {
  id: string;
  project: ProjectId;
  index: number;
  question: string;
  tradeoff: string;
  contrast: string;
  alternatives?: string;
};
/** Explanations analyze the reviewed implementation, never reconstruct personal intent. */
export const decisions: Decision[] = [
  {
    id: 'permission-before-action',
    project: 'eco-loop-building-agents',
    index: 0,
    question: 'Where should an AI proposal become permission?',
    tradeoff:
      'A separate validation and token-consumption boundary makes the allowed action explicit. It also adds state and rejection paths that the control loop must handle.',
    contrast:
      'A proposal sent directly to the actuator would collapse the decision and permission boundaries. This is an analytical alternative, not a documented experiment.',
  },
  {
    id: 'baseline-and-comfort',
    project: 'eco-loop-building-agents',
    index: 2,
    question: 'What does a small energy saving leave out?',
    tradeoff:
      'Comparing electricity alone misses the recorded comfort trade-off. The stored run saved 0.35% electricity while occupied comfort compliance declined from 99.24% to 98.03%; its comfort-budget flag is false.',
    contrast:
      'An energy-only headline would omit the second objective. Reading both trajectories preserves the measured trade-off.',
  },
  {
    id: 'evidence-travels',
    project: 'aarta',
    index: 0,
    question: 'What should travel between research agents?',
    tradeoff:
      'Typed shared evidence preserves findings and uncertainty across stages. Structured context adds schema and orchestration work, and the evidence itself can still be incomplete.',
    contrast:
      'Passing only a final conclusion would discard the supporting evidence and gaps. This comparison explains the implementation, not a claimed design history.',
  },
  {
    id: 'evaluate-the-gate',
    project: 'aarta',
    index: 2,
    question: 'How do you evaluate a confidence gate honestly?',
    tradeoff:
      'A shared fixture set makes workflow variants comparable, but fixture agreement does not establish real-world security effectiveness. The reproduced known-negative indicator rate remains a visible limitation.',
    contrast:
      'A single aggregate score can obscure which fixture indicators survive each workflow.',
    alternatives:
      'The benchmark explicitly compares AARTA, NoCoT, NoGating and SingleAgent on the same three simulated scenarios.',
  },
  {
    id: 'ownership-on-server',
    project: 'campus-marketplace',
    index: 0,
    question: 'Who gets to decide whether a listing can change?',
    tradeoff:
      'Backend ownership checks keep the rule at the resource boundary, even if the client is bypassed. Authentication alone does not express who owns a particular listing.',
    contrast:
      'A hidden edit control expresses interface state; a service-level ownership check expresses permission. The second boundary is present in the reviewed implementation.',
  },
  {
    id: 'schema-is-code',
    project: 'campus-marketplace',
    index: 1,
    question: 'What makes a database change reproducible?',
    tradeoff:
      'Versioned migrations make schema evolution reviewable alongside code. They also require ordering, compatibility and deployment discipline as the application changes.',
    contrast:
      'Unrecorded manual schema edits would make environment differences harder to trace. This is an implementation analysis of why versioned files are useful.',
  },
  {
    id: 'deployed-is-not-best',
    project: 'pcos-detection',
    index: 0,
    question: 'Is the deployed classifier the highest-scoring one?',
    tradeoff:
      'Naming the actual deployment artifact keeps the application and evaluation story consistent. It prevents a stronger comparison result from being attributed to the served model.',
    contrast:
      'Reporting only the best accuracy would describe a comparison model rather than the supplied Random Forest artifact.',
    alternatives:
      'The recorded comparison evaluates 13 classifiers. Logistic Regression, AdaBoost and XGBoost score 93.58% accuracy on the supplied holdout, above Random Forest’s 92.66%.',
  },
  {
    id: 'evaluation-boundary',
    project: 'pcos-detection',
    index: 1,
    question: 'What can a holdout score actually establish?',
    tradeoff:
      'The supplied holdout supports a recorded academic comparison. Pre-split preprocessing and feature selection, followed by holdout-based model selection, limit the interpretation of its scores.',
    contrast:
      'An independent evaluation would require fitting preprocessing and feature selection within training folds and reserving an untouched evaluation set. This is a future methodology, not a reported result.',
  },
];

export function decisionEvidence(d: Decision) {
  const p = projects.find((p) => p.id === d.project)!;
  const record = p.decisions[d.index];
  return { project: p, record, href: sourceUrl(p, record.source) };
}

export const notes = [
  {
    slug: 'permission-before-action',
    title: 'A proposal is not permission.',
    question: 'Where should an autonomous system enforce its safety boundary?',
    intro:
      'Eco-Loop separates choosing a setpoint from permission to apply it. The interesting boundary is the transition from a proposed action to a validated, single-use token.',
    decisions: ['permission-before-action', 'baseline-and-comfort'],
    diagram: [
      'Observe telemetry',
      'Propose setpoints',
      'Validate deterministically',
      'Consume token',
      'Apply action',
    ],
    conclusion:
      'Inspect both the permission boundary and the objective being optimized. A bounded actuator does not make a particular recorded run better on every outcome.',
    explore:
      'Extend evaluation across buildings and weather periods, while reporting energy and comfort together.',
  },
  {
    slug: 'identity-and-ownership',
    title: 'Identity is only the first question.',
    question: 'How do authentication and authorization meet at a resource?',
    intro:
      'Campus Marketplace pairs Spring Security with service-layer listing rules. Knowing the caller and deciding whether that caller may change a listing are separate responsibilities.',
    decisions: ['ownership-on-server', 'schema-is-code'],
    diagram: [
      'React request',
      'Authentication boundary',
      'Validated controller',
      'Ownership rule',
      'MySQL',
    ],
    conclusion:
      'Trace the request all the way to the rule protecting the resource. A frontend state is useful feedback; the backend remains the enforcing boundary.',
    explore:
      'Exercise unauthenticated, wrong-owner and authorized requests separately, and verify schema migrations in a clean environment.',
  },
  {
    slug: 'beyond-the-best-score',
    title: 'Read the method behind the metric.',
    question: 'What gets lost when a model is summarized by accuracy alone?',
    intro:
      'The PCOS project records a useful academic comparison, with 13 classifiers and a supplied holdout. Reading the evaluation methodology changes what can responsibly be inferred from the headline numbers.',
    decisions: ['deployed-is-not-best', 'evaluation-boundary'],
    diagram: [
      'Supplied records',
      'Preprocessing boundary',
      'Feature selection',
      'Classifier comparison',
      'Qualified interpretation',
    ],
    conclusion:
      'Distinguish the deployed artifact, the comparison winner and the evaluation protocol. None of these academic results establishes clinical validity.',
    explore:
      'Use training-only transformations, nested selection and a genuinely independent evaluation before making generalization claims.',
  },
  {
    slug: 'confidence-and-evidence',
    title: 'Confidence needs a trail.',
    question: 'What should survive a multi-agent research workflow?',
    intro:
      'AARTA carries typed observations, evidence, confidence and validation outcomes through a simulated research workflow. The benchmark makes several orchestration variants inspectable on shared fixtures.',
    decisions: ['evidence-travels', 'evaluate-the-gate'],
    diagram: [
      'Scope validation',
      'Fixture evidence',
      'Structured analysis',
      'Confidence gate',
      'Qualified report',
    ],
    conclusion:
      'A gate can change routing without proving correctness. Preserve the evidence and inspect known-negative behavior alongside aggregate fixture agreement.',
    explore:
      'Broaden independently authored scenarios and evaluate error cases without treating simulated fixture outcomes as operational security performance.',
  },
];
