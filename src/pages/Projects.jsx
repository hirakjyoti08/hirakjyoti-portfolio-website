import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, GitBranch, ExternalLink, X, Tag, Calendar, Link as LinkIcon, LayoutDashboard, Code, FileText, ExternalLink as ExtLinkIcon, Database, Brain, Cpu, Zap, Globe } from 'lucide-react';
import { projects, categories } from '../data/projects';
import { cn } from '../utils/utils';
import { fadeInUp, staggerContainer, staggerItem, scaleIn } from '../utils/animations';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import { useProjectModal } from '../context/ProjectModalContext';
import { useMediaQuery } from '../hooks/useMediaQuery';

const projectIcons = {
  1: Database,
  2: Brain,
  3: Cpu,
  4: Zap,
  5: Globe,
  6: Code,
};

const categoryThemes = {
  web: { primary: 'from-emerald-500 to-teal-600' },
  data: { primary: 'from-cyan-500 to-blue-600' },
  ml: { primary: 'from-purple-500 to-pink-600' },
  systems: { primary: 'from-orange-500 to-red-600' },
};

function CategoryPattern({ category }) {
  if (category === 'data') {
    return (
      <svg className="w-full h-full opacity-5" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <pattern id="dataGrid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.5"/>
            <circle cx="10" cy="10" r="2" fill="currentColor"/>
          </pattern>
        </defs>
        <rect width="100" height="100" fill="url(#dataGrid)"/>
      </svg>
    );
  }
  if (category === 'ml') {
    return (
      <svg className="w-full h-full opacity-5" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <pattern id="neuralNet" width="25" height="25" patternUnits="userSpaceOnUse">
            <circle cx="12.5" cy="12.5" r="1.5" fill="currentColor"/>
            <path d="M 12.5 14 L 12.5 25 M 0 12.5 L 25 12.5" stroke="currentColor" strokeWidth="0.3" opacity="0.3"/>
          </pattern>
        </defs>
        <rect width="100" height="100" fill="url(#neuralNet)"/>
      </svg>
    );
  }
  if (category === 'systems') {
    return (
      <svg className="w-full h-full opacity-5" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <pattern id="networkGrid" width="15" height="15" patternUnits="userSpaceOnUse">
            <circle cx="7.5" cy="7.5" r="1" fill="currentColor"/>
            <path d="M 7.5 0 L 7.5 15 M 0 7.5 L 15 7.5" stroke="currentColor" strokeWidth="0.2" opacity="0.2"/>
          </pattern>
        </defs>
        <rect width="100" height="100" fill="url(#networkGrid)"/>
      </svg>
    );
  }
  if (category === 'web') {
    return (
      <svg className="w-full h-full opacity-5" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <pattern id="codePattern" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 10 0 L 10 20 M 0 10 L 20 10" stroke="currentColor" strokeWidth="0.5" opacity="0.3"/>
            <rect x="8" y="8" width="4" height="4" fill="currentColor" opacity="0.5"/>
          </pattern>
        </defs>
        <rect width="100" height="100" fill="url(#codePattern)"/>
      </svg>
    );
  }
  return null;
}

function ParticleBackground({ category }) {
  const [particles, setParticles] = useState([]);
  const theme = categoryThemes[category] || categoryThemes.data;

  useEffect(() => {
    const newParticles = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      speedX: (Math.random() - 0.5) * 0.5,
      speedY: (Math.random() - 0.5) * 0.5,
      opacity: Math.random() * 0.5 + 0.1,
    }));
    setParticles(newParticles);
  }, [category]);

  useEffect(() => {
    const interval = setInterval(() => {
      setParticles(prev => prev.map(p => ({
        ...p,
        x: (p.x + p.speedX + 100) % 100,
        y: (p.y + p.speedY + 100) % 100,
      })));
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map(p => (
        <motion.div
          key={p.id}
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            opacity: p.opacity,
          }}
          className="absolute rounded-full bg-current"
          animate={{ scale: [1, 1.5, 1], opacity: [p.opacity, p.opacity * 2, p.opacity] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: p.id * 0.2 }}
        />
      ))}
    </div>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('all');
  const { selectedProject, openProject, closeProject, currentImageIndex, setCurrentImageIndex, activeTab, setActiveTab } = useProjectModal();
  const isMobile = useMediaQuery({ maxWidth: 767 });

  const filteredProjects = activeCategory === 'all'
    ? projects
    : projects.filter(p => p.category === activeCategory);

  const closeModal = () => {
    closeProject();
  };

  const handleKeyDown = (e) => {
    if (!selectedProject) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft') setCurrentImageIndex(i => (i - 1 + (selectedProject.images?.length || 1)) % (selectedProject.images?.length || 1));
    if (e.key === 'ArrowRight') setCurrentImageIndex(i => (i + 1) % (selectedProject.images?.length || 1));
  };

  // Add keyboard listener
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.addEventListener('keydown', handleKeyDown, { passive: true });
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [selectedProject, closeModal, setCurrentImageIndex]);

  return (
    <>
      <Helmet>
        <title>Projects | Hirakjyoti Talukdar</title>
        <meta name="description" content="Browse my portfolio of AI/ML projects, distributed systems, and full-stack applications." />
      </Helmet>

      <section className="section bg-white dark:bg-dark-950 pt-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center mb-12 sm:mb-16"
          >
            <h1 className="text-3xl sm:text-4xl font-bold text-dark-900 dark:text-dark-100 mb-4">Projects</h1>
            <p className="text-base sm:text-lg text-dark-600 dark:text-dark-400">
              A collection of my work spanning full-stack web development, mobile applications, and machine learning.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10 sm:mb-12"
          >
            {categories.map((cat) => (
              <motion.button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  'px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 min-h-[44px] min-w-[44px] flex items-center justify-center',
                  'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2',
                  activeCategory === cat.id
                    ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/25'
                    : 'bg-white dark:bg-dark-800 text-dark-600 dark:text-dark-400 hover:bg-primary-50 dark:hover:bg-primary-900/20 hover:text-primary-600 dark:hover:text-primary-400'
                )}
                whileHover={!isMobile ? { scale: 1.02 } : {}}
                whileTap={{ scale: 0.98 }}
              >
                {cat.label} <span className="ml-2 opacity-70 hidden sm:inline">({cat.count})</span>
              </motion.button>
            ))}
          </motion.div>

          {/* Project List */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              variants={staggerContainer}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8"
            >
              {filteredProjects.map((project, index) => {
                const theme = categoryThemes[project.category] || categoryThemes.data;
                const Icon = projectIcons[project.id] || Tag;
                const primaryColors = theme.primary.replace('from-', '').replace(' to-', ', ').replace(' to ', ', ');
                return (
                  <motion.article
                    key={project.id}
                    variants={staggerItem}
                    onClick={() => openProject(project)}
                    className="group relative bg-white dark:bg-dark-900 rounded-2xl border border-dark-200 dark:border-dark-800 overflow-hidden hover:border-primary-500/50 dark:hover:border-primary-500/50 hover:shadow-xl hover:-translate-y-2 transition-all duration-500 cursor-pointer"
                  >
                    <div className="relative aspect-video overflow-hidden bg-dark-100 dark:bg-dark-800">
                      {/* Category-specific animated pattern - disabled on mobile */}
                      {!isMobile && <CategoryPattern category={project.category} />}
                      
                      {/* Floating particles - disabled on mobile */}
                      {!isMobile && <ParticleBackground category={project.category} />}
                      
                      {/* Gradient mesh background */}
                      <div className="absolute inset-0 bg-gradient-to-br bg-[length:400%_400%] animate-gradient" style={{ background: `linear-gradient(135deg, ${primaryColors})` }} />
                      
                      {/* Center icon with glow */}
                      <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="absolute inset-0 flex items-center justify-center"
                      >
                        <motion.div
                          whileHover={!isMobile ? { scale: 1.15, rotate: 5 } : {}}
                          transition={{ duration: 0.3 }}
                          className="p-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 group-hover:bg-white/20 transition-all duration-300"
                        >
                          <Icon className="w-10 h-10 text-white/90 drop-shadow-[0_4px_12px_rgba(0,0,0,0.4)]" />
                        </motion.div>
                      </motion.div>
                      
                      {/* Project image - hidden by default, reveals on hover */}
                      {project.image && (
                        <img
                          src={project.image}
                          alt={`${project.title} screenshot`}
                          className="w-full h-full object-cover scale-105 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-500 ease-out"
                          loading="lazy"
                        />
                      )}
                      
                      {/* Bottom action bar */}
                      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 to-transparent transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <motion.div
                              whileHover={!isMobile ? { scale: 1.1 } : {}}
                              className="p-2 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white"
                            >
                              <Icon className="w-5 h-5" />
                            </motion.div>
                            <div>
                              <p className="text-sm font-semibold text-white truncate max-w-[200px]">{project.title}</p>
                              <p className="text-xs text-white/60 truncate max-w-[200px]">{project.shortDesc}</p>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            {project.github && (
                              <motion.button
                                whileHover={!isMobile ? { scale: 1.1 } : {}}
                                whileTap={{ scale: 0.9 }}
                                onClick={(e) => { e.stopPropagation(); window.open(project.github, '_blank'); }}
                                className="p-2 rounded-xl bg-primary-600 text-white backdrop-blur-sm border border-primary-500/50 hover:bg-primary-700 transition-colors"
                                aria-label="View on GitHub"
                              >
                                <GitBranch className="w-5 h-5" />
                              </motion.button>
                            )}
                            {project.live && (
                              <motion.button
                                whileHover={!isMobile ? { scale: 1.1 } : {}}
                                whileTap={{ scale: 0.9 }}
                                onClick={(e) => { e.stopPropagation(); window.open(project.live, '_blank'); }}
                                className="p-2 rounded-xl bg-white/10 text-white backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-colors"
                                aria-label="View Live Demo"
                              >
                                <ExternalLink className="w-5 h-5" />
                              </motion.button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-5 sm:p-6">
                      <div className="flex items-center gap-2 mb-3">
                        <Badge variant="primary" size="sm">{project.category}</Badge>
                        {project.featured && <Badge variant="success" size="sm" dot>Featured</Badge>}
                      </div>
      
                      <Link to={`/projects/${project.id}`}>
                        <h3 className="text-lg sm:text-xl font-bold text-dark-900 dark:text-dark-100 mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                          {project.title}
                        </h3>
                      </Link>
      
                      <p className="text-dark-600 dark:text-dark-400 text-sm mb-4 line-clamp-2">
                        {project.shortDesc}
                      </p>
      
                      <div className="flex flex-wrap gap-2">
                        {project.tech.slice(0, 4).map((tech) => (
                          <span key={tech} className="px-2 py-1 text-xs bg-dark-100 dark:bg-dark-800 text-dark-600 dark:text-dark-300 rounded-full">
                            {tech}
                          </span>
                        ))}
                        {project.tech.length > 4 && (
                          <span className="px-2 py-1 text-xs bg-dark-100 dark:bg-dark-800 text-dark-500 dark:text-dark-400 rounded-full">
                            +{project.tech.length - 4}
                          </span>
                        )}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>
          </AnimatePresence>

          {filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16"
            >
              <Tag className="w-12 h-12 mx-auto text-dark-300 dark:text-dark-600 mb-4" />
              <h3 className="text-xl font-semibold text-dark-900 dark:text-dark-100 mb-2">No projects found</h3>
              <p className="text-dark-500 dark:text-dark-400">Try selecting a different category to see more projects.</p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={closeModal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white dark:bg-dark-950 rounded-2xl sm:rounded-2xl max-w-4xl w-full max-h-[95vh] sm:max-h-[90vh] overflow-hidden shadow-2xl flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-dark-200 dark:border-dark-800 sticky top-0 bg-white/95 dark:bg-dark-950/95 backdrop-blur-sm z-10">
                <h2 id="project-title" className="text-lg sm:text-xl font-bold text-dark-900 dark:text-dark-100 max-w-[calc(100%-120px)] truncate">
                  {selectedProject.title}
                </h2>
                <div className="flex items-center gap-2">
                  <Badge variant="primary" size="sm">{selectedProject.category}</Badge>
                  <button
                    onClick={closeModal}
                    className="p-2 rounded-lg text-dark-500 hover:text-dark-900 dark:text-dark-400 dark:hover:text-dark-100 hover:bg-dark-100 dark:hover:bg-dark-800 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
                    aria-label="Close project details"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto max-h-[calc(95vh-80px)] sm:max-h-[calc(90vh-80px)]">
                {/* Image Carousel */}
                {selectedProject.image ? (
                  <div className="relative aspect-video">
                    <img
                      src={selectedProject.image}
                      alt={`${selectedProject.title} screenshot`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="aspect-video bg-gradient-to-br from-primary-500/20 to-purple-500/20 flex items-center justify-center">
                    <Tag className="w-16 h-16 text-primary-500/50" />
                  </div>
                )}
                {(selectedProject.github || selectedProject.live) && (
                  <div className="p-4 border-t border-dark-200 dark:border-dark-800">
                    <div className="flex items-center gap-3 flex-wrap">
                      {selectedProject.github && (
                        <a
                          href={selectedProject.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group relative inline-flex items-center gap-3 px-5 sm:px-6 py-3 bg-gradient-to-r from-primary-600 to-purple-600 text-white text-sm font-semibold rounded-xl overflow-hidden hover:from-primary-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-dark-950 transition-all duration-300 shadow-lg shadow-primary-500/25 hover:shadow-xl hover:shadow-primary-500/30 min-h-[44px]"
                        >
                          <span className="relative z-10 flex items-center gap-2">
                            <motion.div
                              whileHover={!isMobile ? { rotate: 180, scale: 1.1 } : {}}
                              transition={{ duration: 0.3 }}
                              className="p-1.5 bg-white/20 rounded-lg backdrop-blur-sm"
                            >
                              <GitBranch className="w-4 h-4" />
                            </motion.div>
                            Open on GitHub
                          </span>
                          <motion.div
                            layoutId="underline"
                            className="absolute bottom-0 left-0 h-1 bg-white/30 rounded-t-full"
                            initial={false}
                          />
                          <div className="absolute inset-0 bg-gradient-to-r from-primary-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"
                            initial={false}
                          />
                        </a>
                      )}
                      {selectedProject.live && (
                        <a
                          href={selectedProject.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors min-h-[44px]"
                        >
                          <ExternalLink className="w-4 h-4" />
                          Live Site
                        </a>
                      )}
                    </div>
                  </div>
                )}

                <div className="p-4 sm:p-6 space-y-6">
                  <AnimatePresence mode="wait">
                    {activeTab === 'overview' && (
                      <motion.div
                        key="overview"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-4"
                      >
                        <div className="prose prose-dark dark:prose-invert max-w-none">
                          <p className="text-dark-600 dark:text-dark-400 leading-relaxed">{selectedProject.description}</p>
                          {selectedProject.longDescription && (
                            <div className="mt-4 prose prose-dark dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: selectedProject.longDescription
                              .replace(/^## (.*$)/gim, '<h2>$1</h2>')
                              .replace(/^### (.*$)/gim, '<h3>$1</h3>')
                              .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                              .replace(/^\- (.*$)/gim, '<li>$1</li>')
                              .replace(/\n/g, '<br/>') }} />
                          )}
                        </div>
                      </motion.div>
                    )}

                    {activeTab === 'tech' && (
                      <motion.div
                        key="tech"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-4"
                      >
                        <h3 className="font-semibold text-dark-900 dark:text-dark-100">Tech Stack</h3>
                        <div className="flex flex-wrap gap-2">
                          {selectedProject.tech.map((tech) => (
                            <Badge key={tech} variant="primary" size="sm">{tech}</Badge>
                          ))}
                        </div>
                        <div className="mt-4 grid gap-4 md:grid-cols-2">
                          {selectedProject.stats && Object.entries(selectedProject.stats).map(([key, value]) => (
                            <div key={key} className="p-4 bg-dark-50 dark:bg-dark-900 rounded-xl text-center">
                              <div className="text-3xl font-bold text-primary-600 dark:text-primary-400">{value}</div>
                              <div className="text-sm text-dark-500 dark:text-dark-400 capitalize">{key}</div>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {activeTab === 'details' && (
                      <motion.div
                        key="details"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-4"
                      >
                        <h3 className="font-semibold text-dark-900 dark:text-dark-100">Project Details</h3>
                        <div className="space-y-3">
                          <div className="flex items-center gap-3 p-3 bg-dark-50 dark:bg-dark-900 rounded-lg">
                            <Calendar className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                            <div>
                              <p className="text-sm text-dark-500 dark:text-dark-400">Timeline</p>
                              <p className="font-medium text-dark-900 dark:text-dark-100">{selectedProject.period || 'Not specified'}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3 p-3 bg-dark-50 dark:bg-dark-900 rounded-lg">
                            <Tag className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                            <div>
                              <p className="text-sm text-dark-500 dark:text-dark-400">Category</p>
                              <p className="font-medium text-dark-900 dark:text-dark-100 capitalize">{selectedProject.category}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3 p-3 bg-dark-50 dark:bg-dark-900 rounded-lg">
                            <Code className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                            <div>
                              <p className="text-sm text-dark-500 dark:text-dark-400">Repository</p>
                              <a href={selectedProject.github} target="_blank" rel="noopener noreferrer" className="font-medium text-primary-600 dark:text-primary-400 hover:underline break-all">{selectedProject.github}</a>
                            </div>
                          </div>
                          {selectedProject.live && (
                            <div className="flex items-center gap-3 p-3 bg-dark-50 dark:bg-dark-900 rounded-lg">
                              <ExtLinkIcon className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                              <div>
                                <p className="text-sm text-dark-500 dark:text-dark-400">Live Demo</p>
                                <a href={selectedProject.live} target="_blank" rel="noopener noreferrer" className="font-medium text-primary-600 dark:text-primary-400 hover:underline break-all">{selectedProject.live}</a>
                              </div>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}

                    {activeTab === 'links' && (
                      <motion.div
                        key="links"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-4"
                      >
                        <h3 className="font-semibold text-dark-900 dark:text-dark-100">Resources & Links</h3>
                        <div className="grid gap-3 sm:grid-cols-2">
                          <Button
                            leftIcon={<GitBranch className="w-5 h-5" />}
                            onClick={() => { window.open(selectedProject.github, '_blank'); }}
                            className="w-full justify-start min-h-[44px]"
                          >
                            View Source on GitHub
                          </Button>
                          {selectedProject.live && (
                            <Button
                              variant="outline"
                              leftIcon={<ExternalLink className="w-5 h-5" />}
                              onClick={() => { window.open(selectedProject.live, '_blank'); }}
                              className="w-full justify-start min-h-[44px]"
                            >
                              Open Live Demo
                            </Button>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}