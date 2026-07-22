import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GitBranch, GitFork, Send, Mail, Code, ExternalLink, Phone, Video, Terminal } from 'lucide-react';
import { socialLinks, footerLinks } from '../../data/social';
import { cn } from '../../utils/utils';

const iconMap = {
  GitBranch,
  GitFork,
  Send,
  Mail,
  Code,
  ExternalLink,
  Phone,
  Youtube: Video,
  Terminal,
};

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-white dark:bg-dark-950 border-t border-dark-200 dark:border-dark-900" role="contentinfo">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 xl:px-20 py-12 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(280px,1fr)_minmax(0,2.25fr)] lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-1"
          >
            <Link to="/" className="text-2xl font-bold text-dark-900 dark:text-dark-100 mb-4 block">
              Hirakjyoti Talukdar
            </Link>
            <p className="text-dark-600 dark:text-dark-400 text-sm leading-relaxed mb-6">
              Code. Learn. Build. Repeat<br />
              Built with passion, curiosity, and countless cups of coffee.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => {
                const Icon = iconMap[social.icon];
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className={cn(
                      'text-dark-500 dark:text-dark-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors',
                      social.color
                    )}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </motion.div>
          
          <div className="grid w-full grid-cols-3 gap-4 sm:gap-8 xl:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h3 className="font-semibold text-sm sm:text-base text-dark-900 dark:text-dark-100 mb-4 w-full">Navigation</h3>
              <ul className="space-y-2 sm:space-y-3">
                {footerLinks.nav.map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="text-xs sm:text-sm text-dark-600 dark:text-dark-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h3 className="font-semibold text-sm sm:text-base text-dark-900 dark:text-dark-100 mb-4 w-full">Connect</h3>
              <ul className="space-y-2 sm:space-y-3">
                {socialLinks.map((social) => {
                  const Icon = iconMap[social.icon];
                  return (
                    <li key={social.name}>
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs sm:text-sm text-dark-600 dark:text-dark-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                      >
                        <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
                        {social.name}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <h3 className="font-semibold text-sm sm:text-base text-dark-900 dark:text-dark-100 mb-4 w-full">Legal</h3>
              <ul className="space-y-2 sm:space-y-3">
                {footerLinks.legal.map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="text-xs sm:text-sm text-dark-600 dark:text-dark-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 pt-8 border-t border-dark-200 dark:border-dark-800"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-dark-500 dark:text-dark-400">
              © {currentYear} Hirakjyoti Talukdar. Built with React, Vite & Tailwind CSS.
            </p>
            <div className="flex items-center gap-6">
              {footerLinks.legal.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="text-sm text-dark-500 dark:text-dark-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}