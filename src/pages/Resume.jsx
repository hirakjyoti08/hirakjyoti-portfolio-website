import { Helmet } from 'react-helmet-async';
import { ArrowUpRight, Download, Mail, MapPin } from 'lucide-react';
import Portrait from '../components/home/Portrait';
import { resumeData } from '../data/resume';

const skillLabels = {
  programming: 'Programming', ml: 'Machine learning', frameworks: 'Frameworks',
  databases: 'Databases', distributed: 'Distributed systems', tools: 'Tools',
};

function Record({ item }) {
  return (
    <article className="cv-entry">
      <small>{item.period}</small>
      <h3>{item.title || item.degree}</h3>
      <p>{item.company || item.school}</p>
      <p className="cv-location">{item.location}{item.gpa && ' · ' + (item.gpa.includes('%') ? item.gpa : 'GPA ' + item.gpa)}</p>
      {item.description && <p>{item.description}</p>}
      {item.achievements.length > 0 && (
        <ul>{item.achievements.map(note => <li key={note}>{note}</li>)}</ul>
      )}
      {item.technologies && <ul className="skill-list">
        {item.technologies.map(tool => <li key={tool}>{tool}</li>)}
      </ul>}
    </article>
  );
}

export default function Resume() {
  const { personal, experience, education, skills, certifications } = resumeData;
  return (
    <div className="wrap cv">
      <Helmet>
        <title>Resume | Hirakjyoti Talukdar</title>
        <meta name="description" content="Experience, education and technical skills of Hirakjyoti Talukdar." />
      </Helmet>
      <header className="cv-header">
        <Portrait interactive={false} />
        <div>
          <h1>{personal.name}<span>.</span></h1>
          <p>{personal.title}</p>
          <div className="cv-links">
            <span><MapPin size={16} />{personal.location}</span>
            <a href={'mailto:' + personal.email}><Mail size={16} />{personal.email}</a>
            <a href={personal.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={16} /></a>
            <a href={personal.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={16} /></a>
          </div>
        </div>
        <a className="action primary" href="/resume.pdf" download="Hirakjyoti_Talukdar_Resume.pdf">
          <Download /> Download CV
        </a>
      </header>
      <div className="cv-columns">
        <div>
          <section id="experience">
            <h2>Experience</h2>
            {experience.map(item => <Record key={item.id} item={item} />)}
          </section>
          <section id="education">
            <h2>Education</h2>
            {education.map(item => <Record key={item.id} item={item} />)}
          </section>
        </div>
        <aside>
          <section>
            <h2>Technical skills</h2>
            {Object.entries(skills).map(([name, values]) =>
              <div key={name}><h3>{skillLabels[name]}</h3><p>{values.join(', ')}</p></div>
            )}
          </section>
          <section id="certifications">
            <h2>Certifications</h2>
            {certifications.map(cert => (
              <div key={cert.id}><h3>{cert.name}</h3><p>{cert.issuer}</p></div>
            ))}
          </section>
        </aside>
      </div>
    </div>
  );
}
