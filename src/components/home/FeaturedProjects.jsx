import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, GitBranch, ExternalLink } from 'lucide-react';
import { getFeaturedProjects } from '../../data/projects';
import { cn } from '../../utils/utils';
import { fadeInUp, staggerContainer, staggerItem } from '../../utils/animations';
import Badge from '../ui/Badge';
import Button from '../ui/Button';

export default function FeaturedProjects() {
  const projects = getFeaturedProjects();
  
  return (
    <section id="projects" className="section bg-white dark:bg-dark-950">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12"
        >
          <div>
            <h2 className="section-title">Featured Projects</h2>
            <p className="section-subtitle">
              A selection of my recent work showcasing full-stack development, machine learning, and mobile applications.
            </p>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium transition-colors"
          >
            View All Projects
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
        
        <motion.div variants={staggerContainer} className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <Link to={`/projects/${project.id}`} key={project.id}>
              <motion.article
                variants={staggerItem}
                className="group bg-white dark:bg-dark-900 rounded-2xl border border-dark-200 dark:border-dark-800 overflow-hidden hover:border-primary-500/50 dark:hover:border-primary-500/50 hover:shadow-xl transition-all duration-300"
              >
              <div className="relative aspect-video overflow-hidden bg-dark-100 dark:bg-dark-800">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex gap-3 p-4 bg-white/90 dark:bg-dark-950/90 backdrop-blur-sm rounded-xl shadow-lg">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-dark-100 dark:bg-dark-800 text-dark-600 dark:text-dark-400 hover:bg-primary-100 dark:hover:bg-primary-900/30 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                      aria-label="View on GitHub"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <GitBranch className="w-5 h-5" />
                    </a>
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg bg-dark-100 dark:bg-dark-800 text-dark-600 dark:text-dark-400 hover:bg-primary-100 dark:hover:bg-primary-900/30 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                        aria-label="View Live Demo"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <ExternalLink className="w-5 h-5" />
                      </a>
                    )}
                  </div>
                </div>
                {project.image && (
                  <img
                    src={project.image}
                    alt={`${project.title} screenshot`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                )}
              </div>
              
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Badge variant="primary" size="sm">{project.category}</Badge>
                  {project.featured && (
                    <Badge variant="success" size="sm" dot>Featured</Badge>
                  )}
                </div>
                
                <Link to={`/projects/${project.id}`}>
                  <h3 className="text-xl font-bold text-dark-900 dark:text-dark-100 mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                    {project.title}
                  </h3>
                </Link>
                
                <p className="text-dark-600 dark:text-dark-400 text-sm mb-4 line-clamp-2">
                  {project.shortDesc}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.slice(0, 5).map((tech) => (
                    <span key={tech} className="px-2 py-1 text-xs bg-dark-100 dark:bg-dark-800 text-dark-600 dark:text-dark-300 rounded-full">
                      {tech}
                    </span>
                  ))}
                  {project.tech.length > 5 && (
                    <span className="px-2 py-1 text-xs bg-dark-100 dark:bg-dark-800 text-dark-500 dark:text-dark-400 rounded-full">
                      +{project.tech.length - 5} more
                    </span>
                  )}
                </div>
                
                <div className="flex items-center gap-4 text-sm text-dark-500 dark:text-dark-400">
                  {Object.entries(project.stats).map(([key, value]) => (
                    <span key={key} className="flex items-center gap-1">
                      <span className="font-medium text-dark-900 dark:text-dark-100">{value}</span>
                      <span>{key}</span>
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          </Link>
        ))}
        </motion.div>
      </div>
    </section>
  );
}