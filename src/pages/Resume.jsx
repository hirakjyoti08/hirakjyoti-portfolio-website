import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Download, Mail, MapPin } from 'lucide-react';
import Portrait from '../components/home/Portrait';
import { useProjectModal } from '../context/ProjectModalContext';
import { projects } from '../data/projects';
import { resumeData } from '../data/resume';

function ProjectEntry({ item }) {
  const { openProject } = useProjectModal();
  const project = projects.find(project => project.id === item.id);
  return (
    <article className="cv-entry">
      <h3>
        <button className="cv-project" onClick={() => openProject(project)} aria-haspopup="dialog">
          {item.name} <ArrowRight size={18} aria-hidden="true" />
        </button>
      </h3>
      <p>{item.description}</p>
      <ul className="skill-list">{item.tech.map(tool => <li key={tool}>{tool}</li>)}</ul>
      <div className="cv-links">
        <a href={project.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={16} /></a>
        {project.live && <a href={project.live} target="_blank" rel="noreferrer">Live site <ArrowUpRight size={16} /></a>}
      </div>
    </article>
  );
}

export default function Resume() {
  const { personal, experience, education, skills, research, achievements, certifications } = resumeData;
  return (
    <div className="wrap cv">
      <Helmet>
        <title>Resume | Hirakjyoti Talukdar</title>
        <meta name="description" content="Hirakjyoti Talukdar’s education, research, projects and experience in AI and distributed systems." />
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
          <section id="education">
            <h2>Education</h2>
            {education.map(item => (
              <article className="cv-entry" key={item.id}>
                <small>{item.period}</small>
                <h3>{item.school}</h3>
                <p>{item.degree} · <strong>CGPA {item.gpa}</strong></p>
              </article>
            ))}
          </section>
          <section>
            <h2>Research</h2>
            <article className="cv-entry">
              <small>{research.venue}</small>
              <h3>{research.title}</h3>
              <p>{research.summary}</p>
              <p>{research.results}</p>
              <Link className="view-all" to="/#research">Explore the results <ArrowRight size={17} /></Link>
            </article>
          </section>
          <section>
            <h2>Selected projects</h2>
            {resumeData.projects.map(item => <ProjectEntry key={item.id} item={item} />)}
          </section>
          <section id="experience">
            <h2>Experience</h2>
            {experience.map(item => (
              <article className="cv-entry" key={item.id}>
                <small>{item.period}</small>
                <h3>{item.title}</h3>
                <p>{item.company}</p>
                <ul>{item.description.map(note => <li key={note}>{note}</li>)}</ul>
                <ul className="skill-list">{item.technologies.map(tool => <li key={tool}>{tool}</li>)}</ul>
              </article>
            ))}
          </section>
        </div>
        <aside>
          <section>
            <h2>Technical skills</h2>
            {Object.entries(skills).map(([name, values]) =>
              <div key={name}><h3>{name}</h3><p>{values.join(', ')}</p></div>
            )}
          </section>
          <section>
            <h2>Achievements</h2>
            <ul>{achievements.map(note => <li key={note}>{note}</li>)}</ul>
          </section>
          <section id="certifications">
            <h2>Certifications</h2>
            {certifications.map(cert => (
              <div key={cert.id}>
                <h3><a href={cert.url} target="_blank" rel="noreferrer">{cert.name} <ArrowUpRight size={16} /></a></h3>
                <p>{cert.issuer}</p>
              </div>
            ))}
          </section>
        </aside>
      </div>
    </div>
  );
}
