import { createContext, useContext, useState, useCallback, useEffect } from 'react';

const ProjectModalContext = createContext(null);

export function ProjectModalProvider({ children }) {
  const [selectedProject, setSelectedProject] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState('overview');

  const openProject = useCallback((project) => {
    setSelectedProject(project);
    setCurrentImageIndex(0);
    setActiveTab('overview');
    document.body.style.overflow = 'hidden';
  }, []);

  const closeProject = useCallback(() => {
    setSelectedProject(null);
    setCurrentImageIndex(0);
    setActiveTab('overview');
    document.body.style.overflow = 'unset';
  }, []);

  const handleKeyDown = useCallback((e) => {
    if (!selectedProject) return;
    if (e.key === 'Escape') closeProject();
    if (e.key === 'ArrowLeft') setCurrentImageIndex(i => (i - 1 + (selectedProject.images?.length || 1)) % (selectedProject.images?.length || 1));
    if (e.key === 'ArrowRight') setCurrentImageIndex(i => (i + 1) % (selectedProject.images?.length || 1));
  }, [selectedProject, closeProject]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.addEventListener('keydown', handleKeyDown, { passive: true });
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [handleKeyDown]);

  return (
    <ProjectModalContext.Provider value={{
      selectedProject,
      openProject,
      closeProject,
      currentImageIndex,
      setCurrentImageIndex,
      activeTab,
      setActiveTab,
    }}>
      {children}
    </ProjectModalContext.Provider>
  );
}

export function useProjectModal() {
  const context = useContext(ProjectModalContext);
  if (!context) {
    throw new Error('useProjectModal must be used within a ProjectModalProvider');
  }
  return context;
}