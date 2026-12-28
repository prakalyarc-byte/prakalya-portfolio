import { fingerprintPaths, type Form } from '@/lib/fingerprint';
import { projects } from '@/content/projects';

export const dynamic = 'force-static';
export function generateStaticParams() {
  return ['fingerprint', ...projects.map((p) => p.id)].map((form) => ({ form }));
}
export async function GET(_request: Request, { params }: { params: Promise<{ form: string }> }) {
  const { form } = await params;
  if (form !== 'fingerprint' && !projects.some((p) => p.id === form))
    return new Response('Unknown artistic study', { status: 404 });
  const paths = fingerprintPaths(form as Form)
    .map((p) => `<path d="${p.d}"/>`)
    .join('');
  const color = projects.find((p) => p.id === form)?.accent ?? '#315cea';
  return new Response(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600"><g fill="none" stroke="${color}" stroke-width=".65" opacity=".6">${paths}</g></svg>`,
    {
      headers: {
        'Content-Type': 'image/svg+xml; charset=utf-8',
        'Cache-Control': 'public, max-age=86400',
        'X-Content-Type-Options': 'nosniff',
      },
    },
  );
}
