import { useState } from 'react';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Download, GitBranch, GitFork, Mail, MapPin, Award, Briefcase, GraduationCap, Code2, ExternalLink, ChevronDown, ChevronUp, Star, FileText } from 'lucide-react';
import { resumeData } from '../data/resume';
import { cn } from '../utils/utils';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';

const educationLogos = {
  'National Institute of Technology Delhi': '/assets/logo/nitdelhi-logo.jpeg',
  'Central Institute of Technology Kokrajhar, Assam': '/assets/logo/cit-logo.png',
  'Vivekananda Kendra Vidyalaya Nalbari, Assam': '/assets/logo/vkv-logo.png',
};

const skillCategories = [
  { id: 'frontend', label: 'Frontend', icon: Code2 },
  { id: 'backend', label: 'Backend', icon: Code2 },
  { id: 'devops', label: 'DevOps & Tools', icon: Code2 },
  { id: 'other', label: 'Other', icon: Code2 },
];

function SkillBar({ skill }) {
  return (
    <motion.div
      initial={{ width: 0 }}
      animate={{ width: `${skill.level}%` }}
      transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
      className="h-2 bg-primary-500 rounded-full"
    />
  );
}

function SkillCategory({ category, skills }) {
  return (
    <div className="bg-white dark:bg-dark-900 rounded-xl border border-dark-200 dark:border-dark-800 p-6">
      <h3 className="font-semibold text-dark-900 dark:text-dark-100 mb-4 flex items-center gap-2">
        <category.icon className="w-5 h-5 text-primary-600 dark:text-primary-400" />
        {category.label}
      </h3>
      <div className="space-y-4">
        {skills.map((skill) => (
          <div key={skill.name} className="group">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-sm font-medium text-dark-900 dark:text-dark-100">{skill.name}</span>
              <span className="text-sm text-dark-500 dark:text-dark-400">{skill.level}%</span>
            </div>
            <div className="h-2 bg-dark-200 dark:bg-dark-800 rounded-full overflow-hidden">
              <SkillBar skill={skill} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TimelineItem({ item, index, type, logo }) {
  const icons = {
    experience: Briefcase,
    education: GraduationCap,
    certifications: Award,
  };
  const Icon = icons[type];
  
  return (
    <motion.div
      key={item.id}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
      className="relative pl-8 pb-8"
    >
      <div className="absolute left-0 top-1">
        <div className="w-3 h-3 rounded-full bg-primary-500 border-4 border-white dark:border-dark-950 z-10" />
        {index < 2 && <div className="absolute left-1.5 top-7 bottom-0 w-0.5 bg-primary-500/20" />}
      </div>
      
      <div className="bg-white dark:bg-dark-900 rounded-xl border border-dark-200 dark:border-dark-800 p-5 hover:border-primary-500/50 dark:hover:border-primary-500/50 transition-colors">
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400">
            {logo ? (
              <img src={logo} alt={item.school || item.company} className="w-6 h-6 object-contain" />
            ) : (
              <Icon className="w-5 h-5" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-baseline gap-2 mb-2">
              <h4 className="font-semibold text-dark-900 dark:text-dark-100">{item.title}</h4>
              <span className="px-2 py-0.5 text-xs bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full">
                {item.period}
              </span>
            </div>
            <p className="text-primary-600 dark:text-primary-400 font-medium mb-1">{type === 'education' ? item.school : item.company}</p>
            <p className="text-sm text-dark-500 dark:text-dark-400 mb-3 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" />
              {item.location}
            </p>
            
            {item.description && (
              <div className="space-y-1.5 text-sm text-dark-600 dark:text-dark-400 border-l-2 border-dark-200 dark:border-dark-800 pl-4 ml-10">
                {Array.isArray(item.description) ? (
                  item.description.map((desc, i) => (
                    <p key={i} className="relative">
                      <span className="absolute left-[-11px] top-0.5 w-2 h-2 rounded-full bg-primary-500" />
                      {desc}
                    </p>
                  ))
                ) : (
                  <p className="relative">
                    <span className="absolute left-[-11px] top-0.5 w-2 h-2 rounded-full bg-primary-500" />
                    {item.description}
                  </p>
                )}
              </div>
            )}
            
            {item.achievements && item.achievements.length > 0 && (
              <div className="mt-4 pt-4 border-t border-dark-200 dark:border-dark-800">
                <h5 className="font-medium text-dark-900 dark:text-dark-100 text-sm mb-2">Key Achievements:</h5>
                <ul className="space-y-1.5 text-sm text-dark-600 dark:text-dark-400">
                  {item.achievements.map((achievement, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Star className="w-3.5 h-3.5 text-amber-500 flex-shrink-0 mt-0.5" />
                      {achievement}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            
            {item.technologies && item.technologies.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {item.technologies.map((tech) => (
                  <span key={tech} className="px-2 py-1 text-xs bg-dark-100 dark:bg-dark-800 text-dark-600 dark:text-dark-300 rounded-full">
                    {tech}
                  </span>
                ))}
              </div>
            )}
            
            {item.gpa && (
              <p className="mt-2 text-sm text-dark-600 dark:text-dark-400">
                GPA: <span className="font-medium text-dark-900 dark:text-dark-100">{item.gpa}</span>
              </p>
            )}
            
            {item.focus && (
              <p className="mt-2 text-sm text-dark-600 dark:text-dark-400 italic">
                {type === 'education' ? 'Branch' : 'Focus'}: {item.focus}
              </p>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Resume() {
  const [downloadPdf, setDownloadPdf] = useState(false);
  
  const handleDownload = () => {
    setDownloadPdf(true);
    setTimeout(() => setDownloadPdf(false), 1000);
  };
  
  return (
    <>
      <Helmet>
        <title>Resume | Hirakjyoti Talukdar</title>
        <meta name="description" content="Hirakjyoti Talukdar - M.Tech CSE Student Resume" />
      </Helmet>
      
      <div className="min-h-screen bg-white dark:bg-dark-950">
        <header className="relative py-14 sm:py-20 lg:py-28 overflow-hidden bg-white dark:bg-dark-950">
          <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5" />
          <div className="absolute inset-0 bg-gradient-to-br from-primary-50/50 via-transparent to-purple-50/50 dark:from-primary-900/20 dark:via-transparent dark:to-purple-900/20" />
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-center"
              >
                <motion.div
                  initial={{ scale: 0.8, opacity: 0, rotate: -5 }}
                  animate={{ scale: 1, opacity: 1, rotate: 0 }}
                  transition={{ delay: 0.2, duration: 0.6, type: 'spring', stiffness: 120, damping: 15 }}
                  className="inline-block mb-6 relative"
                >
                  <div className="absolute -inset-4 bg-gradient-to-br from-primary-400 to-purple-500 rounded-full opacity-20 blur-xl animate-pulse" />
<img
                      src="/profile.png"
                      alt={`${resumeData.personal.name} - Profile`}
                      className="w-40 h-40 sm:w-48 sm:h-48 lg:w-56 lg:h-56 rounded-full border-4 border-dark-300/40 dark:border-dark-600/40 shadow-2xl object-cover relative z-10 hover:scale-105 transition-transform duration-300"
                    />
                </motion.div>
                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-dark-900 dark:text-dark-100 mb-8 sm:mb-12">{resumeData.personal.name}</h1>
                <p className="text-base sm:text-lg text-dark-500 dark:text-dark-400 max-w-3xl mx-auto mb-6 sm:mb-8 leading-relaxed px-1">{resumeData.personal.summary}</p>
                
                <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mb-6 sm:mb-8">
                  <div className="flex items-center gap-2 text-dark-600 dark:text-dark-400">
                    <MapPin className="w-5 h-5" />
                    {resumeData.personal.location}
                  </div>
                  <div className="flex items-center gap-2 text-dark-600 dark:text-dark-400">
                    <Mail className="w-5 h-5" />
                    {resumeData.personal.email}
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 flex-wrap w-full max-w-xl mx-auto">
                  <a
                    href="/resume.pdf"
                    download="Hirakjyoti_Talukdar_Resume.pdf"
                    onClick={handleDownload}
                    className="w-full sm:w-auto"
                  >
                    <Button
                      className="w-full sm:w-auto bg-primary-600 text-white hover:bg-primary-700 px-6 sm:px-8 py-3 text-base sm:text-lg"
                      leftIcon={<Download className="w-5 h-5" />}
                    >
                      {downloadPdf ? 'Preparing...' : 'Download PDF'}
                    </Button>
                  </a>
                  <Button
                    variant="outline"
                    className="w-full sm:w-auto border-dark-300 dark:border-dark-600 text-dark-700 dark:text-dark-300 hover:bg-dark-100 dark:hover:bg-dark-800 px-6 sm:px-8 py-3 text-base sm:text-lg"
                    onClick={() => window.open(resumeData.personal.github, '_blank')}
                    leftIcon={<GitBranch className="w-5 h-5" />}
                  >
                    GitHub
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full sm:w-auto border-dark-300 dark:border-dark-600 text-dark-700 dark:text-dark-300 hover:bg-dark-100 dark:hover:bg-dark-800 px-6 sm:px-8 py-3 text-base sm:text-lg"
                    onClick={() => window.open(resumeData.personal.linkedin, '_blank')}
                    leftIcon={<GitFork className="w-5 h-5" />}
                  >
                    LinkedIn
                  </Button>
</div>
            </motion.div>
          </div>
          </div>
          {/* Bottom fade overlay to blend header into page background */}
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t
               from-white via-transparent to-transparent
               dark:from-dark-950 dark:via-transparent dark:to-transparent
               pointer-events-none" />
        </header>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8, ease: 'easeOut' }}
          className="hidden md:block absolute bottom-10 left-1/2 -translate-x-1/2 w-full max-w-screen-xl px-4"
        >
          <motion.div
            animate={{
              y: [0, 12, 0],
              opacity: [0.6, 1, 0.6],
            }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-3 text-dark-500 dark:text-dark-400"
          >
            <motion.span
              className="text-xs uppercase tracking-widest font-medium opacity-70"
              animate={{ letterSpacing: ['0.2em', '0.4em', '0.2em'] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              Scroll
            </motion.span>
            <motion.svg
              className="w-7 h-7 text-primary-500 drop-shadow-[0_4px_12px_rgba(14,165,233,0.4)]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              animate={{
                y: [0, 8, 0],
                rotate: [0, 3, -3, 0],
              }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 5v14M19 12l-7 7-7-7" />
            </motion.svg>
            <motion.span
              className="text-[10px] uppercase tracking-widest font-light opacity-50"
              animate={{ opacity: [0.3, 0.8, 0.3] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              Explore
            </motion.span>
          </motion.div>
        </motion.div>

        <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 relative">
          {/* Top fade overlay to blend header gradient into page background */}
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b
               from-primary-50/30 via-transparent to-transparent
               dark:from-primary-900/10 dark:via-transparent dark:to-transparent
               pointer-events-none" />
          <div className="grid lg:grid-cols-3 gap-12 relative z-10">
            <aside className="lg:col-span-1 space-y-8">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, margin: '-100px' }}
                transition={{ duration: 0.6 }}
                className="bg-white dark:bg-dark-900 rounded-xl border border-dark-200 dark:border-dark-800 p-6"
              >
                <h2 className="font-semibold text-dark-900 dark:text-dark-100 mb-4 flex items-center gap-2">
                  <Code2 className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                  Technical Skills
                </h2>
                {Object.entries(resumeData.skills).map(([category, skills], catIndex) => (
                  <motion.div key={category} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: false, margin: '-100px' }} transition={{ duration: 0.4, delay: catIndex * 0.1 }} className="mb-6 last:mb-0">
                    <h3 className="font-medium text-dark-900 dark:text-dark-100 mb-3 capitalize flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-primary-500" />
                      {category}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {skills.map((skill, skillIndex) => (
                        <motion.span
                          key={skill}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: catIndex * 0.1 + skillIndex * 0.03, type: 'spring', stiffness: 200 }}
                          className="px-3 py-1.5 text-sm bg-dark-100 dark:bg-dark-800 text-dark-700 dark:text-dark-300 rounded-full border border-dark-200 dark:border-dark-700 hover:bg-primary-50 dark:hover:bg-primary-900/30 hover:text-primary-700 dark:hover:text-primary-300 hover:border-primary-300 dark:hover:border-primary-700 transition-all duration-300 cursor-default"
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, margin: '-100px' }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="bg-white dark:bg-dark-900 rounded-xl border border-dark-200 dark:border-dark-800 p-6"
              >
                <h2 className="font-semibold text-dark-900 dark:text-dark-100 mb-4 flex items-center gap-2">
                  <Award className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                  Certifications
                </h2>
                <div className="space-y-4">
                  {resumeData.certifications.map((cert, index) => (
                    <motion.div
                      key={cert.id}
                      initial={{ opacity: 0, x: -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: false, margin: '-100px' }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      whileHover={{ x: 5, boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)' }}
                      className="p-4 bg-dark-50 dark:bg-dark-800 rounded-lg border border-dark-200 dark:border-dark-700 hover:border-primary-300 dark:hover:border-primary-700 transition-all duration-300 cursor-pointer"
                    >
                      <h4 className="font-medium text-dark-900 dark:text-dark-100 mb-1 flex items-center gap-2">
                        <Award className="w-4 h-4 text-amber-500" />
                        {cert.name}
                      </h4>
                      <p className="text-sm text-primary-600 dark:text-primary-400 mb-1">{cert.issuer}</p>
                      <p className="text-sm text-dark-500 dark:text-dark-400">{cert.date} • {cert.credentialId}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
              
              </aside>
            
            <div className="lg:col-span-2 space-y-12">
              <section id="experience">
                <motion.h2
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, margin: '-100px' }}
                  transition={{ duration: 0.6 }}
                  className="text-2xl font-bold text-dark-900 dark:text-dark-100 mb-8 flex items-center gap-2"
                >
                  <Briefcase className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                  Professional Experience
                </motion.h2>
                <div className="relative">
                  <div className="absolute left-1.5 top-0 bottom-0 w-0.5 bg-primary-500/20" />
                  {resumeData.experience.map((item, index) => (
                    <motion.div key={item.id} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: false, margin: '-100px' }} transition={{ duration: 0.5, delay: index * 0.15 }}>
                      <TimelineItem item={item} index={index} type="experience" />
                    </motion.div>
                  ))}
                </div>
              </section>
              
              <section id="education">
                <motion.h2
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, margin: '-100px' }}
                  transition={{ duration: 0.6 }}
                  className="text-2xl font-bold text-dark-900 dark:text-dark-100 mb-8 flex items-center gap-2"
                >
                  <GraduationCap className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                  Education
                </motion.h2>
                <div className="relative">
                  <div className="absolute left-1.5 top-0 bottom-0 w-0.5 bg-primary-500/20" />
{resumeData.education.map((item, index) => (
                      <motion.div key={item.id} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: false, margin: '-100px' }} transition={{ duration: 0.5, delay: index * 0.15 }}>
                        <TimelineItem item={item} index={index} type="education" logo={educationLogos[item.school]} />
                      </motion.div>
                    ))}
                </div>
              </section>
              
              <section id="certifications">
                <motion.h2
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, margin: '-100px' }}
                  transition={{ duration: 0.6 }}
                  className="text-2xl font-bold text-dark-900 dark:text-dark-100 mb-8 flex items-center gap-2"
                >
                  <Award className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                  Certifications
                </motion.h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {resumeData.certifications.map((cert, index) => (
                    <motion.div
                      key={cert.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: false, margin: '-100px' }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      whileHover={{ scale: 1.02, boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)' }}
                      className="bg-white dark:bg-dark-900 rounded-xl border border-dark-200 dark:border-dark-800 p-5 hover:border-primary-300 dark:hover:border-primary-700 transition-all duration-300 cursor-pointer"
                    >
                      <h4 className="font-medium text-dark-900 dark:text-dark-100 mb-1 flex items-center gap-2">
                        <Award className="w-4 h-4 text-amber-500" />
                        {cert.name}
                      </h4>
                      <p className="text-sm text-primary-600 dark:text-primary-400 mb-1">{cert.issuer}</p>
                      <p className="text-sm text-dark-500 dark:text-dark-400">{cert.date} • {cert.credentialId}</p>
                    </motion.div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}