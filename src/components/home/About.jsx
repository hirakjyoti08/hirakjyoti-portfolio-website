import { motion } from 'framer-motion';
import { Users, Award, Code, BookOpen } from 'lucide-react';
import { fadeInUp, staggerContainer, staggerItem } from '../../utils/animations';
import { experience, education } from '../../data/experience';

const stats = [
  { value: '6+', label: 'Years Experience', icon: Code },
  { value: '50+', label: 'Projects Completed', icon: Award },
  { value: '20+', label: 'Technologies', icon: BookOpen },
  { value: '10+', label: 'Team Members Led', icon: Users },
];

export default function About() {
  return (
    <section id="about" className="section bg-white dark:bg-dark-950">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">
            A passionate full stack developer with 5 years of experience building scalable web applications 
            and leading engineering teams. Currently pursuing MTech CSE at NIT Delhi. I love turning complex problems into simple, beautiful solutions.
          </p>
        </motion.div>
        
        <motion.div
          variants={staggerContainer}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              variants={staggerItem}
              className="text-center p-6 bg-dark-50 dark:bg-dark-900 rounded-2xl border border-dark-200 dark:border-dark-800 hover:border-primary-500/50 dark:hover:border-primary-500/50 transition-colors"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: index * 0.1 + 0.2, type: 'spring', stiffness: 200 }}
                className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 mb-4"
              >
                <stat.icon className="w-7 h-7" />
              </motion.div>
              <div className="text-3xl font-bold text-dark-900 dark:text-dark-100 mb-1">{stat.value}</div>
              <div className="text-sm text-dark-500 dark:text-dark-400">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
        
        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-dark-900 dark:text-dark-100 mb-6">Experience</h3>
            <div className="space-y-6">
              {experience.map((job, index) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white dark:bg-dark-900 rounded-xl border border-dark-200 dark:border-dark-800 p-6 hover:border-primary-500/50 dark:hover:border-primary-500/50 transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                    <div>
                      <h4 className="font-semibold text-dark-900 dark:text-dark-100">{job.title}</h4>
                      <p className="text-primary-600 dark:text-primary-400 text-sm mt-1">{job.company}</p>
                    </div>
                    <div className="text-right sm:text-left">
                      <p className="text-sm text-dark-500 dark:text-dark-400">{job.period}</p>
                      <p className="text-sm text-dark-500 dark:text-dark-400">{job.location}</p>
                    </div>
                  </div>
                  <ul className="space-y-2 text-dark-600 dark:text-dark-400 text-sm">
                    {job.description.map((desc, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="text-primary-500 mt-0.5">→</span>
                        <span>{desc}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {job.technologies?.map((tech) => (
                      <span key={tech} className="px-2 py-1 text-xs bg-dark-100 dark:bg-dark-800 text-dark-600 dark:text-dark-300 rounded-full">
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-dark-900 dark:text-dark-100 mb-6">Education</h3>
            <div className="space-y-6">
              {education.map((edu, index) => (
                <motion.div
                  key={edu.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white dark:bg-dark-900 rounded-xl border border-dark-200 dark:border-dark-800 p-6 hover:border-primary-500/50 dark:hover:border-primary-500/50 transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                    <div>
                      <h4 className="font-semibold text-dark-900 dark:text-dark-100">{edu.degree}</h4>
                      <p className="text-primary-600 dark:text-primary-400 text-sm mt-1">{edu.school}</p>
                    </div>
                    <div className="text-right sm:text-left">
                      <p className="text-sm text-dark-500 dark:text-dark-400">{edu.period}</p>
                      <p className="text-sm text-dark-500 dark:text-dark-400">{edu.location}</p>
                    </div>
                  </div>
                  <p className="text-dark-600 dark:text-dark-400 text-sm mb-3">{edu.focus}</p>
                  {edu.gpa && (
                    <p className="text-sm text-dark-500 dark:text-dark-400 mb-3">GPA: {edu.gpa}</p>
                  )}
                  <ul className="space-y-1 text-sm text-dark-600 dark:text-dark-400">
                    {edu.achievements.map((achievement, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="text-primary-500 mt-0.5">→</span>
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}