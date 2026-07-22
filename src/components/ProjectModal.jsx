import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { ChevronLeft, ChevronRight, GitBranch, ExternalLink, X, Tag, Calendar, Link as LinkIcon, Code, FileText, ExternalLink as ExtLinkIcon } from 'lucide-react';
import { cn } from '../utils/utils';
import Badge from './ui/Badge';
import Button from './ui/Button';
import { useProjectModal } from '../context/ProjectModalContext';

export default function ProjectModal() {
  const { selectedProject, closeProject, currentImageIndex, setCurrentImageIndex, activeTab, setActiveTab } = useProjectModal();

  if (!selectedProject) return null;

  const closeModal = () => {
    closeProject();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft') setCurrentImageIndex(i => (i - 1 + (selectedProject.images?.length || 1)) % (selectedProject.images?.length || 1));
    if (e.key === 'ArrowRight') setCurrentImageIndex(i => (i + 1) % (selectedProject.images?.length || 1));
  };

  return (
    <>
      <Helmet>
        <title>{selectedProject.title} | Hirakjyoti Talukdar</title>
        <meta name="description" content={selectedProject.shortDesc} />
      </Helmet>

      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-2 sm:p-4 bg-black/80 backdrop-blur-sm"
          onClick={closeModal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="bg-white dark:bg-dark-950 rounded-t-3xl sm:rounded-2xl max-w-4xl w-full max-h-[92vh] sm:max-h-[90vh] overflow-hidden shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 p-3 sm:p-4 border-b border-dark-200 dark:border-dark-800 sticky top-0 bg-white/95 dark:bg-dark-950/95 backdrop-blur-sm z-10">
              <h2 id="project-title" className="text-base sm:text-xl font-bold text-dark-900 dark:text-dark-100 max-w-[calc(100%-120px)] truncate">
                {selectedProject.title}
              </h2>
              <div className="flex items-center gap-2">
                <Badge variant="primary" size="sm">{selectedProject.category}</Badge>
                <button
                  onClick={closeModal}
                  className="p-2 rounded-lg text-dark-500 hover:text-dark-900 dark:text-dark-400 dark:hover:text-dark-100 hover:bg-dark-100 dark:hover:bg-dark-800 transition-colors"
                  aria-label="Close project details"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto max-h-[calc(90vh-80px)]">
              {/* Image */}
              <div className="relative aspect-video">
                {selectedProject.image ? (
                  <img
                    src={selectedProject.image}
                    alt={`${selectedProject.title} screenshot`}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="aspect-video bg-gradient-to-br from-primary-500/20 to-purple-500/20 flex items-center justify-center">
                    <Tag className="w-16 h-16 text-primary-500/50" />
                  </div>
                )}
              </div>

              {(selectedProject.github || selectedProject.live) && (
                <div className="p-3 sm:p-4 border-t border-dark-200 dark:border-dark-800">
                  <div className="grid grid-cols-1 sm:flex sm:items-center gap-3">
                    {selectedProject.github && (
                      <a
                        href={selectedProject.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full sm:w-auto justify-center items-center gap-2 px-4 py-3 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors min-h-[44px]"
                      >
                        <GitBranch className="w-4 h-4" />
                        Open on GitHub
                      </a>
                    )}
                    {selectedProject.live && (
                      <motion.a
                        href={selectedProject.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ y: -1, scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        transition={{ duration: 0.2, ease: 'easeOut' }}
                        className="group relative inline-flex w-full sm:w-auto justify-center items-center gap-2 overflow-hidden px-4 py-3 text-sm font-medium rounded-lg border border-cyan-400/30 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10 text-dark-900 dark:text-dark-100 shadow-sm shadow-cyan-500/10 transition-shadow hover:shadow-md hover:shadow-cyan-500/20 dark:hover:bg-dark-900 min-h-[44px]"
                      >
                        <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out" />
                        <ExtLinkIcon className="relative z-10 w-4 h-4 transition-transform duration-200 group-hover:rotate-12 group-hover:scale-110" />
                        <span className="relative z-10">Live Site</span>
                        <span className="relative z-10 ml-1 flex h-2 w-2">
                          <span className="absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75 animate-ping" />
                          <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-300" />
                        </span>
                      </motion.a>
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
                      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                          className="w-full justify-start"
                        >
                          View Source on GitHub
                        </Button>
                        {selectedProject.live && (
                          <Button
                            variant="outline"
                            leftIcon={<ExternalLink className="w-5 h-5" />}
                            onClick={() => { window.open(selectedProject.live, '_blank'); }}
                            className="w-full justify-start"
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
      </AnimatePresence>
    </>
  );
}