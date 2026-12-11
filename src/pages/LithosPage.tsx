import { getProjectBySlug } from '../utils/navigationLogic';
import { ProjectDetailTemplate } from '../components/projects/ProjectDetailTemplate';

export function LithosPage() {
  const project = getProjectBySlug('lithos');
  if (!project) return null;
  return <ProjectDetailTemplate project={project} />;
}
