import { motion } from 'framer-motion';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { Briefcase, GraduationCap, Award, Code2 } from 'lucide-react';
import { experience, education, certifications } from '../../data/experience';
import { fadeInUp, staggerContainer, staggerItem } from '../../utils/animations';
import { cn } from '../../utils/utils';

const educationLogos = {
  'National Institute of Technology Delhi': '/assets/logo/nitdelhi-logo.jpeg',
  'Central Institute of Technology Kokrajhar, Assam': '/assets/logo/cit-logo.png',
  'Vivekananda Kendra Vidyalaya Nalbari, Assam': '/assets/logo/vkv-logo.png',
};

const sectionIcons = {
  experience: Briefcase,
  education: GraduationCap,
  certifications: Award,
};

function TimelineItem({ item, index, isLast, type, logo }) {
  const icons = {
    experience: Briefcase,
    education: GraduationCap,
    certifications: Award,
  };
  
  const Icon = icons[type];
  
  return (
    <motion.div
      variants={staggerItem}
      className="relative pl-6 sm:pl-8 pb-8 sm:pb-12"
    >
      <div className="absolute left-0 top-1 w-3 h-3 rounded-full bg-primary-500 border-4 border-white dark:border-dark-950 z-10" />
      {!isLast && (
        <div className="absolute left-1.5 sm:left-3 top-5 sm:top-7 bottom-0 w-0.5 bg-dark-200 dark:bg-dark-800" />
      )}
      
      <div className="bg-white dark:bg-dark-900 rounded-xl border border-dark-200 dark:border-dark-800 p-5 sm:p-6 hover:border-primary-500/50 dark:hover:border-primary-500/50 transition-colors">
        <div className="flex items-start gap-3 sm:gap-4">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center flex-shrink-0">
            {logo ? (
              <img 
                src={logo} 
                alt={item.school || item.company} 
                className="w-7 h-7 sm:w-8 sm:h-8 object-contain"
              />
            ) : (
              <Icon className="w-6 h-6 sm:w-6 sm:h-6 text-primary-600 dark:text-primary-400" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-baseline gap-2 mb-2">
              <h4 className="font-semibold text-dark-900 dark:text-dark-100 text-base sm:text-lg">{item.title}</h4>
              <span className="px-2 py-0.5 text-xs bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full">
                {item.period}
              </span>
            </div>
            <p className="text-primary-600 dark:text-primary-400 font-medium mb-3 text-sm sm:text-base">{item.company || item.school}</p>
            <p className="text-sm text-dark-500 dark:text-dark-400 mb-3 flex items-center gap-1">
              <span className="w-4 h-4" />
              {item.location}
            </p>
            
            {item.description && (
              <ul className="space-y-1.5 text-sm text-dark-600 dark:text-dark-400">
                {item.description.map((desc, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-2 flex-shrink-0" />
                    <span>{desc}</span>
                  </li>
                ))}
              </ul>
            )}
            
            {item.achievements && item.achievements.length > 0 && (
              <div className="mt-4 pt-4 border-t border-dark-200 dark:border-dark-800">
                <h5 className="font-medium text-dark-900 dark:text-dark-100 text-sm mb-2">Key Achievements:</h5>
                <ul className="space-y-1.5 text-sm text-dark-600 dark:text-dark-400">
                  {item.achievements.map((achievement, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500 mt-2 flex-shrink-0" />
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            
            {item.technologies && item.technologies.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {item.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-1 text-xs bg-dark-100 dark:bg-dark-800 text-dark-600 dark:text-dark-300 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}
            
            {item.gpa && (
              <p className="mt-2 text-sm text-dark-500 dark:text-dark-400">
                GPA: <span className="font-medium text-dark-900 dark:text-dark-100">{item.gpa}</span>
              </p>
            )}
            
            {item.focus && (
              <p className="mt-2 text-sm text-dark-500 dark:text-dark-400">
                {type === 'education' ? 'Branch' : 'Focus'}: <span className="font-medium text-dark-900 dark:text-dark-100">{item.focus}</span>
              </p>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  const isTablet = useMediaQuery('(max-width: 1024px)');
  
  return (
    <section id="experience" className="section bg-dark-50 dark:bg-dark-950">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="section-title">Experience & Education</h2>
          <p className="section-subtitle text-justify max-w-2xl mx-auto">
            My journey through software engineering, from academic foundations to leading development teams.
          </p>
        </motion.div>
        
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-dark-900 dark:text-dark-100 mb-6 sm:mb-8 flex items-center gap-2">
              <Briefcase className="w-5 h-5 sm:w-6 sm:h-6 text-primary-600 dark:text-primary-400" />
              Professional Experience
            </h3>
            <div className="relative">
              <div className="absolute left-1.5 sm:left-3 top-0 bottom-0 w-0.5 bg-dark-200 dark:bg-dark-800" />
              <motion.div variants={staggerContainer} className="space-y-0">
                {experience.map((item, index) => (
                  <TimelineItem
                    key={item.id}
                    item={item}
                    index={index}
                    isLast={index === experience.length - 1}
                    type="experience"
                  />
                ))}
              </motion.div>
            </div>
          </div>
          
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-dark-900 dark:text-dark-100 mb-6 sm:mb-8 flex items-center gap-2">
              <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6 text-primary-600 dark:text-primary-400" />
              Education
            </h3>
            <div className="relative">
              <div className="absolute left-1.5 sm:left-3 top-0 bottom-0 w-0.5 bg-dark-200 dark:bg-dark-800" />
              <motion.div variants={staggerContainer} className="space-y-0">
                {education.map((item, index) => (
                  <TimelineItem
                    key={item.id}
                    item={item}
                    index={index}
                    isLast={index === education.length - 1}
                    type="education"
                    logo={educationLogos[item.school]}
                  />
                ))}
              </motion.div>
            </div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-10 sm:mt-12"
            >
              <h3 className="text-lg sm:text-xl font-bold text-dark-900 dark:text-dark-100 mb-4 sm:mb-6 flex items-center gap-2">
                <Award className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                Certifications
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {certifications.map((cert) => (
                  <div
                    key={cert.id}
                    className="bg-white dark:bg-dark-900 rounded-xl border border-dark-200 dark:border-dark-800 p-4 sm:p-4 hover:border-primary-500/50 dark:hover:border-primary-500/50 transition-colors"
                  >
                    <h4 className="font-medium text-dark-900 dark:text-dark-100 mb-1 text-sm sm:text-base">{cert.name}</h4>
                    <p className="text-sm text-primary-600 dark:text-primary-400 mb-1">{cert.issuer}</p>
                    <p className="text-sm text-dark-500 dark:text-dark-400">{cert.date} • {cert.credentialId}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}