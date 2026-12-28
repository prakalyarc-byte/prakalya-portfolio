import { graphEdges, stableHash } from './graph';
import { projects } from '@/content/projects';
import type { ProjectId } from './types';

export type Point = [number, number, number];
export type Form = 'fingerprint' | ProjectId;
export type Filament = { project: ProjectId; technology: string; points: Point[] };
const artVersion = stableHash(projects.map((p) => p.commit).join(':')).toString(36);
export const artUrl = (form: Form) => `/art/${form}?v=${artVersion}`;

// One bundle per project; one ridge per evidenced technology edge. The stable
// identifier controls its phase. Existing ridges stay fixed when the graph grows.
export function makeFilaments(form: Form = 'fingerprint', detail = 112): Filament[] {
  return projects.flatMap((project) => {
    const p = (stableHash(project.id) / 4294967295) * Math.PI * 2;
    const relations = graphEdges.filter(
      (e) =>
        e.source === project.id &&
        !e.target.startsWith('discipline:') &&
        !projects.some((q) => q.id === e.target),
    );
    return relations.flatMap((edge) =>
      Array.from({ length: 3 }, (_, ridge) => {
        const seed = stableHash(`${edge.source}:${edge.target}`) / 4294967295;
        const offset = seed * Math.PI * 2;
        const band = (ridge - 1) * 0.018;
        const points: Point[] = Array.from({ length: detail + 1 }, (_, i) => {
          const t = (i / detail) * Math.PI * 2;
          const r = 1.1 + 0.27 * Math.cos(3 * t + p) + seed * 0.19 + band;
          const base: Point = [
            r * Math.cos(t),
            r * Math.sin(t) * 0.94,
            0.48 * Math.sin(3 * t + p) + 0.23 * Math.cos(t + offset),
          ];
          if (form === 'fingerprint') return base;
          const n = seed + ridge * 0.025;
          if (form === 'eco-loop-building-agents') {
            const side = ((i / detail) * 4) % 4;
            const x = side < 1 ? -1 + 2 * side : side < 2 ? 1 : side < 3 ? 1 - 2 * (side - 2) : -1;
            const z =
              side < 1
                ? -0.7
                : side < 2
                  ? -0.7 + 1.4 * (side - 1)
                  : side < 3
                    ? 0.7
                    : 0.7 - 1.4 * (side - 3);
            return [x * 0.85, -1.05 + n * 2.1, z];
          }
          if (form === 'aarta') {
            const a = (Math.floor(seed * 5) / 5) * Math.PI * 2;
            return [
              Math.cos(a) * 1.05 + 0.28 * Math.cos(t + p),
              Math.sin(a) * 1.05 + 0.28 * Math.sin(t + p),
              0.3 * Math.sin(t * 2) + band,
            ];
          }
          if (form === 'campus-marketplace') {
            const layer = Math.floor(seed * 4);
            const squircleX = Math.sign(Math.cos(t)) * Math.pow(Math.abs(Math.cos(t)), 0.24);
            const squircleY = Math.sign(Math.sin(t)) * Math.pow(Math.abs(Math.sin(t)), 0.24);
            return [
              squircleX * (0.9 + band),
              squircleY * (0.56 + band) + (layer - 1.5) * 0.36,
              (layer - 1.5) * 0.48 + seed * 0.12,
            ];
          }
          const branches = Math.floor(seed * 4) + 2;
          return [Math.sin(t) * (0.2 + n), Math.cos(t) * 1.2, Math.sin(t * branches + p) * 0.35];
        });
        return { project: project.id, technology: edge.target, points };
      }),
    );
  });
}

export function fingerprintPaths(form: Form = 'fingerprint') {
  return makeFilaments(form, 90).map((f) => ({
    ...f,
    d: f.points
      .map(
        ([x, y, z], i) =>
          `${i ? 'L' : 'M'}${(300 + (x + z * 0.34) * 158).toFixed(2)},${(300 - (y + z * 0.1) * 158).toFixed(2)}`,
      )
      .join(' '),
  }));
}
