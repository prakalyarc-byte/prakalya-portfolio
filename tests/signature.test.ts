import { describe, it, expect } from 'vitest';
import { decisions, decisionEvidence, notes } from '../src/content/journal';
import { comparisonDimensions, sharedTechnologies } from '../src/content/comparison';
import { projects, profile } from '../src/content/projects';
import { graphNodes } from '../src/lib/graph';
import { layoutConstellation } from '../src/lib/constellation-layout';
import { answerQuestion } from '../src/lib/retrieval';
import inventory from '../public/data/inventory.json';

describe('source-backed signature experiences', () => {
  it('grounds every decision and comparison cell in a real reviewed repository path', () => {
    for (const d of decisions) {
      const { project, record, href } = decisionEvidence(d);
      expect(record.text.length).toBeGreaterThan(80);
      expect(inventory.find((r) => r.repository === project.repo)!.knownPaths).toContain(
        record.source,
      );
      expect(href).toContain(project.commit);
    }
    for (const p of projects)
      for (const dimension of comparisonDimensions) {
        const c = dimension.read(p);
        if (!c) continue;
        const path = c.href.split(`/blob/${p.commit}/`)[1];
        expect(
          inventory.find((r) => r.repository === p.repo)!.knownPaths,
          `${p.id}: ${dimension.id}`,
        ).toContain(path);
      }
  });
  it('keeps notes substantive and tied to the matching project decisions', () => {
    expect(notes).toHaveLength(4);
    expect(new Set(decisions.map((d) => d.id)).size).toBe(decisions.length);
    for (const n of notes) {
      expect(n.decisions).toHaveLength(2);
      const ds = n.decisions.map((id) => decisions.find((d) => d.id === id));
      expect(ds.every(Boolean)).toBe(true);
      expect(new Set(ds.map((d) => d!.project)).size).toBe(1);
      expect(n.diagram.length).toBeGreaterThan(3);
    }
  });
  it('derives common technologies without fabricating a capability score', () => {
    expect(
      sharedTechnologies(['eco-loop-building-agents', 'aarta', 'pcos-detection']).map((t) => t.id),
    ).toContain('python');
    expect(sharedTechnologies(projects.map((p) => p.id)).map((t) => t.id)).not.toContain('python');
    expect(sharedTechnologies(['aarta'])).toEqual([]);
    expect(
      comparisonDimensions.find((d) => d.id === 'authentication')!.read(projects[3])?.value,
    ).toContain('session');
  });
  it('provides the exact privacy response before any other answer branch', () => {
    expect(profile).not.toHaveProperty('cgpa');
    for (const q of [
      'CGPA',
      'What is your GPA?',
      'Show academic grades and LinkedIn',
      'What is your grade point?',
      'University marks and education',
    ]) {
      expect(answerQuestion(q).text).toBe(
        'My academic grade information is not publicly displayed. Please contact me directly for additional academic details.',
      );
      expect(answerQuestion(q).sources).toEqual([{ label: 'Contact Prakalya', href: '/contact' }]);
    }
    expect(answerQuestion('When is your graduation?').text).toContain('May 2027');
  });
  it('retrieves decision, comparison and writing sources through the local assistant', () => {
    expect(answerQuestion('Compare the projects').sources[0].href).toBe('/compare');
    expect(answerQuestion('Engineering notes').sources[0].href).toBe('/notes');
    expect(
      answerQuestion('Campus architecture decisions').sources.every((s) =>
        s.href.startsWith('/decisions#'),
      ),
    ).toBe(true);
  });
});

describe('measured constellation layout', () => {
  for (const width of [600, 768, 1024, 1440, 1920])
    it(`packs measured labels without collision at ${width}px`, () => {
      const sizes = Object.fromEntries(
        graphNodes.map((n) => [
          n.id,
          { width: n.kind === 'project' ? 184 : 164, height: n.label.length > 18 ? 84 : 60 },
        ]),
      );
      const a = layoutConstellation(graphNodes, sizes, width),
        b = layoutConstellation(graphNodes, sizes, width);
      expect(a).toEqual(b);
      expect(a.packing).toBe('radial');
      for (const [i, box] of a.boxes.entries()) {
        expect(box.x).toBeGreaterThanOrEqual(0);
        expect(box.y).toBeGreaterThanOrEqual(0);
        expect(box.x + box.width).toBeLessThanOrEqual(a.width);
        expect(box.y + box.height).toBeLessThanOrEqual(a.height);
        for (const other of a.boxes.slice(i + 1))
          expect(
            box.x < other.x + other.width &&
              box.x + box.width > other.x &&
              box.y < other.y + other.height &&
              box.y + box.height > other.y,
            `${box.id} / ${other.id}`,
          ).toBe(false);
      }
    });
});
