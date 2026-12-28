import { artUrl } from '@/lib/fingerprint';
import Image from 'next/image';
import type { Project } from '@/lib/types';
export function ProjectArt({ project }: { project: Project }) {
  return (
    <div
      className={`project-art art-${project.id}`}
      style={
        {
          '--project-accent': project.accent,
          '--project-background': project.background,
        } as React.CSSProperties
      }
    >
      <Image
        src={artUrl(project.id)}
        width={600}
        height={600}
        unoptimized
        alt=""
        aria-hidden="true"
      />
      <span className="project-art-index">{project.category.split(' / ')[0]}</span>
      <span className="project-art-caption">
        GRAPH-DERIVED STUDY / {project.year}
        <br />
        ARTISTIC REPRESENTATION
      </span>
    </div>
  );
}
