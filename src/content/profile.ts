import type { ProjectId } from '@/lib/types';

export const resumeDocument = {
  href: '/Prakalya-K-R-Resume.pdf?v=121339fdb07c',
  sha256: '121339fdb07c90e44a4b53d12f8bc4ee51d3159704f247a0a11faf0c61195de6',
};

export const experience = {
  company: 'Bull Machines Pvt. Ltd',
  role: 'Web Development Intern',
  date: 'June 2025',
  description:
    'Contributed to a responsive Employee Task Management Dashboard using HTML, CSS, JavaScript, PHP, Apache and MySQL. Implemented task recording, status tracking and performance analytics, with MySQL operations and Apache deployment.',
  source: resumeDocument.href,
};
export const certification = {
  name: 'Cybersecurity Professional Certificate',
  organization: 'Cognizance’24, IIT Roorkee',
  date: 'May 2024',
  source: resumeDocument.href,
};
export const resumeSkills = [
  { label: 'Languages', value: 'Python, Java, C, C++, SQL, JavaScript, TypeScript' },
  {
    label: 'AI/ML & GenAI',
    value:
      'PyTorch, scikit-learn, NumPy, pandas, LLMs, RAG, Agentic AI, FastMCP, Ollama, Model Evaluation',
  },
  { label: 'Frameworks', value: 'React, Django, Spring Boot, Spring Security, Streamlit' },
  { label: 'Web & databases', value: 'HTML, CSS, PHP, Bootstrap, REST APIs, MySQL, SQLite' },
  {
    label: 'DevOps & testing',
    value: 'Git, GitHub, Docker, Linux, GitHub Actions (CI), Flyway, JUnit, Playwright',
  },
  { label: 'Cybersecurity', value: 'Kali Linux, Burp Suite, Nmap, SEToolkit, JWT, RBAC' },
];

export const coursework = [
  'Data Structures & Algorithms',
  'Database Management Systems',
  'Computer Networks',
  'Operating Systems',
  'Design & Analysis of Algorithms',
  'Machine Learning',
  'Linux Programming',
];

export const resumeProjects = {
  'eco-loop-building-agents': {
    name: 'Eco-Loop Building Agents',
    period: 'July–August 2026',
    summary:
      'Developed an autonomous HVAC agent with six FastMCP tools, deterministic safety validation and single-use action tokens. The recorded simulation contains 168 validated setpoint changes, 0.35% electricity savings and 98.03% occupied thermal comfort compliance.',
  },
  aarta: {
    name: 'AARTA — Agentic AI Automated Red Team Attacks',
    period: 'May 2026–present',
    summary:
      'Engineered a multi-agent research pipeline with RAG, confidence gating, scope validation, SQLite assessment history and JSON/PDF reporting in Streamlit. Benchmarked four architecture variants across three simulated security scenarios.',
  },
  'campus-marketplace': {
    name: 'Campus Marketplace',
    period: 'March–June 2026',
    summary:
      'Built a React/TypeScript, Spring Boot and MySQL campus resale platform with JWT authentication, email verification, role-based access control, listings, validated images, search and wishlists. Added reproducible delivery and testing with Flyway, Docker, JUnit, Playwright and GitHub Actions.',
  },
  'pcos-detection': {
    name: 'PCOS Prediction System',
    period: 'February–April 2026',
    summary:
      'Evaluated 13 classifiers on 541 supplied records with 15 selected features. Integrated Random Forest into Django, with 92.66% accuracy and 0.9680 ROC-AUC on the supplied 109-record holdout, plus a separate rule-based seven-day meal recommendation module.',
  },
} satisfies Record<ProjectId, { name: string; period: string; summary: string }>;
