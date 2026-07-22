import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Award, Check } from 'lucide-react';
import { fadeInUp } from '../../utils/animations';

const icons = {
  experience: Briefcase,
  education: GraduationCap,
};

export default function TimelineItem({ item, index, isLast, type }) {
  const Icon = icons[type];
  
  return (
    <motion.div
      key={item.id}
      variants={staggerItem}
      initial="hidden"
      animate="visible"
      transition={{ delay: index * 0.1 }}
      className="relative pl-8 pb-8"
    >
      <div className="absolute left-0 top-1 w-3 h-3 rounded-full bg-primary-500 border-4 border-white dark:border-dark-950 shadow-lg z-10" />
      {!isLast && (
        <div className="absolute left-1.5 top-5 bottom-0 w-0.5 bg-primary-500/20" />
      )}
      
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-white dark:bg-dark-900 rounded-xl border border-dark-200 dark:border-dark-800 p-5 hover:border-primary-500/50 dark:hover:border-primary-500/50 transition-colors"
      >
        <div className="flex items-start gap-3 mb-3">
          <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400">
            <Icon className="w-4 h-4" />
          </div>
          <div className="flex-1 min-w-0">
            {type === 'experience' && (
              <>
                <h4 className="font-semibold text-dark-900 dark:text-dark-100">{item.title}</h4>
                <p className="text-primary-600 dark:text-primary-400 text-sm mt-0.5">{item.company}</p>
              </>
            )}
            {type === 'education' && (
              <>
                <h4 className="font-semibold text-dark-900 dark:text-dark-100">{item.degree}</h4>
                <p className="text-primary-600 dark:text-primary-400 text-sm mt-0.5">{item.school}</p>
              </>
            )}
          </div>
          <div className="text-right whitespace-nowrap flex-shrink-0">
            <p className="text-sm text-dark-500 dark:text-dark-400">{item.period}</p>
            <p className="text-xs text-dark-400 dark:text-dark-500">{item.location}</p>
          </div>
        </div>
        
        <ul className="space-y-1.5 text-sm text-dark-600 dark:text-dark-400 border-l-2 border-dark-200 dark:border-dark-800 pl-4 ml-11">
          {item.description?.map((desc, i) => (
            <li key={i} className="relative">
              <span className="absolute left-[-11px] top-0.5 w-2 h-2 rounded-full bg-primary-500" />
              {desc}
            </li>
          ))}
        </ul>
        
        {item.tech && (
          <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-dark-200 dark:border-dark-800">
            {item.tech.map((tech) => (
              <span key={tech} className="px-2 py-1 text-xs bg-dark-100 dark:bg-dark-800 text-dark-600 dark:text-dark-300 rounded-full">
                {tech}
              </span>
            ))}
          </div>
        )}
        
        {item.achievements && (
          <div className="mt-4">
            <h5 className="text-xs font-medium text-dark-500 dark:text-dark-400 mb-2 flex items-center gap-1">
              <Award className="w-3 h-3" />
              Highlights
            </h5>
            <ul className="space-y-1 text-sm text-dark-600 dark:text-dark-400">
              {item.achievements.map((achievement, i) => (
                <li key={i} className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-green-500 flex-shrink-0 mt-0.5" />
                  {achievement}
                </li>
              ))}
            </ul>
          </div>
        )}
        
        {item.focus && (
          <p className="text-sm text-dark-600 dark:text-dark-400 mt-3 italic">
            {type === 'education' ? 'Branch' : 'Focus'}: {item.focus}
          </p>
        )}
        
        {item.gpa && (
          <p className="text-sm text-dark-600 dark:text-dark-400 mt-3">GPA: {item.gpa}</p>
        )}
      </motion.div>
    </motion.div>
  );
}