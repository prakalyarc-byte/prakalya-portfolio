import { ImageResponse } from 'next/og';
import { projectById, projects } from '@/content/projects';
import { SocialArt } from '@/components/social-art';
export const alt = 'Prakalya K R — source-backed engineering case study';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.id }));
}
export default async function ProjectImage({ params }: { params: Promise<{ slug: string }> }) {
  const project = projectById((await params).slug);
  return new ImageResponse(<SocialArt project={project} />, size);
}
