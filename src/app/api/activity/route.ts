import { activitySnapshot, reviewedAt } from '@/content/activity';
export const revalidate = 3600;
export async function GET() {
  try {
    const response = await fetch(
      'https://api.github.com/users/prakalyarc-byte/repos?type=owner&per_page=100',
      {
        headers: { Accept: 'application/vnd.github+json' },
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(5000),
      },
    );
    if (!response.ok) throw new Error('GitHub unavailable');
    const data: unknown = await response.json();
    if (!Array.isArray(data) || data.length > 100) throw new Error('Unexpected data');
    const items = data.flatMap((r: Record<string, unknown>) => {
      const reviewed = activitySnapshot.find((p) => p.name === r.name);
      if (
        !reviewed ||
        r.private !== false ||
        typeof r.pushed_at !== 'string' ||
        !Number.isFinite(Date.parse(r.pushed_at))
      )
        return [];
      return [
        {
          ...reviewed,
          language: typeof r.language === 'string' ? r.language.slice(0, 40) : reviewed.language,
          pushedAt: r.pushed_at,
        },
      ];
    });
    if (!items.length) throw new Error('No reviewed repositories returned');
    return Response.json(
      { source: 'github', checkedAt: new Date().toISOString(), items },
      { headers: { 'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400' } },
    );
  } catch {
    return Response.json(
      { source: 'snapshot', checkedAt: reviewedAt, items: activitySnapshot },
      { headers: { 'Cache-Control': 'public, s-maxage=300' } },
    );
  }
}
