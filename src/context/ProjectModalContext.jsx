import { createContext, useContext, useState, useCallback } from 'react';

const ProjectModalContext = createContext(null);

export function ProjectModalProvider({ children }) {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');

  const openProject = useCallback(project => {
    setSelectedProject(project);
    setActiveTab('overview');
  }, []);
  const closeProject = useCallback(() => setSelectedProject(null), []);

  return (
    <ProjectModalContext.Provider value={{ selectedProject, openProject, closeProject, activeTab, setActiveTab }}>
      {children}
    </ProjectModalContext.Provider>
  );
}

export function useProjectModal() {
  return useContext(ProjectModalContext);
}
