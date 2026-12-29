import type { GraphNode } from './types';
import type { AtlasSize, AtlasBox } from './atlas-layout';
import { graphEdges, stableHash } from './graph';
import { projects } from '@/content/projects';

/** Place measured rectangles nearest their project barycenters, reserving hubs first. */
export function layoutConstellation(
  nodes: GraphNode[],
  measured: Record<string, AtlasSize>,
  viewportWidth: number,
) {
  const dense = nodes.length > 14;
  const width = Math.max(dense ? 1120 : 720, viewportWidth),
    height = Math.max(dense ? 1050 : 640, Math.ceil(nodes.length / 5) * 146);
  const centers = projects.map((_, i) => ({
    x: width * (i % 2 ? 0.76 : 0.24),
    y: height * (i < 2 ? 0.25 : 0.75),
  }));
  const placed: AtlasBox[] = [];
  const sorted = [...nodes].sort(
    (a, b) => Number(b.kind === 'project') - Number(a.kind === 'project'),
  );
  const inset = 24,
    gap = 16;
  const overlaps = (a: AtlasBox, b: AtlasBox) =>
    a.x < b.x + b.width + gap &&
    a.x + a.width + gap > b.x &&
    a.y < b.y + b.height + gap &&
    a.y + a.height + gap > b.y;
  let shelf = false;
  for (const n of sorted) {
    const project = projects.findIndex((p) => p.id === n.id);
    const memberships = projects
      .map((p, j) =>
        graphEdges.some(
          (e) =>
            (e.source === p.id && e.target === n.id) || (e.target === p.id && e.source === n.id),
        )
          ? j
          : -1,
      )
      .filter((j) => j >= 0);
    const center =
      project >= 0
        ? centers[project]
        : memberships.length
          ? {
              x: memberships.reduce((v, i) => v + centers[i].x, 0) / memberships.length,
              y: memberships.reduce((v, i) => v + centers[i].y, 0) / memberships.length,
            }
          : { x: width / 2, y: height / 2 };
    const phase = (stableHash(n.id) / 4294967295) * Math.PI * 2;
    const radius = project >= 0 ? 0 : memberships.length === 1 ? 156 : 75;
    const size = measured[n.id] ?? {
      width: n.kind === 'project' ? 184 : 164,
      height: n.kind === 'project' ? 94 : 76,
    };
    const ideal = {
      x: center.x + Math.cos(phase) * radius - size.width / 2,
      y: center.y + Math.sin(phase) * radius - size.height / 2,
    };
    let result: AtlasBox | undefined;
    for (let ring = 0; ring < 70 && !result; ring++) {
      const samples = ring === 0 ? 1 : Math.max(12, Math.ceil(ring * 3));
      for (let i = 0; i < samples; i++) {
        const angle = (i / samples) * Math.PI * 2 + phase;
        const box = {
          id: n.id,
          ...size,
          x: ideal.x + Math.cos(angle) * ring * 22,
          y: ideal.y + Math.sin(angle) * ring * 22,
        };
        if (
          box.x < inset ||
          box.y < inset ||
          box.x + box.width > width - inset ||
          box.y + box.height > height - inset
        )
          continue;
        if (!placed.some((other) => overlaps(box, other))) {
          result = box;
          break;
        }
      }
    }
    if (!result) {
      shelf = true;
      result = { id: n.id, ...size, x: inset, y: height };
    }
    placed.push(result);
  }
  if (shelf) {
    let x = inset,
      y = inset,
      row = 0;
    for (const b of placed) {
      if (x + b.width > width - inset) {
        x = inset;
        y += row + gap;
        row = 0;
      }
      b.x = x;
      b.y = y;
      x += b.width + gap;
      row = Math.max(row, b.height);
    }
  }
  const boxes = nodes.map((n) => placed.find((b) => b.id === n.id)!);
  return {
    boxes,
    groups: [] as (AtlasBox & { label: string })[],
    width,
    height: Math.max(height, ...boxes.map((b) => b.y + b.height + inset)),
    columnWidth: 208,
    packing: shelf ? 'shelf' : 'radial',
  };
}
