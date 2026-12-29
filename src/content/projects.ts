import type { Project, Technology, Discipline } from '@/lib/types';

export const profile = {
  name: 'Prakalya K R',
  email: 'prakalyarc@gmail.com',
  github: 'https://github.com/prakalyarc-byte',
  linkedin: 'https://www.linkedin.com/in/prakalya-k-r/',
  university: 'SASTRA Deemed University',
  degree: 'B.Tech Computer Science and Engineering',
  specialization: 'Cybersecurity and Blockchain Technology',
  graduation: '2027',
  graduationMonth: 'May 2027',
  cgpa: '7.85/10',
  availability: 'Open to internships & graduate opportunities',
  locations: 'Hyderabad, Bengaluru & Tamil Nadu',
};

export const disciplines: Discipline[] = [
  'All work',
  'Software engineering',
  'AI & machine learning',
  'Cybersecurity',
  'Full-stack engineering',
  'SRE & automation',
];

export const technologies: Technology[] = [
  { id: 'python', name: 'Python', kind: 'language' },
  { id: 'typescript', name: 'TypeScript', kind: 'language' },
  { id: 'java', name: 'Java', kind: 'language' },
  { id: 'react', name: 'React', kind: 'framework' },
  { id: 'spring', name: 'Spring Boot', kind: 'framework' },
  { id: 'django', name: 'Django', kind: 'framework' },
  { id: 'streamlit', name: 'Streamlit', kind: 'framework' },
  { id: 'pydantic', name: 'Pydantic', kind: 'framework' },
  { id: 'sklearn', name: 'scikit-learn', kind: 'framework' },
  { id: 'pandas', name: 'pandas', kind: 'framework' },
  { id: 'numpy', name: 'NumPy', kind: 'framework' },
  { id: 'sqlite', name: 'SQLite', kind: 'database' },
  { id: 'mysql', name: 'MySQL', kind: 'database' },
  { id: 'docker', name: 'Docker', kind: 'infrastructure' },
  { id: 'github-actions', name: 'GitHub Actions', kind: 'infrastructure' },
  { id: 'energyplus', name: 'EnergyPlus', kind: 'infrastructure' },
  { id: 'fastmcp', name: 'FastMCP', kind: 'framework' },
  { id: 'flyway', name: 'Flyway', kind: 'infrastructure' },
  { id: 'jwt', name: 'JWT authentication', kind: 'capability' },
  { id: 'agents', name: 'Agent orchestration', kind: 'capability' },
  { id: 'rag', name: 'Evidence retrieval', kind: 'capability' },
  { id: 'validation', name: 'Deterministic validation', kind: 'capability' },
  { id: 'ml', name: 'Machine learning', kind: 'capability' },
];

const campusJava = 'backend/src/main/java/com/campusmarketplace/';
export const projects: Project[] = [
  {
    id: 'eco-loop-building-agents',
    demoVideo: 'https://drive.google.com/file/d/1q4T2th_b2sd2bHDMqjXnl5n1nQI39Pkl/view',
    repo: 'eco-loop-building-agents',
    commit: '33659ce90baa6be78bf6964666a34f3719f984bd',
    name: 'Eco-Loop',
    short: 'Intelligence, with boundaries.',
    category: 'AGENTIC AI / AUTONOMOUS SYSTEMS',
    year: '2026',
    accent: '#23715f',
    background: '#dfe8e3',
    headline: 'A building that listens. An agent that checks.',
    summary:
      'An agent-driven building simulation connecting environmental telemetry, AI decisions and deterministic controls.',
    problem:
      'How can an autonomous controller adjust a building’s HVAC setpoints while preserving comfort and keeping every action accountable? Eco-Loop connects EnergyPlus telemetry to a bounded decision loop, then validates a proposal before it reaches the actuator.',
    disciplines: ['AI & machine learning', 'SRE & automation', 'Software engineering'],
    technologies: {
      python: 'pyproject.toml',
      energyplus: 'worker/run.py',
      fastmcp: 'worker/tools.py',
      docker: 'Dockerfile',
      agents: 'worker/run.py',
      validation: 'worker/tools.py',
    },
    features: [
      'Local EnergyPlus simulation and telemetry',
      'Six FastMCP tools for observation and control',
      'Groq-primary transport with bounded Ollama fallback',
      'Single-use action tokens and deterministic safety checks',
      'Baseline / optimized recorded-run comparison',
    ],
    decisions: [
      {
        title: 'A proposal is not permission',
        text: 'evaluate_action checks the proposal before issuing a single-use token. apply_setpoints consumes that token, so an unchecked or already-used action cannot be applied.',
        source: 'worker/tools.py',
      },
      {
        title: 'Keep the control boundary local',
        text: 'EnergyPlus, telemetry, deterministic validation and actuation run locally. The current primary decision model is GroqCloud openai/gpt-oss-120b; Ollama qwen3:8b is a bounded fallback.',
        source: 'worker/run.py',
      },
      {
        title: 'Measure against a baseline',
        text: 'The stored replay compares the same building and weather period. Those measurements predate the current provider defaults and are not evidence of a new GPT-OSS run.',
        source: 'README.md',
      },
    ],
    limitations: [
      'One building and one London weather week; findings do not establish general building performance.',
      'The £0.28/kWh tariff is an estimate. Carbon covers operation only.',
      'Comfort compliance decreases from 99.24% to 98.03%; the recorded comfort_budget_pass flag is false even though thermal_comfort_pass is true.',
      'The recorded run uses qwen2.5:1.5b and predates the current Groq / Qwen3 defaults.',
      'Building geometry in this portfolio is an artistic representation.',
    ],
    next: 'Repeat the evaluation across weather periods and building models, and record a run using the current provider configuration.',
    contribution:
      'Public repository authored under Prakalya’s GitHub profile. This case study describes the implementation; it does not assign unverified team contributions.',
    metrics: [
      {
        value: '98.03%',
        label: 'occupied comfort compliance',
        context: 'Recorded simulation · PMV within the project’s comfort band',
        source: 'web/demo-run.json',
      },
      {
        value: '168',
        label: 'validated actions',
        context: 'Previously recorded simulation; not the current provider configuration',
        source: 'web/demo-run.json',
      },
      {
        value: '0.35%',
        label: 'electricity reduction',
        context: '853.05 → 850.05 kWh · one building / one weather week',
        source: 'web/demo-run.json',
      },
    ],
    sources: [
      { path: 'worker/tools.py', label: 'Validation & the six MCP tools', startLine: 165 },
      { path: 'worker/run.py', label: 'Decision transport & simulation loop' },
      { path: 'web/architecture.md', label: 'System architecture' },
      { path: 'web/demo-run.json', label: 'Original recorded simulation' },
      { path: 'worker/test_worker.py', label: 'Upstream test source (not rerun here)' },
    ],
    architecture: [
      {
        id: 'simulation',
        name: 'EnergyPlus',
        role: 'Produces building and zone measurements from the configured model and weather.',
        source: 'worker/run.py',
      },
      {
        id: 'telemetry',
        name: 'Telemetry',
        role: 'read_telemetry exposes temperatures, occupancy, comfort and energy to the decision loop.',
        source: 'worker/tools.py',
      },
      {
        id: 'decision',
        name: 'Decision model',
        role: 'Proposes heating and cooling setpoints using current observations. A proposal alone cannot actuate.',
        source: 'worker/run.py',
      },
      {
        id: 'gate',
        name: 'Safety gate',
        role: 'Deterministically checks a minimum 2°C deadband and at most 1°C movement per decision.',
        source: 'worker/tools.py',
      },
      {
        id: 'actuator',
        name: 'Actuation',
        role: 'Consumes a validated single-use action token and applies the approved setpoints.',
        source: 'worker/tools.py',
      },
    ],
    screenshots: [
      {
        src: '/images/eco-dashboard.webp',
        alt: 'Genuine Eco-Loop dashboard served locally from the reviewed public commit with the original recorded EnergyPlus replay',
        source: 'web/index.html',
      },
    ],
    experiment: 'AI Decision Replay',
    experimentDescription:
      'Scrub a recorded simulation. Follow the telemetry, the setpoint and the validation boundary.',
    published: '2026-07-26',
  },
  {
    id: 'aarta',
    repo: 'AARTA',
    commit: 'bb3934a365cb8fd21d9c871cc7478707026029ba',
    name: 'AARTA',
    short: 'Evidence before action.',
    category: 'CYBERSECURITY / MULTI-AGENT RESEARCH',
    year: '2026',
    accent: '#7351a8',
    background: '#e6e2ec',
    headline: 'Many agents. One accountable workflow.',
    summary:
      'An educational security research prototype exploring evidence-grounded agents, scope validation and confidence gating.',
    problem:
      'An agent workflow needs more than a plausible answer. AARTA studies how structured evidence can move between reconnaissance, analysis, validation and reporting, with a scope check before an assessment begins. The public demonstration uses bundled simulations only.',
    disciplines: ['AI & machine learning', 'Cybersecurity', 'Software engineering'],
    technologies: {
      python: 'aarta/requirements.txt',
      streamlit: 'aarta/requirements.txt',
      pydantic: 'aarta/schemas.py',
      sqlite: 'aarta/core/memory.py',
      agents: 'aarta/orchestrator.py',
      rag: 'aarta/core/rag.py',
      validation: 'aarta/core/scope_validator.py',
      'github-actions': '.github/workflows/ci.yml',
    },
    features: [
      'Mock-first offline scenarios',
      'Scope allowlist validation',
      'Pydantic shared assessment context',
      'Confidence-gated simulated validation',
      'SQLite history and evidence retrieval',
      'JSON and PDF reporting',
      'Four research variants',
    ],
    decisions: [
      {
        title: 'Structured evidence travels with the finding',
        text: 'Agents exchange Pydantic models through SharedContext. Reports preserve evidence, confidence, validation outcomes and gaps instead of reducing everything to an unsupported conclusion.',
        source: 'aarta/schemas.py',
      },
      {
        title: 'Simulation is the default',
        text: 'Bundled scenarios run offline. Scope validation applies to every assessment; real tools require additional explicit configuration in the original application. This portfolio has no scanner or target input.',
        source: 'ARCHITECTURE.md',
      },
      {
        title: 'Compare workflow variants carefully',
        text: 'AARTA, NoCoT, NoGating and SingleAgent share scenario fixtures. The benchmark measures fixture agreement, not real-world security effectiveness.',
        source: 'aarta/benchmark.py',
      },
    ],
    limitations: [
      'Small, hand-authored scenarios are not representative of arbitrary networks.',
      'Mock analysis uses scenario-defined assessments.',
      'Benchmark results are simulated; no real-world detection or exploitation performance is claimed.',
      'In the reproduced offline benchmark, all variants retain the known-negative fixture indicators, producing a 100% false-positive rate on these fixtures.',
      'The upstream README links IMPLEMENTATION_STATUS.md, but that file is absent at the reviewed commit.',
    ],
    next: 'Broaden independent evaluation fixtures and improve persistent history browsing before making general performance claims.',
    contribution:
      'The public implementation is presented as a research prototype from Prakalya’s profile; team-specific ownership is not documented.',
    metrics: [
      {
        value: '4',
        label: 'research variants',
        context: 'Defined in the simulated benchmark runner',
        source: 'aarta/benchmark.py',
      },
      {
        value: '3',
        label: 'bundled scenarios',
        context: 'Hand-authored, offline fixtures',
        source: 'README.md',
      },
    ],
    sources: [
      { path: 'aarta/orchestrator.py', label: 'Agent state transitions' },
      { path: 'aarta/core/scope_validator.py', label: 'Scope validation' },
      { path: 'aarta/schemas.py', label: 'Typed evidence models' },
      { path: 'aarta/benchmark.py', label: 'Simulated benchmark definitions' },
      { path: 'TESTING.md', label: 'Upstream test instructions & interpretation' },
    ],
    architecture: [
      {
        id: 'scope',
        name: 'Scope',
        role: 'Validates an assessment against the configured CIDR allowlist before the workflow starts.',
        source: 'aarta/core/scope_validator.py',
      },
      {
        id: 'recon',
        name: 'Reconnaissance',
        role: 'Populates observations and findings. The public exhibit only reads fixture evidence.',
        source: 'aarta/orchestrator.py',
      },
      {
        id: 'analysis',
        name: 'Analysis & RAG',
        role: 'Uses available evidence and historical context to construct structured assessments.',
        source: 'aarta/core/rag.py',
      },
      {
        id: 'confidence',
        name: 'Confidence gate',
        role: 'Routes candidates and may request one additional reconnaissance pass.',
        source: 'aarta/orchestrator.py',
      },
      {
        id: 'validation',
        name: 'Validation',
        role: 'Records simulated success, failure, skipped or not-attempted outcomes.',
        source: 'aarta/orchestrator.py',
      },
      {
        id: 'report',
        name: 'Report',
        role: 'Serializes evidence, gaps, execution path and simulated-mode labels into reports.',
        source: 'ARCHITECTURE.md',
      },
    ],
    screenshots: [
      {
        src: '/images/aarta-overview.webp',
        alt: 'Genuine AARTA Streamlit dashboard displaying a bundled simulated scenario',
        source: 'screenshots/01-overview.png',
      },
      {
        src: '/images/aarta-validation.webp',
        alt: 'Genuine AARTA dashboard with fixture-based validation results',
        source: 'screenshots/05-validation-results.png',
      },
    ],
    experiment: 'Security Workflow Explorer',
    experimentDescription:
      'Inspect a simulated assessment, from scope checks to evidence and reporting.',
    published: '2026-11-26',
  },
  {
    id: 'campus-marketplace',
    repo: 'campus-marketplace',
    commit: '5cfbf6d60e79e0db2943679c718c00b3815bc4b3',
    name: 'Campus Marketplace',
    short: 'A second life for campus essentials.',
    category: 'FULL-STACK / SOFTWARE ENGINEERING',
    year: '2026',
    accent: '#256c9d',
    background: '#e2e6ef',
    headline: 'From a student’s listing to a complete system.',
    summary:
      'A campus resale application built across React, a secured Spring Boot API and a relational MySQL data layer.',
    problem:
      'Students need a clear way to browse and list campus essentials. The engineering challenge extends beyond the interface: listing ownership, image handling, account verification, useful search and consistent database changes all need to work together.',
    disciplines: [
      'Software engineering',
      'Full-stack engineering',
      'Cybersecurity',
      'SRE & automation',
    ],
    technologies: {
      react: 'frontend/package.json',
      typescript: 'frontend/package.json',
      java: 'backend/pom.xml',
      spring: 'backend/pom.xml',
      mysql: 'compose.production.yaml',
      docker: 'compose.production.yaml',
      flyway: 'backend/pom.xml',
      jwt: campusJava + 'security/JwtService.java',
      'github-actions': '.github/workflows/ci.yml',
      validation: campusJava + 'service/ItemService.java',
    },
    features: [
      'Registration, login and email verification',
      'Search, filtering, sorting and pagination',
      'Listings with validated image uploads',
      'Saved items and seller dashboard',
      'Ownership checks, sold status and moderation',
      'Flyway migrations and container deployment',
    ],
    decisions: [
      {
        title: 'Authorization belongs in the backend',
        text: 'The service layer checks the authenticated user and listing ownership. Hiding an edit button is not the application’s security boundary.',
        source: campusJava + 'service/ItemService.java',
      },
      {
        title: 'Schema changes are part of the application',
        text: 'Flyway migrations define users, items, categories, images and wishlists, then add administrator roles and email verification.',
        source: 'backend/src/main/resources/db/migration/V1__initial_schema.sql',
      },
      {
        title: 'A request should remain traceable',
        text: 'Typed frontend API calls meet validated Spring controllers, service rules and repositories. The exhibition traces this actual separation using representative browser-side requests.',
        source: campusJava + 'controller/ItemController.java',
      },
    ],
    limitations: [
      'No payment processing, live chat, escrow or shipping is implemented.',
      'Email ownership is distinct from verified university enrollment.',
      'Public hosting, real inbox delivery and production certificate issuance are not established by local tests.',
      'The walkthrough is a client-side explanation; the marketplace backend does not run in this portfolio.',
    ],
    next: 'Validate a separately hosted deployment, mail delivery, backups and production operations.',
    contribution:
      'The application is available under Prakalya’s public profile. Individual team responsibilities are not independently documented.',
    metrics: [
      {
        value: '3',
        label: 'versioned migrations',
        context: 'Schema, administrator role and email verification',
        source: 'docs/VALIDATION.md',
      },
      {
        value: 'Java 21',
        label: 'backend runtime',
        context: 'Spring Boot 3.5 · configured in pom.xml',
        source: 'backend/pom.xml',
      },
    ],
    sources: [
      {
        path: campusJava + 'controller/ItemController.java',
        label: 'Validated REST endpoints',
        startLine: 58,
      },
      { path: campusJava + 'service/ItemService.java', label: 'Listing rules & ownership' },
      { path: campusJava + 'config/SecurityConfig.java', label: 'Spring Security boundary' },
      {
        path: 'backend/src/main/resources/db/migration/V1__initial_schema.sql',
        label: 'Relational schema',
      },
      { path: 'docs/VALIDATION.md', label: 'Repository-reported verification (not rerun here)' },
    ],
    architecture: [
      {
        id: 'browser',
        name: 'React UI',
        role: 'Collects browse filters and renders paginated listing results.',
        source: 'frontend/src/pages/BrowsePage.tsx',
      },
      {
        id: 'api',
        name: 'API client',
        role: 'Makes typed HTTP requests to the items API.',
        source: 'frontend/src/api/catalog.ts',
      },
      {
        id: 'controller',
        name: 'Controller',
        role: 'Maps GET /api/items and validates incoming write requests.',
        source: campusJava + 'controller/ItemController.java',
      },
      {
        id: 'service',
        name: 'Service',
        role: 'Applies business rules, ownership checks and search specifications.',
        source: campusJava + 'service/ItemService.java',
      },
      {
        id: 'database',
        name: 'JPA → MySQL',
        role: 'Persists users, items, categories, item images and wishlists.',
        source: 'backend/src/main/resources/db/migration/V1__initial_schema.sql',
      },
    ],
    screenshots: [
      {
        src: '/images/campus-home.webp',
        alt: 'Genuine Campus Marketplace home page with campus resale categories',
        source: 'docs/screenshots/home.png',
      },
      {
        src: '/images/campus-browse.webp',
        alt: 'Genuine Campus Marketplace search and product listing interface',
        source: 'docs/screenshots/browse.png',
      },
      {
        src: '/images/campus-mobile.webp',
        alt: 'Genuine mobile Campus Marketplace browse interface',
        source: 'docs/screenshots/mobile.png',
      },
    ],
    experiment: 'Follow the Request',
    experimentDescription:
      'Trace an application action through the interface, API, authorization and database.',
    published: '2026-12-27',
  },
  {
    id: 'pcos-detection',
    repo: 'pcos-detection',
    commit: '3faf222c3151da42b62a2685a22f825e8d9e5275',
    name: 'PCOS Detection',
    short: 'Learning from data. Questioning the result.',
    category: 'APPLIED MACHINE LEARNING / DJANGO',
    year: '2026',
    accent: '#945473',
    background: '#ece1e4',
    headline: 'A model is only part of the story.',
    summary:
      'An academic machine learning study and Django application, with an honest account of its evaluation and limitations.',
    problem:
      'This academic project explores a tabular classification workflow: preprocess a supplied dataset, select features, compare classifiers and integrate an existing Random Forest into Django. The accompanying meal planner uses rules, not a trained recommendation model.',
    disciplines: ['AI & machine learning', 'Full-stack engineering', 'Software engineering'],
    technologies: {
      python: 'requirements.txt',
      django: 'requirements.txt',
      sklearn: 'requirements.txt',
      pandas: 'requirements.txt',
      numpy: 'requirements.txt',
      sqlite: 'django_web_app/pcos_web/settings.py',
      ml: 'MODEL_CARD.md',
      'github-actions': '.github/workflows/ci.yml',
    },
    features: [
      'Mutual-information selection of 15 features',
      'Comparison of 13 supplied classifiers',
      'Random Forest inference integration in Django',
      'Session authentication and validated forms',
      'Aggregate evaluation and reproducible charts',
      'Separate rule-based seven-day meal planner',
    ],
    decisions: [
      {
        title: 'Describe the model actually deployed',
        text: 'Random Forest is the application’s deployment artifact. Logistic Regression, AdaBoost and XGBoost score higher on the supplied holdout; they are comparison models, not the deployed model.',
        source: 'MODEL_CARD.md',
      },
      {
        title: 'Metrics need their methodology',
        text: 'The original imputation and feature selection preceded the train/test split. Model selection reused the holdout. Reported performance can be optimistic and is not independent clinical validation.',
        source: 'MODEL_CARD.md',
      },
      {
        title: 'Keep two different systems distinct',
        text: 'The classifier consumes the selected feature order. The seven-day meal planner selects fixed menus and changes text based on preferences; it is not a learned recommendation model.',
        source: 'django_web_app/predictor/views.py',
      },
    ],
    limitations: [
      'Educational project; not a clinically validated diagnostic tool.',
      'Pre-split imputation and feature selection introduce leakage; model selection reused the holdout.',
      'Class scores are uncalibrated. No independent, prospective or subgroup validation was performed.',
      'The meal planner is rule-based and not clinically validated.',
      'This exhibit collects no visitor health data and performs no medical inference.',
    ],
    next: 'Use leakage-safe evaluation pipelines and independent data with appropriate permissions before considering any clinical application.',
    contribution:
      'Academic project materials are published on Prakalya’s profile. This portfolio preserves the supplied evaluation and does not claim the models were retrained.',
    metrics: [
      {
        value: '92.66%',
        label: 'Random Forest accuracy',
        context: '109-record supplied holdout · evaluation leakage applies',
        source: 'docs/evaluation/verification.json',
      },
      {
        value: '15',
        label: 'selected features',
        context: 'Mutual-information selection from 541 source records',
        source: 'MODEL_CARD.md',
      },
      {
        value: '13',
        label: 'classifiers compared',
        context: 'Existing supplied models, not retrained for the portfolio',
        source: 'docs/evaluation/model-comparison.csv',
      },
    ],
    sources: [
      { path: 'MODEL_CARD.md', label: 'Intended use, methodology & limitations' },
      { path: 'docs/evaluation/verification.json', label: 'Aggregate supplied-holdout metrics' },
      { path: 'docs/evaluation/model-comparison.csv', label: 'All 13 model results' },
      {
        path: 'django_web_app/predictor/views.py',
        label: 'Django inference & rule-based meal plan',
      },
      { path: 'docs/VERIFICATION.md', label: 'Upstream verification context (not rerun here)' },
    ],
    architecture: [
      {
        id: 'dataset',
        name: 'Source data',
        role: '541 source records. No patient-level data is included in this portfolio.',
        source: 'MODEL_CARD.md',
      },
      {
        id: 'preprocess',
        name: 'Preprocessing',
        role: 'Numeric coercion and median imputation. The original pre-split imputation is an evaluation limitation.',
        source: 'notebooks/01_data_preprocessing.ipynb',
      },
      {
        id: 'features',
        name: 'Feature selection',
        role: 'Mutual information selects 15 features. Original selection preceded splitting and can inflate results.',
        source: 'notebooks/03_feature_selection_mutual_information.ipynb',
      },
      {
        id: 'model',
        name: 'Random Forest',
        role: 'The supplied deployment classifier uses the selected feature order and StandardScaler artifact.',
        source: 'django_web_app/predictor/views.py',
      },
      {
        id: 'evaluation',
        name: 'Evaluation',
        role: '109 supplied holdout records, 73 negative and 36 positive. No independent clinical validation.',
        source: 'docs/evaluation/verification.json',
      },
    ],
    screenshots: [
      {
        src: '/images/pcos-form.webp',
        alt: 'Genuine academic Django PCOS form screenshot, displayed as a recorded interface only',
        source: 'docs/screenshots/prediction-form.png',
      },
      {
        src: '/images/pcos-result.webp',
        alt: 'Genuine Django demonstration result using the repository’s predefined synthetic input',
        source: 'docs/screenshots/positive-result.png',
      },
    ],
    experiment: 'ML Model Observatory',
    experimentDescription:
      'Explore the supplied holdout, the deployed model and the limits behind the metrics.',
    published: '2026-12-28',
  },
];

export function projectById(id: string) {
  return projects.find((p) => p.id === id);
}
export function sourceUrl(project: Project, path: string, line?: number) {
  return `https://github.com/prakalyarc-byte/${project.repo}/blob/${project.commit}/${path}${line ? `#L${line}` : ''}`;
}
export function techName(id: string) {
  return technologies.find((t) => t.id === id)?.name ?? id;
}
