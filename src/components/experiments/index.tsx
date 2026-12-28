'use client';
import dynamic from 'next/dynamic';
import type { ProjectId } from '@/lib/types';
const loading = () => (
  <div className="experiment-loading" role="status">
    Opening the exhibit…
  </div>
);
const Replay = dynamic(() => import('./replay'), { loading });
const Security = dynamic(() => import('./security'), { loading });
const RequestDemo = dynamic(() => import('./request'), { loading });
const Observatory = dynamic(() => import('./observatory'), { loading });
export function Experiment({ project }: { project: ProjectId }) {
  if (project === 'eco-loop-building-agents') return <Replay />;
  if (project === 'aarta') return <Security />;
  if (project === 'campus-marketplace') return <RequestDemo />;
  return <Observatory />;
}
