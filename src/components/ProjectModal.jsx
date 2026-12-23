import { useEffect, useRef } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { useProjectModal } from '../context/ProjectModalContext';

function Description({ text }) {
  return text.trim().split('\n').map((line, index) => {
    if (!line.trim()) return null;
    if (line.startsWith('## ')) return <h3 key={index}>{line.slice(3)}</h3>;
    const copy = line.replace(/^- /, '• ').split('**').map((part, i) =>
      i % 2 ? <strong key={i}>{part}</strong> : part);
    return <p key={index}>{copy}</p>;
  });
}

export default function ProjectModal() {
  const { selectedProject: project, closeProject, activeTab, setActiveTab } = useProjectModal();
  const dialog = useRef(null);
  useEffect(() => {
    if (!project) return;
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, [project]);

  if (!project) return null;
  return (
    <dialog ref={dialog} className="case-study" aria-labelledby="project-title" onCancel={closeProject}
      onClick={event => { if (event.target === dialog.current) closeProject(); }}>
      <header>
        <h2 id="project-title">{project.title.split(':')[0]}</h2>
        <button className="icon-btn" onClick={closeProject} aria-label="Close project details"><X /></button>
      </header>
      <div className="case-body">
        <a className="block" href={project.image} target="_blank" rel="noreferrer"
          aria-label={'Open full-size preview of ' + project.title.split(':')[0] + ' in a new tab'}>
          <img src={project.image} alt={project.imageAlt || project.title} className="cursor-zoom-in" />
        </a>
        <div className="case-copy">
          <div className="choices">
            {['overview', 'tech', 'details'].map((tab, index) =>
              <button key={tab} aria-pressed={tab === activeTab} onClick={() => setActiveTab(tab)}>
                {['Overview','Tech stack','Details'][index]}
              </button>
            )}
          </div>
          {activeTab === 'overview' && <p>{project.description}</p>}
          {activeTab === 'tech' && <>
            <ul className="skill-list">{project.tech.map(tool => <li key={tool}>{tool}</li>)}</ul>
            <dl>{Object.entries(project.stats).map(([label, value]) =>
              <div key={label}><dt>{label.replace(/([A-Z])/g, ' $1')}</dt><dd>{value}</dd></div>
            )}</dl>
          </>}
          {activeTab === 'details' && <Description text={project.longDescription} />}
        </div>
      </div>
      <footer>
        {project.github && <a href={project.github} className="action primary" target="_blank" rel="noreferrer">GitHub <ArrowUpRight /></a>}
        {project.live && <a href={project.live} className="action secondary" target="_blank" rel="noreferrer">Live site <ArrowUpRight /></a>}
      </footer>
    </dialog>
  );
}
