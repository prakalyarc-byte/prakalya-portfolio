import { projects, sourceUrl, technologies, techName } from './projects';
import type { Project } from '@/lib/types';
export type ComparisonCell = { value: string; href: string } | null;
const cell = (p: Project, value: string, path: string): ComparisonCell => ({
  value,
  href: sourceUrl(p, path),
});
const techCell = (p: Project, ids: string[]) => {
  const present = ids.filter((id) => id in p.technologies);
  return present.length
    ? cell(p, present.map(techName).join(', '), p.technologies[present[0]])
    : null;
};
export const comparisonDimensions: {
  id: string;
  label: string;
  read: (p: Project) => ComparisonCell;
}[] = [
  {
    id: 'languages',
    label: 'Programming languages',
    read: (p) =>
      techCell(
        p,
        technologies.filter((t) => t.kind === 'language').map((t) => t.id),
      ),
  },
  {
    id: 'architecture',
    label: 'Software architecture',
    read: (p) => cell(p, p.architecture.map((n) => n.name).join(' → '), p.architecture[0].source),
  },
  { id: 'agents', label: 'Agentic AI', read: (p) => techCell(p, ['agents', 'fastmcp', 'rag']) },
  {
    id: 'ml',
    label: 'Machine learning',
    read: (p) => techCell(p, ['ml', 'sklearn', 'pandas', 'numpy']),
  },
  {
    id: 'security',
    label: 'Security boundaries',
    read: (p) =>
      p.id === 'aarta'
        ? cell(p, 'Scope allowlist and simulated validation', p.architecture[0].source)
        : p.id === 'campus-marketplace'
          ? cell(p, 'Spring Security and listing ownership', p.decisions[0].source)
          : p.id === 'eco-loop-building-agents'
            ? cell(p, 'Deterministic actuator validation', p.decisions[0].source)
            : null,
  },
  {
    id: 'api',
    label: 'API / application boundary',
    read: (p) =>
      p.id === 'campus-marketplace'
        ? cell(p, 'Typed REST client and validated controllers', p.architecture[2].source)
        : p.id === 'eco-loop-building-agents'
          ? cell(p, 'Six FastMCP tools', p.technologies.fastmcp)
          : p.id === 'pcos-detection'
            ? cell(p, 'Django inference view', p.decisions[2].source)
            : null,
  },
  {
    id: 'authentication',
    label: 'Authentication',
    read: (p) =>
      p.id === 'pcos-detection'
        ? cell(p, 'Django session authentication', p.decisions[2].source)
        : techCell(p, ['jwt']),
  },
  {
    id: 'authorization',
    label: 'Authorization',
    read: (p) =>
      p.id === 'campus-marketplace'
        ? cell(p, 'Role and resource-ownership checks', p.decisions[0].source)
        : null,
  },
  { id: 'database', label: 'Database integration', read: (p) => techCell(p, ['mysql', 'sqlite']) },
  {
    id: 'automation',
    label: 'Automation',
    read: (p) =>
      p.id === 'eco-loop-building-agents'
        ? cell(p, 'Observe, propose, validate, apply', p.architecture[0].source)
        : p.id === 'aarta'
          ? cell(p, 'Orchestrated simulated research workflow', p.sources[0].path)
          : p.id === 'campus-marketplace'
            ? cell(p, 'Build/test CI and versioned migrations', 'docs/VALIDATION.md')
            : null,
  },
  {
    id: 'testing',
    label: 'Testing evidence',
    read: (p) =>
      cell(
        p,
        p.id === 'aarta'
          ? 'Upstream test instructions and benchmark fixtures'
          : p.id === 'campus-marketplace'
            ? 'Repository-reported JUnit and Playwright validation'
            : p.id === 'pcos-detection'
              ? 'Repository verification and Django tests'
              : 'Worker validation tests',
        p.id === 'aarta'
          ? 'TESTING.md'
          : p.id === 'campus-marketplace'
            ? 'docs/VALIDATION.md'
            : p.id === 'pcos-detection'
              ? 'docs/VERIFICATION.md'
              : 'worker/test_worker.py',
      ),
  },
  { id: 'container', label: 'Containerization', read: (p) => techCell(p, ['docker']) },
  { id: 'ci', label: 'CI / delivery', read: (p) => techCell(p, ['github-actions', 'flyway']) },
  {
    id: 'evaluation',
    label: 'Evaluation methodology',
    read: (p) =>
      cell(
        p,
        p.id === 'eco-loop-building-agents'
          ? 'Recorded baseline / optimized simulation; comfort trade-off'
          : p.id === 'aarta'
            ? 'Four variants / three hand-authored scenarios'
            : p.id === 'pcos-detection'
              ? '13 classifiers / supplied holdout; leakage applies'
              : 'Repository-reported checks; upstream suites not rerun here',
        p.id === 'eco-loop-building-agents'
          ? 'web/demo-run.json'
          : p.id === 'aarta'
            ? 'aarta/benchmark.py'
            : p.id === 'pcos-detection'
              ? 'MODEL_CARD.md'
              : 'docs/VALIDATION.md',
      ),
  },
  {
    id: 'constraints',
    label: 'Technical constraints',
    read: (p) =>
      cell(
        p,
        p.limitations[0],
        p.id === 'pcos-detection'
          ? 'MODEL_CARD.md'
          : p.id === 'aarta'
            ? 'ARCHITECTURE.md'
            : p.id === 'eco-loop-building-agents'
              ? 'README.md'
              : 'README.md',
      ),
  },
];
export function sharedTechnologies(ids: string[]) {
  const selected = projects.filter((p) => ids.includes(p.id));
  return technologies.filter(
    (t) => selected.length > 1 && selected.every((p) => t.id in p.technologies),
  );
}
