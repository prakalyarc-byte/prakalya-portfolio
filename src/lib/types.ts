export type ProjectId =
  'eco-loop-building-agents' | 'aarta' | 'campus-marketplace' | 'pcos-detection';
export type Discipline =
  | 'All work'
  | 'Software engineering'
  | 'AI & machine learning'
  | 'Cybersecurity'
  | 'Full-stack engineering'
  | 'SRE & automation';
export type Source = { path: string; label: string; excerpt?: string; startLine?: number };
export type ArchitectureNode = { id: string; name: string; role: string; source: string };
export type Metric = { value: string; label: string; context: string; source: string };
export type Project = {
  demoVideo?: string;
  id: ProjectId;
  repo: string;
  commit: string;
  name: string;
  short: string;
  category: string;
  year: string;
  accent: string;
  background: string;
  headline: string;
  summary: string;
  problem: string;
  disciplines: Discipline[];
  technologies: Record<string, string>;
  features: string[];
  decisions: { title: string; text: string; source: string }[];
  limitations: string[];
  next: string;
  contribution: string;
  metrics: Metric[];
  sources: Source[];
  architecture: ArchitectureNode[];
  screenshots: { src: string; alt: string; source: string }[];
  experiment: string;
  experimentDescription: string;
  published: string;
};
export type Technology = {
  id: string;
  name: string;
  kind: 'language' | 'framework' | 'database' | 'infrastructure' | 'capability';
};
export type GraphNode = {
  id: string;
  label: string;
  kind: 'project' | 'discipline' | Technology['kind'];
};
export type GraphEdge = { source: string; target: string; evidence: string[] };
