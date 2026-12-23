import { useRef, useState } from 'react';
import { motion, useScroll } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { experience, education, certifications } from '../../data/experience';

const timeline = [
  ...experience.map(job => ({ name: job.company, title: job.title, period: job.period, notes: job.description })),
  ...education.map(course => ({ name: course.school, title: course.degree, period: course.period,
    notes: [course.location, ...course.achievements] })),
  ...certifications.map(cert => ({ name: cert.issuer, title: cert.name, period: 'Certification' })),
];

export default function Experience() {
  const section = useRef(null);
  const [expanded, setExpanded] = useState(0);
  const { scrollYProgress } = useScroll({ target: section, offset: ['start 65%', 'end 75%'] });
  return (
    <section id="experience" className="wrap chapter history" ref={section}>
      <h2>Experience &amp; education<span>.</span></h2>
      <div className="timeline">
        <motion.div className="timeline-progress" style={{ scaleY: scrollYProgress }} />
        {timeline.map(({ name, title, period, notes }, i) => {
          const summary = <><small>{period}</small><strong>{title}</strong><span>{name}</span></>;
          return (
            <article key={name}>
              {notes ? <>
                <button aria-expanded={expanded === i} onClick={() => setExpanded(expanded === i ? -1 : i)}>
                  {summary}<ChevronDown size={21} />
                </button>
                {expanded === i && <ul>{notes.map(note => <li key={note}>{note}</li>)}</ul>}
              </> : summary}
            </article>
          );
        })}
      </div>
    </section>
  );
}
