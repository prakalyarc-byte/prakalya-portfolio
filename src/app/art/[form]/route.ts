import { fingerprintPaths, type Form } from '@/lib/fingerprint';
import { projects, technologies } from '@/content/projects';

export const dynamic = 'force-static';
export function generateStaticParams() {
  return [
    'fingerprint',
    ...projects.map((p) => p.id),
    ...technologies.map((t) => `technology-${t.id}`),
  ].map((form) => ({ form }));
}
export async function GET(_request: Request, { params }: { params: Promise<{ form: string }> }) {
  const { form } = await params;
  const technology = form.startsWith('technology-') ? form.slice(11) : '';
  if (
    form !== 'fingerprint' &&
    !projects.some((p) => p.id === form) &&
    !technologies.some((t) => t.id === technology)
  )
    return new Response('Unknown artistic study', { status: 404 });
  const paths = fingerprintPaths(technology ? 'fingerprint' : (form as Form))
    .map(
      (p) =>
        `<path d="${p.d}" stroke-opacity="${technology ? (p.technology === technology ? 0.95 : 0.045) : form === 'fingerprint' ? 0.8 : p.project === form ? 0.95 : 0.045}"/>`,
    )
    .join('');
  const color = projects.find((p) => p.id === form)?.accent ?? '#6660dc';
  return new Response(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600"><g fill="none" stroke="${color}" stroke-width="1.1" opacity=".9">${paths}</g></svg>`,
    {
      headers: {
        'Content-Type': 'image/svg+xml; charset=utf-8',
        'Cache-Control': 'public, max-age=86400',
        'X-Content-Type-Options': 'nosniff',
      },
    },
  );
}
