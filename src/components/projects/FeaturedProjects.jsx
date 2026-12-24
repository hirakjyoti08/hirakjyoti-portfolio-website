import ProjectArt from './ProjectArt';
import { useState } from 'react';
import useProjectScroll from '../../hooks/useProjectScroll';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, LayoutGrid } from 'lucide-react';
import { categories, projects, getProjectsByCategory } from '../../data/projects';
import { useProjectModal } from '../../context/ProjectModalContext';

function Project({ project }) {
  const { openProject } = useProjectModal();
  const title = project.title.split(':')[0];
  function showProject(event) {
    // Restore focus to the card on close, including in browsers that don't focus on tap.
    event.currentTarget.focus({ preventScroll: true });
    openProject(project);
  }
  return (
    <button className="work" onClick={showProject} aria-haspopup="dialog" aria-label={'Explore ' + title}>
      <ProjectArt id={project.id} />
      <span className="work-copy">
        <strong>{title} <ArrowUpRight size={23} /></strong>
        <span>{project.shortDesc}</span>
        <small>{project.tech.slice(0, 3).map(tool => <span key={tool}>{tool}</span>)}</small>
      </span>
    </button>
  );
}

export function ProjectGrid() {
  const [category, setCategory] = useState('all');
  return (
    <div className="wrap chapter catalog">
      <h1>Projects<span>.</span></h1>
      <div className="choices">
        {categories.map(({ id, label }) => (
          <button key={id} onClick={() => setCategory(id)} aria-pressed={category === id}>{label}</button>
        ))}
      </div>
      <div className="work-grid">
        {getProjectsByCategory(category).map(project => <Project key={project.id} project={project} />)}
      </div>
    </div>
  );
}

export default function FeaturedProjects() {
  const { section, rail, slide, range } = useProjectScroll();
  const count = projects.length;
  const visible = range.end - range.start + 1;
  return (
    <section ref={section} className="wrap chapter gallery" id="projects">
      <div className="gallery-stage">
        <div className="gallery-content">
          <div className="rail-title">
            <h2>Featured projects<span>.</span></h2>
            <div className="rail-buttons">
              <button disabled={range.atStart} onClick={() => slide(-1)} aria-label="Previous project"><ArrowLeft /></button>
              <button disabled={range.atEnd} onClick={() => slide(1)} aria-label="Next project"><ArrowRight /></button>
            </div>
          </div>
          <div ref={rail} className="work-rail">
            {projects.map(project => <Project key={project.id} project={project} />)}
          </div>
          <div className="rail-footer">
            <div className="rail-position">
              <span aria-live="polite">
                {visible > 1 ? range.start + '–' + range.end : range.start} of {count}
              </span>
              <div className="rail-track" aria-hidden="true">
                <div style={{ width: (visible / count) * 100 + '%' }} />
              </div>
            </div>
            <Link className="view-all" to="/projects"><LayoutGrid size={17} /> All projects</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
