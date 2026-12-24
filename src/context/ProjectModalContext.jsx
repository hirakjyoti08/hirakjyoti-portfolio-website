import { createContext, useContext, useState, useCallback } from 'react';

const ProjectModalContext = createContext(null);

export function ProjectModalProvider({ children }) {
  const [selectedProject, setSelectedProject] = useState(null);

  const openProject = useCallback(project => {
    setSelectedProject(project);
  }, []);
  const closeProject = useCallback(() => setSelectedProject(null), []);

  return (
    <ProjectModalContext.Provider value={{ selectedProject, openProject, closeProject }}>
      {children}
    </ProjectModalContext.Provider>
  );
}

export function useProjectModal() {
  return useContext(ProjectModalContext);
}
