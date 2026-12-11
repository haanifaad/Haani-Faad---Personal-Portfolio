import { getProjectBySlug } from '../utils/navigationLogic';
import { ProjectDetailTemplate } from '../components/projects/ProjectDetailTemplate';

export function SparkPage() {
  const project = getProjectBySlug('spark');
  if (!project) return null;
  return <ProjectDetailTemplate project={project} />;
}
