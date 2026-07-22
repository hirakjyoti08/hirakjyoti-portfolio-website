import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Mail, ArrowRight, GitBranch, GitFork, Send } from 'lucide-react';
import { cn } from '../../utils/utils';
import Button from '../ui/Button';
import { fadeInUp, staggerContainer, staggerItem } from '../../utils/animations';

const socialLinks = [
  { name: 'GitHub', url: 'https://github.com/alexchen', icon: GitBranch, color: 'hover:text-gray-900 dark:hover:text-gray-100' },
  { name: 'LinkedIn', url: 'https://linkedin.com/in/alexchen', icon: GitFork, color: 'hover:text-blue-600 dark:hover:text-blue-400' },
  { name: 'Twitter', url: 'https://twitter.com/alexchen', icon: Send, color: 'hover:text-sky-500 dark:hover:text-sky-400' },
  { name: 'Email', url: 'mailto:alex.chen@email.com', icon: Mail, color: 'hover:text-red-500 dark:hover:text-red-400' },
];

export default function CTA() {
  return (
    <section className="section bg-primary-600 dark:bg-primary-500 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary-400/20 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Let&apos;s Build Something Amazing Together
          </h2>
          <p className="text-lg sm:text-xl text-primary-100 mb-10 max-w-2xl mx-auto leading-relaxed">
            I&apos;m always open to discussing new projects, creative ideas, or opportunities to be part of your team. 
            Whether you have a question or just want to say hi, feel free to reach out!
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 px-8 py-4 text-lg font-semibold text-primary-600 bg-white rounded-xl hover:bg-primary-50 transition-colors shadow-lg shadow-white/10"
            >
              Get In Touch
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-8 py-4 text-lg font-semibold text-white border-2 border-white/30 rounded-xl hover:bg-white/10 transition-colors"
            >
              View My Work
            </Link>
          </div>
          
          <div className="flex items-center justify-center gap-8">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className={cn(
                  'text-primary-100 transition-colors duration-200',
                  social.color
                )}
              >
                <social.icon className="w-6 h-6" />
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}