import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useProjectModal } from '../context/ProjectModalContext';
import { getProjectById } from '../data/projects';

export default function ProjectDetail() {
  const { id } = useParams();
  const { openProject } = useProjectModal();
  const navigate = useNavigate();

  useEffect(() => {
    const project = getProjectById(id);
    if (project) {
      openProject(project);
    }
    // Redirect back to projects page - modal will be open there
    navigate('/projects', { replace: true });
  }, [id, openProject, navigate]);

  return null;
}