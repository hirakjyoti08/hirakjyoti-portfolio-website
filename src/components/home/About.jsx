import { motion, useAnimationFrame, useMotionValue } from 'framer-motion';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { Users, Award, Code, BookOpen, TrendingUp, Brain, Server, Database } from 'lucide-react';
import { staggerContainer, staggerItem } from '../../utils/animations';

const stats = [
  { value: '5', label: 'Years Experience', icon: Code },
  { value: '20+', label: 'Projects Completed', icon: Award },
  { value: '20+', label: 'Technologies', icon: BookOpen },
  { value: '5+', label: 'Featured Projects', icon: Users },
];

// Dynamic skill distribution data
const skillDistribution = [
  { name: 'ML/AI', value: 30, color: '#8b5cf6', icon: Brain },
  { name: 'Distributed Systems', value: 25, color: '#f97316', icon: Server },
  { name: 'Backend/DB', value: 20, color: '#06b6d4', icon: Database },
  { name: 'Frontend', value: 15, color: '#22c55e', icon: Code },
  { name: 'DevOps/Tools', value: 10, color: '#ec4899', icon: Award },
];

export default function About() {
  const isMobile = useMediaQuery({ maxWidth: 767 });
  const isTablet = useMediaQuery({ minWidth: 768, maxWidth: 1023 });

  return (
    <section id="about" className="section bg-white dark:bg-dark-950">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center mb-12 sm:mb-16"
        >
          <h2 className="section-title">About Me</h2>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, margin: '-100px' }}
            variants={staggerContainer}
            className="section-subtitle space-y-4 sm:space-y-6 text-left mx-auto text-justify max-w-6xl px-4 leading-relaxed text-base sm:text-lg"
          >
            <motion.p
              key={0}
              variants={staggerItem}
              className="text-dark-600 dark:text-dark-400 leading-relaxed text-base sm:text-lg border-l-4 border-primary-500 pl-4 sm:pl-6 italic"
            >
              A passionate Computer Science Engineer and M.Tech CSE student at NIT Delhi with a focus on AI/ML, Distributed Systems, and Federated Learning. I build scalable, intelligent systems — from research prototypes to production pipelines.
            </motion.p>
            <motion.p
              key={1}
              variants={staggerItem}
              className="text-dark-600 dark:text-dark-400 leading-relaxed text-base sm:text-lg border-l-4 border-primary-500 pl-4 sm:pl-6"
            >
              My work spans database migration pipelines (SQL → NoSQL), large-scale recommendation systems (2.8M+ papers), distributed task schedulers, and decentralized federated learning frameworks. I write clean, maintainable code in Python, C++, and JavaScript, and I'm deeply comfortable with PyTorch, TensorFlow, FAISS, Flower, and cloud-native tooling.
            </motion.p>
            <motion.p
              key={2}
              variants={staggerItem}
              className="text-dark-600 dark:text-dark-400 leading-relaxed text-base sm:text-lg border-l-4 border-primary-500 pl-4 sm:pl-6 font-medium text-primary-700 dark:text-primary-300"
            >
              Currently open to Research Internships, SDE roles, and Collaborations in AI/ML, Distributed Systems, and Systems Engineering. Let's build something impactful together.
            </motion.p>
          </motion.div>
        </motion.div>
        
        <motion.div
          variants={staggerContainer}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12 sm:mb-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              variants={staggerItem}
              className="text-center p-4 sm:p-6 bg-dark-50 dark:bg-dark-900 rounded-2xl border border-dark-200 dark:border-dark-800 hover:border-primary-500/50 dark:hover:border-primary-500/50 transition-colors"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: index * 0.1 + 0.2, type: 'spring', stiffness: 200 }}
                className="inline-flex items-center justify-center w-12 sm:w-14 h-12 sm:h-14 rounded-xl bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 mb-3 sm:mb-4"
              >
                <stat.icon className="w-6 h-6 sm:w-7 sm:h-7" />
              </motion.div>
              <div className="text-2xl sm:text-3xl font-bold text-dark-900 dark:text-dark-100 mb-1">{stat.value}</div>
              <div className="text-xs sm:text-sm text-dark-500 dark:text-dark-400">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Dynamic Graphs Section */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          {/* Skill Distribution - Animated Donut Chart */}
          <motion.div
            className="bg-white dark:bg-dark-900 rounded-2xl border border-dark-200 dark:border-dark-800 p-4 sm:p-6 lg:p-8 hover:border-primary-500/50 dark:hover:border-primary-500/50 transition-colors"
          >
            <h3 className="text-lg sm:text-xl font-bold text-dark-900 dark:text-dark-100 mb-4 sm:mb-6 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-primary-500" />
              Technical Expertise Distribution
            </h3>
            <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 items-center">
              <div className="relative">
                {!isMobile && <SkillDonutChart data={skillDistribution} />}
                {isMobile && (
                  <div className="relative w-48 h-48 mx-auto">
                    <svg viewBox="0 0 200 200" className="w-full h-full transform -rotate-90">
                      <circle
                        cx="100"
                        cy="100"
                        r="70"
                        fill="none"
                        stroke="#e2e8f0"
                        strokeWidth="14"
                        className="dark:stroke-dark-700"
                      />
                      {(() => {
                        const total = skillDistribution.reduce((sum, d) => sum + d.value, 0);
                        let currentAngle = -90;
                        return skillDistribution.map((segment, index) => {
                          const angle = (segment.value / total) * 360;
                          const startAngle = currentAngle;
                          const endAngle = currentAngle + angle;
                          currentAngle += angle;

                          const startRad = (startAngle * Math.PI) / 180;
                          const endRad = (endAngle * Math.PI) / 180;
                          const largeArcFlag = angle > 180 ? 1 : 0;

                          const x1 = 100 + 70 * Math.cos(startRad);
                          const y1 = 100 + 70 * Math.sin(startRad);
                          const x2 = 100 + 70 * Math.cos(endRad);
                          const y2 = 100 + 70 * Math.sin(endRad);

                          const path = `M ${x1} ${y1} A 70 70 0 ${largeArcFlag} 1 ${x2} ${y2}`;

                          return (
                            <motion.path
                              key={segment.name}
                              d={path}
                              stroke={segment.color}
                              strokeWidth="14"
                              fill="none"
                              strokeLinecap="round"
                              style={{
                                filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))',
                              }}
                              animate={{ pathLength: [0, 1] }}
                              transition={{ duration: 1.5, delay: index * 0.2, ease: 'easeOut' }}
                            />
                          );
                        });
                      })()}
                    </svg>
                    <motion.div
                      className="absolute inset-0 flex flex-col items-center justify-center"
                      animate={{ rotate: [0, 0.5, -0.5, 0] }}
                      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                    >
                      <div className="text-2xl sm:text-3xl font-bold text-dark-900 dark:text-dark-100">100%</div>
                      <div className="text-xs sm:text-sm text-dark-500 dark:text-dark-400 mt-1">Technical Focus</div>
                    </motion.div>
                  </div>
                )}
              </div>
              <div className="space-y-3 sm:space-y-4">
                {skillDistribution.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3 sm:gap-4 group"
                  >
                    <motion.div
                      whileHover={{ scale: 1.2 }}
                      className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center text-white"
                      style={{ background: skill.color }}
                    >
                      <skill.icon className="w-4 h-4 sm:w-5 sm:h-5" />
                    </motion.div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium text-dark-900 dark:text-dark-100 text-sm sm:text-base">{skill.name}</span>
                        <span className="text-xs sm:text-sm font-bold text-dark-500 dark:text-dark-400">{skill.value}%</span>
                      </div>
                      <div className="h-1.5 sm:h-2 bg-dark-200 dark:bg-dark-800 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${skill.value}%` }}
                          transition={{ delay: index * 0.1 + 0.5, duration: 1, ease: 'easeOut' }}
                          className="h-full rounded-full"
                          style={{ background: skill.color }}
                        />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.section>
      </div>
    </section>
  );
}

// Animated Donut Chart Component
function SkillDonutChart({ data }) {
  const progress = useMotionValue(0);
  const time = useMotionValue(0);
  useAnimationFrame((t) => {
    time.set(t / 1000);
    progress.set(Math.min(t / 1500, 1));
  });

  const total = data.reduce((sum, d) => sum + d.value, 0);
  let currentAngle = -90;

  return (
    <div className="relative w-56 h-56 sm:w-64 sm:h-64 mx-auto">
      <svg viewBox="0 0 200 200" className="w-full h-full transform -rotate-90">
        {/* Background circle */}
        <circle
          cx="100"
          cy="100"
          r="70"
          fill="none"
          stroke="#e2e8f0"
          strokeWidth="14"
          className="dark:stroke-dark-700"
        />
        {data.map((segment, index) => {
          const angle = (segment.value / total) * 360;
          const startAngle = currentAngle;
          const endAngle = currentAngle + angle * progress.get();
          currentAngle += angle;

          const startRad = (startAngle * Math.PI) / 180;
          const endRad = (endAngle * Math.PI) / 180;
          const largeArcFlag = angle > 180 ? 1 : 0;

          const x1 = 100 + 70 * Math.cos(startRad);
          const y1 = 100 + 70 * Math.sin(startRad);
          const x2 = 100 + 70 * Math.cos(endRad);
          const y2 = 100 + 70 * Math.sin(endRad);

          const path = `M ${x1} ${y1} A 70 70 0 ${largeArcFlag} 1 ${x2} ${y2}`;

          return (
            <motion.path
              key={segment.name}
              d={path}
              stroke={segment.color}
              strokeWidth="14"
              fill="none"
              strokeLinecap="round"
              style={{
                pathLength: progress.get(),
                filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))',
              }}
              animate={{ pathLength: [0, 1] }}
              transition={{ duration: 1.5, delay: index * 0.2, ease: 'easeOut' }}
            />
          );
        })}
      </svg>
      {/* Center content */}
      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center"
        animate={{ rotate: [0, 0.5, -0.5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="text-3xl font-bold text-dark-900 dark:text-dark-100">100%</div>
        <div className="text-sm text-dark-500 dark:text-dark-400 mt-1">Technical Focus</div>
      </motion.div>
      {/* Floating particles */}
      <FloatingParticles count={8} radius={90} colors={data.map(d => d.color)} />
    </div>
  );
}

// Floating Particles Component
function FloatingParticles({ count, radius, colors }) {
  const time = useMotionValue(0);
  useAnimationFrame((t) => time.set(t / 1000));

  const particles = Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * Math.PI * 2;
    const color = colors[i % colors.length];
    const baseRadius = radius + Math.random() * 20 - 10;
    const delay = i * 0.3;
    return { index: i, angle, color, baseRadius, delay };
  });

  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 200 200">
      {particles.map((p) => (
        <motion.circle
          key={p.index}
          cx={100 + p.baseRadius * Math.cos(p.angle + time.get() * 0.3)}
          cy={100 + p.baseRadius * Math.sin(p.angle + time.get() * 0.3)}
          r={3}
          fill={p.color}
          opacity={0.6}
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.6, 1, 0.6],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: p.delay,
            ease: 'easeInOut',
          }}
          style={{ transformOrigin: 'center', transformBox: 'fill-box' }}
        />
      ))}
    </svg>
  );
}