'use client';
import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { projects, projectById } from '@/content/projects';
import type { ProjectId } from '@/lib/types';
import { Experiment } from './experiments';

export function Exhibition() {
  const searchParams = useSearchParams();
  const [selected, setSelected] = useState<ProjectId>(
    () => projectById(searchParams.get('project') ?? '')?.id ?? 'eco-loop-building-agents',
  );
  const p = projectById(selected)!;
  return (
    <>
      <div className="exhibit-tabs" role="group" aria-label="Choose an engineering demonstration">
        {projects.map((project, i) => (
          <button
            key={project.id}
            aria-pressed={selected === project.id}
            className={selected === project.id ? 'active' : ''}
            onClick={() => {
              setSelected(project.id);
              history.replaceState(null, '', `/explore?project=${project.id}#exhibit`);
            }}
          >
            <span>
              0{i + 1} / {project.name.toUpperCase()}
            </span>
            {project.experiment}
          </button>
        ))}
      </div>
      <div id="exhibit" className="exhibit-title">
        <div>
          <h2>{p.experiment}</h2>
          <p>{p.experimentDescription}</p>
        </div>
        <Link className="text-link" href={`/work/${p.id}`}>
          The full case study <ArrowUpRight size={15} />
        </Link>
      </div>
      <div
        className="experiment-shell"
        key={selected}
        style={{ '--exhibit-accent': p.accent } as React.CSSProperties}
      >
        <Experiment project={selected} />
      </div>
    </>
  );
}
