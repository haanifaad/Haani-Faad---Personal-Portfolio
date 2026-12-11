import { getProjectBySlug } from '../utils/navigationLogic';
import { ProjectDetailTemplate } from '../components/projects/ProjectDetailTemplate';

export function BlueHorizonPage() {
  const project = getProjectBySlug('blue-horizon');
  if (!project) return null;
  return <ProjectDetailTemplate project={project} />;
}
