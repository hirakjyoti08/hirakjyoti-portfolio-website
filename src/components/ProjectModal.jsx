import { useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight, ScanLine, Terminal, ChartColumn, ChevronDown, ChevronLeft, ChevronRight, Layers, Play, X } from 'lucide-react';
import { useProjectModal } from '../context/ProjectModalContext';
import { projects } from '../data/projects';
import { stories } from './projects/tour/stories';
import Model from './projects/tour/Model';
import Architecture from './projects/tour/Architecture';
import Demo from './projects/tour/Demo';
import './projects/tour/tour.css';

const chapters = [['Inspect', ScanLine], ['Console', Terminal], ['Playground', Play], ['Architecture', Layers], ['Results', ChartColumn]];
const titleOf = project => project.title.split(':')[0];
const number = value => String(value).padStart(2, '0');

function ProjectNotes({ text }) {
  return text.trim().split('\n').map((line, index) => {
    if (!line.trim() || line.startsWith('```')) return null;
    if (line.startsWith('## ')) return <h3 key={index}>{line.slice(3)}</h3>;
    const copy = line.replace(/^- /, '• ').split('**').map((part, i) =>
      i % 2 ? <strong key={i}>{part}</strong> : part);
    return <p key={index}>{copy}</p>;
  });
}

function Links({ project }) {
  return <>
    <a href={project.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight /></a>
    {project.live && <a href={project.live} target="_blank" rel="noreferrer">Live site <ArrowUpRight /></a>}
  </>;
}

function ProjectTour({ project, close, open }) {
  const [chapter, setChapter] = useState(0);
  const scroller = useRef(null);
  const story = stories[project.id];
  const title = titleOf(project);
  const index = projects.indexOf(project);
  const previous = projects.at(index - 1);
  const next = projects[(index + 1) % projects.length];

  useLayoutEffect(() => {
    scroller.current.focus({ preventScroll: true });
  }, []);

  function jump(i) {
    const pane = scroller.current;
    const target = pane.children[i];
    pane.scrollTo({ top: target.offsetTop });
    target.focus({ preventScroll: true });
  }

  function track({ currentTarget: pane }) {
    const line = pane.scrollTop + pane.clientHeight * .38;
    const active = Array.from(pane.children).findLastIndex(section => section.offsetTop <= line);
    setChapter(pane.scrollHeight - pane.scrollTop - pane.clientHeight < 2 ? chapters.length - 1 : Math.max(active, 0));
  }

  return (
    <div className="tour" style={{ '--tint': story.color }}>
      <button className="tour-close" onClick={close} aria-label="Close project details"><X /></button>
      <div ref={scroller} className="tour-scroll" onScroll={track} tabIndex={0} aria-label="Project tour">
        <section className="tour-intro" tabIndex={-1}>
          <div className="wrap tour-grid">
            <div className="tour-copy">
              <p className="tour-kicker">{story.category}</p>
              <h2 id="project-title" className={title.length > 12 ? 'long-title' : ''}>{title}<span>.</span></h2>
              <p>{story.intro}</p>
              <div className="tour-actions">
                <button className="action primary" onClick={() => jump(1)}><Terminal /> Console</button>
                <Links project={project} />
              </div>
            </div>
            <Model project={project} story={story} scroller={scroller} />
          </div>
        </section>
        <Demo id={project.id} story={story} title={title} play={() => jump(2)} />
        <Architecture story={story} scroller={scroller} />
        <section className="tour-results" tabIndex={-1}>
          <div className="wrap">
            <p className="tour-kicker">{title}</p>
            <h2>Results &amp; tools<span>.</span></h2>
            <dl>{Object.entries(project.stats).map(([label, value]) =>
              <div key={label}><dt>{label.replace(/([A-Z])/g, ' $1')}</dt><dd>{value}</dd></div>
            )}</dl>
            <ul className="skill-list">{project.tech.map(tool => <li key={tool}>{tool}</li>)}</ul>
            <details>
              <summary>Project details <ChevronDown /></summary>
              <ProjectNotes text={project.longDescription} />
            </details>
            <div className="tour-actions">
              <Links project={project} />
              <a href={project.image} target="_blank" rel="noreferrer">Full preview <ArrowUpRight /></a>
            </div>
          </div>
        </section>
      </div>
      <footer className="tour-toolbar">
        <nav aria-label="Project chapters">
          {chapters.map(([label, Icon], i) => (
            <button key={label} onClick={() => jump(i)} aria-current={chapter === i ? 'location' : undefined}>
              <Icon />{label}
            </button>
          ))}
        </nav>
        <div className="tour-switcher">
          <button onClick={() => open(previous)} aria-label={'Previous project, ' + titleOf(previous)}><ChevronLeft /></button>
          <span>{number(index + 1)} / {number(projects.length)}</span>
          <button onClick={() => open(next)} aria-label={'Next project, ' + titleOf(next)}><ChevronRight /></button>
        </div>
      </footer>
    </div>
  );
}

export default function ProjectModal() {
  const { selectedProject, closeProject, openProject } = useProjectModal();
  const dialog = useRef(null);
  const backdropPress = useRef(false);
  const visible = Boolean(selectedProject);
  useLayoutEffect(() => {
    if (!visible) return;
    const element = dialog.current;
    const trigger = document.activeElement;
    element.showModal();
    element.querySelector('.tour-scroll').focus({ preventScroll: true });
    return () => {
      element.close();
      trigger?.focus({ preventScroll: true });
    };
  }, [visible]);

  if (!visible) return null;
  return (
    <dialog ref={dialog} className="project-viewer" aria-labelledby="project-title" onCancel={closeProject}
      onPointerDown={event => { backdropPress.current = event.target === event.currentTarget; }}
      onClick={event => {
        if (backdropPress.current && event.target === event.currentTarget) closeProject();
      }}>
      <ProjectTour key={selectedProject.id} project={selectedProject} open={openProject} close={closeProject} />
    </dialog>
  );
}
