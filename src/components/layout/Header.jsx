import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown } from 'lucide-react';
import ThemeToggle from '../ui/ThemeToggle';
import { navLinks } from '../../data/social';
import { cn } from '../../utils/utils';
import { resumeData } from '../../data/resume';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  useEffect(() => {
    setIsOpen(false);
  }, [location]);
  
  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={cn(
        'fixed top-0 left-0 right-0 z-50',
        'bg-white/80 dark:bg-dark-950/80 backdrop-blur-lg',
        'border-b border-dark-200 dark:border-dark-800',
        isScrolled && 'shadow-md'
      )}
      role="banner"
    >
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link
            to="/"
            className="flex items-center gap-2 text-xl font-bold text-dark-900 dark:text-dark-100 hover:opacity-80 transition-opacity"
            aria-label="Go to homepage"
          >
            <span className="text-primary-600 dark:text-primary-400">
              {resumeData.personal.name.split(' ').map(n => n[0]).join('')}
            </span>
            <span className="hidden sm:block">{resumeData.personal.name}</span>
          </Link>
          
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={cn(
                  'text-sm font-medium transition-colors duration-200 relative',
                  'text-dark-600 dark:text-dark-400',
                  'hover:text-primary-600 dark:hover:text-primary-400',
                  'after:absolute after:bottom-[-4px] after:left-0 after:h-0.5 after:w-full after:origin-bottom-right after:scale-x-0 after:bg-primary-500 after:transition-transform after:duration-300',
                  'hover:after:origin-bottom-left hover:after:scale-x-100',
                  location.pathname === link.href && 'text-primary-600 dark:text-primary-400 after:scale-x-100 after:origin-bottom-left'
                )}
              >
                {link.label}
              </Link>
            ))}
            <ThemeToggle size="sm" />
          </div>
          
          <div className="flex items-center gap-3 lg:hidden">
            <ThemeToggle size="sm" className="min-h-[44px] min-w-[44px] flex items-center justify-center" />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-3 rounded-lg text-dark-600 dark:text-dark-400 hover:bg-dark-100 dark:hover:bg-dark-800 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
        
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden overflow-hidden bg-white dark:bg-dark-950 border-t border-dark-200 dark:border-dark-800"
            >
              <div className="py-4 space-y-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    to={link.href}
                    className={cn(
                      'block px-4 py-4 rounded-lg text-base font-medium transition-colors min-h-[44px] flex items-center',
                      'text-dark-600 dark:text-dark-400',
                      'hover:bg-dark-100 dark:hover:bg-dark-800',
                      'hover:text-primary-600 dark:hover:text-primary-400',
                      location.pathname === link.href && 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400'
                    )}
                    onClick={() => setIsOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
}