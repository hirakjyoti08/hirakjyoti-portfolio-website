import { motion, useMotionValue, useAnimationFrame, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { ArrowRight, GitBranch, Code, Terminal, Rocket } from 'lucide-react';
import Button from '../ui/Button';
import { fadeInUp, staggerContainer, staggerItem } from '../../utils/animations';
import { useMediaQuery } from '../../hooks/useMediaQuery';

const roles = [
  'MTech CSE student at NIT Delhi',
  'AI/ML Enthusiast',
  'Distributed Systems',
  'Federated Learning',
  'Edge Computing',
];

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const isMobile = useMediaQuery('(max-width: 768px)');
  const isTablet = useMediaQuery('(max-width: 1024px)');

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % roles.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-start justify-center overflow-hidden pt-14 lg:pt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            variants={staggerContainer}
            className="text-center lg:text-left"
          >
            <motion.div
              variants={staggerItem}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-medium mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
              </span>
              Currently open to new opportunities
            </motion.div>
            
            <motion.h1
              variants={staggerItem}
              className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight text-dark-900 dark:text-dark-100 leading-tight mb-6"
            >
              Hi, I&apos;m <span className="gradient-text">Hirakjyoti Talukdar</span>
            </motion.h1>
            
            <motion.div
              variants={staggerItem}
              className="mb-8"
            >
              <div className="lg:hidden flex justify-center">
                <span className="text-base sm:text-xl font-medium text-dark-600 dark:text-dark-400 text-center min-h-14 flex items-center justify-center px-4">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={currentIndex}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                      className="block whitespace-nowrap text-center"
                    >
                      {roles[currentIndex]}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </div>

              <div className="hidden lg:block h-20 text-left">
                <span className="text-base sm:text-xl lg:text-2xl font-medium text-dark-600 dark:text-dark-400 relative h-20 block">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={currentIndex}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -30 }}
                      transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                      className="absolute left-0 top-0 whitespace-nowrap text-left"
                    >
                      {roles[currentIndex]}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </div>
            </motion.div>
            
            <motion.p
              variants={staggerItem}
              className="text-base sm:text-lg text-dark-600 dark:text-dark-400 max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed"
            >
              I build scalable AI-powered applications, distributed systems, and developer tools with a focus on performance and real-world impact.
            </motion.p>
            
            <motion.div
              variants={staggerItem}
              className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start"
            >
              <Button size="lg" leftIcon={<Code className="w-5 h-5" />} rightIcon={<ArrowRight className="w-5 h-5" />} href="/projects">
                View Projects
              </Button>
              <Button variant="outline" size="lg" leftIcon={<GitBranch className="w-5 h-5" />} href="https://github.com/hirakjyoti08" target="_blank" rel="noopener noreferrer">
                GitHub
              </Button>
            </motion.div>
            
            <motion.div
              variants={staggerItem}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-6 mt-12 text-sm text-dark-500 dark:text-dark-400"
            >
              <div className="flex items-center gap-2">
                <Rocket className="w-5 h-5 text-primary-500" />
                <span>20+ Projects</span>
              </div>
              <div className="flex items-center gap-2">
                <GitBranch className="w-5 h-5 text-primary-500" />
                <span>280+ Contributions</span>
              </div>
              <div className="flex items-center gap-2">
                <Terminal className="w-5 h-5 text-primary-500" />
                <span>5 Years Experience</span>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative"
          >
            <div className="relative">
              <div className="aspect-square max-w-full sm:max-w-md mx-auto relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 to-purple-500/20 rounded-3xl blur-2xl" />
                <div className="relative bg-white dark:bg-dark-900 rounded-3xl border border-dark-200 dark:border-dark-800 p-6 sm:p-8 shadow-2xl overflow-hidden">
                  <div className="space-y-4 font-mono text-xs sm:text-sm">
                    <div className="flex items-center gap-3 text-dark-500 dark:text-dark-400">
                      <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-500" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500" />
                        <div className="w-3 h-3 rounded-full bg-green-500" />
                      </div>
                      <span className="text-xs">terminal</span>
                    </div>
                    <div className="border-t border-dark-200 dark:border-dark-800 pt-4 space-y-2">
                      <div className="flex gap-2">
                        <span className="text-green-500">hirakjyoti@portfolio</span>
                        <span className="text-dark-500 dark:text-dark-400">:~$</span>
                        <span className="text-primary-500"> whoami</span>
                      </div>
                      <div className="text-dark-600 dark:text-dark-300 ml-10">M.Tech CSE Student | AI/ML & Distributed Systems Enthusiast</div>
                      <div className="flex gap-2">
                        <span className="text-green-500">hirakjyoti@portfolio</span>
                        <span className="text-dark-500 dark:text-dark-400">:~$</span>
                        <span className="text-primary-500"> cat skills.txt</span>
                      </div>
                      <div className="text-dark-600 dark:text-dark-300 ml-10 space-y-1">
                        <div>Python, C++, Machine Learning, Deep Learning</div>
                        <div>Distributed Systems, Federated Learning, Edge Computing</div>
                        <div>PyTorch, TensorFlow, FAISS, Flower, C++</div>
                      </div>
                      <div className="flex gap-2">
                        <span className="text-green-500">hirakjyoti@portfolio</span>
                        <span className="text-dark-500 dark:text-dark-400">:~$</span>
                        <span className="text-primary-500"> npm run build</span>
                      </div>
                      <div className="text-green-500 ml-10">✓ Build successful - Ready to deploy 🚀</div>
                      <div className="flex gap-2">
                        <span className="text-green-500">alex@portfolio</span>
                        <span className="text-dark-500 dark:text-dark-400">:~$</span>
                        <span className="text-primary-500"> _</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <motion.div
                className="absolute -bottom-6 -left-6 w-24 h-24 bg-primary-500/10 rounded-2xl blur-xl"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 4, repeat: Infinity }}
              />
              <motion.div
                className="absolute -top-4 -right-4 w-32 h-32 bg-purple-500/10 rounded-2xl blur-xl"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 4, repeat: Infinity, delay: 1 }}
              />
            </div>
          </motion.div>
        </div>

{/* Centered Dynamic Scroll Indicator */}
        {!isTablet && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.8, ease: 'easeOut' }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 mobile-hidden"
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
              <motion.div className="relative">
                <motion.div
                  className="absolute left-1/2 -translate-x-1/2 w-px h-8 bg-gradient-to-b from-primary-500/60 to-transparent"
                  animate={{ scaleY: [0, 1, 0], opacity: [0, 1, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                />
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
              </motion.div>
              <motion.span
                className="text-[10px] uppercase tracking-widest font-light opacity-50"
                animate={{ opacity: [0.3, 0.8, 0.3] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              >
                Explore
              </motion.span>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
}