import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const ProjectContext = createContext(null);

export function ProjectProvider({ children }) {
  const [selectedProject, setSelectedProject] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState('overview');

  const closeModal = useCallback(() => {
    setSelectedProject(null);
    setCurrentImageIndex(0);
    setActiveTab('overview');
  }, []);

  const openProject = useCallback((project) => {
    setSelectedProject(project);
    setCurrentImageIndex(0);
    setActiveTab('overview');
  }, []);

  const handleKeyDown = useCallback((e) => {
    if (!selectedProject) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft') setCurrentImageIndex(i => (i - 1 + (selectedProject.images?.length || 1)) % (selectedProject.images?.length || 1));
    if (e.key === 'ArrowRight') setCurrentImageIndex(i => (i + 1) % (selectedProject.images?.length || 1));
  }, [selectedProject, closeModal]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.addEventListener('keydown', handleKeyDown, { passive: true });
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [handleKeyDown]);

  return (
    <ProjectContext.Provider value={{
      selectedProject,
      setSelectedProject: openProject,
      closeModal,
      currentImageIndex,
      setCurrentImageIndex,
      activeTab,
      setActiveTab,
    }}>
      {children}
    </ProjectContext.Provider>
  );
}

export function useProjectContext() {
  const context = useContext(ProjectContext);
  if (!context) {
    throw new Error('useProjectContext must be used within a ProjectProvider');
  }
  return context;
}