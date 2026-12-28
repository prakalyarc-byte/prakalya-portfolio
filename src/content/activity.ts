import { projects } from './projects';
export const reviewedAt = '2026-12-28T18:30:00Z';
export const activitySnapshot = projects.map((p) => ({
  name: p.repo,
  url: `https://github.com/prakalyarc-byte/${p.repo}`,
  language: p.id === 'campus-marketplace' ? 'Java' : p.id === 'pcos-detection' ? 'HTML' : 'Python',
  pushedAt: {
    'eco-loop-building-agents': '2026-07-26T16:33:59Z',
    aarta: '2026-12-27T07:14:20Z',
    'campus-marketplace': '2026-12-27T13:31:37Z',
    'pcos-detection': '2026-12-28T16:43:01Z',
  }[p.id],
}));
export type ActivityItem = (typeof activitySnapshot)[number];
