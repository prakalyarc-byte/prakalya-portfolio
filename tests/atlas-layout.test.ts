import { describe, it, expect } from 'vitest';
import { graphNodes } from '../src/lib/graph';
import { atlasCategories, layoutAtlas, type AtlasSize } from '../src/lib/atlas-layout';

describe('measured Engineering Atlas layout', () => {
  const measured: Record<string, AtlasSize> = Object.fromEntries(
    graphNodes.map((n, i) => [
      n.id,
      { width: 250, height: i % 4 === 0 ? 126 : i % 3 === 0 ? 86 : 52 },
    ]),
  );
  for (const [id] of atlasCategories)
    measured[`group:${id}`] = { width: 250, height: id === 'capabilities' ? 58 : 28 };
  it.each([280, 320, 375, 390, 430, 768, 1024, 1280, 1440, 1920])(
    'keeps heterogeneous measured labels separate and bounded at %ipx',
    (width) => {
      const layout = layoutAtlas(graphNodes, measured, width);
      expect(layout.boxes).toHaveLength(graphNodes.length);
      for (const [index, a] of layout.boxes.entries()) {
        expect(a.x).toBeGreaterThanOrEqual(16);
        expect(a.x + a.width).toBeLessThanOrEqual(width - 16);
        expect(a.y).toBeGreaterThanOrEqual(16);
        expect(a.y + a.height).toBeLessThanOrEqual(layout.height - 16);
        for (const b of layout.boxes.slice(index + 1))
          expect(
            a.x < b.x + b.width &&
              a.x + a.width > b.x &&
              a.y < b.y + b.height &&
              a.y + a.height > b.y,
            `${a.id} collides with ${b.id}`,
          ).toBe(false);
      }
    },
  );
  it('responds to real label-height changes instead of relying on fixed node radii', () => {
    const short = layoutAtlas(graphNodes, measured, 768);
    const taller = layoutAtlas(
      graphNodes,
      { ...measured, python: { width: 250, height: 230 } },
      768,
    );
    expect(taller.boxes.find((b) => b.id === 'python')?.height).toBe(230);
    expect(taller).not.toEqual(short);
  });
  it('is deterministic and handles an empty search without invalid geometry', () => {
    expect(layoutAtlas(graphNodes, measured, 1024)).toEqual(
      layoutAtlas(graphNodes, measured, 1024),
    );
    expect(layoutAtlas([], {}, 320)).toMatchObject({ boxes: [], groups: [], width: 320 });
  });
});
