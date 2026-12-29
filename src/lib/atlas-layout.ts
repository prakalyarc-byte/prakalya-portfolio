import type { GraphNode } from './types';
export type AtlasSize = { width: number; height: number };
export type AtlasBox = AtlasSize & { x: number; y: number; id: string };
export const atlasCategories = [
  ['projects', 'Flagship projects'],
  ['languages', 'Programming languages'],
  ['frontend', 'Frontend'],
  ['backend', 'Backend'],
  ['databases', 'Databases'],
  ['ai', 'AI & machine learning'],
  ['security', 'Security'],
  ['devops', 'DevOps & runtime'],
  ['capabilities', 'Engineering capabilities'],
] as const;
export type AtlasCategory = (typeof atlasCategories)[number][0];
export function atlasCategory(node: GraphNode): AtlasCategory {
  if (node.kind === 'project') return 'projects';
  if (node.kind === 'language') return 'languages';
  if (node.kind === 'database') return 'databases';
  if (node.id === 'react') return 'frontend';
  if (['spring', 'django', 'streamlit', 'pydantic'].includes(node.id)) return 'backend';
  if (['sklearn', 'pandas', 'numpy', 'fastmcp', 'agents', 'rag', 'ml'].includes(node.id))
    return 'ai';
  if (['jwt', 'discipline:Cybersecurity'].includes(node.id)) return 'security';
  if (node.kind === 'infrastructure') return 'devops';
  return 'capabilities';
}
export function atlasColumns(width: number, groups = 3) {
  return Math.max(1, Math.min(groups, width >= 900 ? 3 : width >= 560 ? 2 : 1));
}
/** Packs measured DOM rectangles, including wrapped labels and category headings. */
export function layoutAtlas(
  nodes: GraphNode[],
  measured: Record<string, AtlasSize>,
  width: number,
) {
  const columns = atlasColumns(width, new Set(nodes.map(atlasCategory)).size),
    gutter = 24,
    inset = 16;
  const columnWidth = (width - inset * 2 - gutter * (columns - 1)) / columns;
  const bottoms = Array.from({ length: columns }, () => inset);
  const boxes: AtlasBox[] = [],
    groups: (AtlasBox & { label: string })[] = [];
  for (const [category, label] of atlasCategories) {
    const members = nodes.filter((n) => atlasCategory(n) === category);
    if (!members.length) continue;
    const column = bottoms.indexOf(Math.min(...bottoms));
    const x = inset + column * (columnWidth + gutter),
      y = bottoms[column];
    const header = measured[`group:${category}`] ?? { width: columnWidth - 24, height: 24 };
    let cursor = y + header.height + 28;
    for (const node of members) {
      const size = measured[node.id] ?? {
        width: columnWidth - 24,
        height: node.kind === 'project' ? 72 : 52,
      };
      boxes.push({
        id: node.id,
        x: x + 12,
        y: cursor,
        width: Math.min(size.width, columnWidth - 24),
        height: size.height,
      });
      cursor += size.height + 12;
    }
    const height = cursor - y + 4;
    groups.push({ id: category, label, x, y, width: columnWidth, height });
    bottoms[column] = y + height + gutter;
  }
  return { boxes, groups, width, height: Math.max(360, ...bottoms) + inset, columnWidth };
}
