import { graphEdges, stableHash } from './graph';
import { projects } from '@/content/projects';
import type { ProjectId } from './types';

export type Point = [number, number, number];
export type Form = 'fingerprint' | ProjectId;
export type Filament = { project: ProjectId; technology: string; points: Point[] };
const artVersion = stableHash('exhibition-v3:' + projects.map((p) => p.commit).join(':')).toString(
  36,
);
export const artUrl = (form: Form, technology = '') =>
  `/art/${technology ? `technology-${technology}` : form}?v=${artVersion}`;

// One bundle per project; three ridges per evidenced technology edge. The stable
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
          const radius = 0.25 + seed * 0.96 + band;
          const angle = -0.38 * Math.PI + (i / detail) * 1.76 * Math.PI;
          const whorl = angle + 0.2 * (1 - radius) * Math.sin(angle);
          const base: Point = [
            radius * Math.cos(whorl) * 0.87 + 0.07 * Math.sin(2 * whorl) * radius,
            radius * Math.sin(whorl) * 1.28 + 0.08 * (1 - radius),
            0.18 * (1 - radius * radius) + 0.045 * Math.sin(whorl + offset) * radius,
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
            return [x * 0.85, -1.05 + Math.floor(seed * 6) * 0.36 + band, z];
          }
          if (form === 'aarta') {
            const a = (Math.floor(seed * 7) / 7) * Math.PI * 2;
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
          const progress = i / detail;
          const stages: Point[] = [
            [-1.4, (n - 0.5) * 2, 0.1 * Math.sin(p)],
            [-0.65, (n - 0.5) * 1.2, band],
            [0.15, (Math.floor(seed * 13) - 6) * 0.16, 0.15 * Math.cos(p)],
            [0.85, (n - 0.5) * 0.3, band],
            [1.4, 0, band],
          ];
          const step = Math.min(3, Math.floor(progress * 4));
          const blend = progress === 1 ? 1 : progress * 4 - step;
          return stages[step].map((v, k) => v + (stages[step + 1][k] - v) * blend) as Point;
        });
        return { project: project.id, technology: edge.target, points };
      }),
    );
  });
}

export function fingerprintPaths(form: Form = 'fingerprint') {
  // Keep the graph's ridges with fewer path segments in the mobile SVG renderer.
  return makeFilaments(form, 48).map((f) => ({
    ...f,
    d: f.points
      .map(
        ([x, y, z], i) =>
          `${i ? 'L' : 'M'}${(300 + (x + z * 0.34) * 158).toFixed(2)},${(300 - (y + z * 0.1) * 158).toFixed(2)}`,
      )
      .join(' '),
  }));
}
