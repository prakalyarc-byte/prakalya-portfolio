import { projects, technologies, disciplines } from '@/content/projects';
import type { GraphNode, GraphEdge, Discipline } from './types';
import { sourceUrl } from '@/content/projects';

export const graphNodes: GraphNode[] = [
  ...projects.map((p) => ({ id: p.id, label: p.name, kind: 'project' as const })),
  ...technologies.map((t) => ({ id: t.id, label: t.name, kind: t.kind })),
  ...disciplines
    .filter((d) => d !== 'All work')
    .map((d) => ({ id: `discipline:${d}`, label: d, kind: 'discipline' as const })),
];
export const graphEdges: GraphEdge[] = [
  ...projects.flatMap((p) =>
    Object.entries(p.technologies).map(([id, path]) => ({
      source: p.id,
      target: id,
      evidence: [sourceUrl(p, path)],
    })),
  ),
  ...projects.flatMap((p) =>
    p.disciplines.map((d) => ({
      source: p.id,
      target: `discipline:${d}`,
      evidence: [sourceUrl(p, 'README.md')],
    })),
  ),
  ...projects.flatMap((p, i) =>
    projects.slice(i + 1).flatMap((q) => {
      const shared = Object.keys(p.technologies).filter((t) => t in q.technologies);
      return shared.length
        ? [
            {
              source: p.id,
              target: q.id,
              evidence: shared.flatMap((t) => [
                sourceUrl(p, p.technologies[t]),
                sourceUrl(q, q.technologies[t]),
              ]),
            },
          ]
        : [];
    }),
  ),
];
export function matchingProjects(interest: Discipline) {
  return projects.filter((p) => interest === 'All work' || p.disciplines.includes(interest));
}
export function connectedNodes(id: string) {
  return new Set(
    graphEdges
      .filter((e) => e.source === id || e.target === id)
      .flatMap((e) => [e.source, e.target]),
  );
}
export function stableHash(value: string): number {
  let n = 2166136261;
  for (const c of value) {
    n ^= c.charCodeAt(0);
    n = Math.imul(n, 16777619);
  }
  return n >>> 0;
}
