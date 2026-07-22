import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { skills, skillIcons } from '../../data/skills';
import { cn } from '../../utils/utils';
import { staggerContainer, staggerItem } from '../../utils/animations';
import { useMediaQuery } from '../../hooks/useMediaQuery';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('Frontend');
  const isMobile = useMediaQuery({ maxWidth: 767 });
  
  const categories = skills.map(s => s.category);
  
  return (
    <section id="skills" className="section bg-dark-50 dark:bg-dark-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center mb-12 sm:mb-16"
        >
          <h2 className="section-title">Skills & Technologies</h2>
          <p className="section-subtitle">
            I'm constantly learning and expanding my toolkit. Here are the technologies I work with regularly.
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10 sm:mb-12"
        >
          {categories.map((cat, index) => (
            <motion.button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                'px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 min-h-[44px] min-w-[44px] flex items-center justify-center',
                'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-dark-50 dark:focus:ring-offset-dark-900',
                activeCategory === cat
                  ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/25'
                  : 'bg-white dark:bg-dark-800 text-dark-600 dark:text-dark-400 hover:bg-primary-50 dark:hover:bg-primary-900/20 hover:text-primary-600 dark:hover:text-primary-400'
              )}
              style={{ transitionDelay: `${index * 50}ms` }}
              whileHover={!isMobile ? { scale: 1.02 } : {}}
              whileTap={{ scale: 0.98 }}
            >
              {cat}
            </motion.button>
          ))}
        </motion.div>
        
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
            >
              {skills.find(s => s.category === activeCategory)?.items.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  variants={staggerItem}
                  className="group bg-white dark:bg-dark-900 rounded-xl border border-dark-200 dark:border-dark-800 p-4 sm:p-6 hover:border-primary-500/50 dark:hover:border-primary-500/50 transition-all duration-300 hover:shadow-lg"
                >
                  <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400 group-hover:scale-110 transition-transform flex-shrink-0">
                      {skillIcons[skill.icon] || skill.icon}
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-semibold text-dark-900 dark:text-dark-100 text-sm sm:text-base truncate">{skill.name}</h4>
                      <div className="w-full h-1.5 bg-dark-200 dark:bg-dark-800 rounded-full mt-1 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${skill.level}%` }}
                          transition={{ delay: index * 0.1 + 0.3, duration: 1, ease: 'easeOut' }}
                          className="h-full bg-primary-500 rounded-full"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs sm:text-sm text-dark-500 dark:text-dark-400">{skill.level}%</span>
                    <span className="text-xs px-2 py-1 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300">
                      {skill.level >= 90 ? 'Expert' : skill.level >= 75 ? 'Advanced' : 'Intermediate'}
                    </span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}