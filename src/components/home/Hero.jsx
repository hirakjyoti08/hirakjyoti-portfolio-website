import { ArrowDown, Download, Mail } from 'lucide-react';
import { siGit, siGithub, siMongodb, siNodedotjs, siPython, siPytorch, siReact } from 'simple-icons';
import { Link } from 'react-router-dom';
import { socialLinks } from '../../data/social';
import Portrait from './Portrait';

const stack = [siPython, siPytorch, siReact, siNodedotjs, siMongodb, siGit];

function Brand({ icon, color = 'currentColor' }) {
  return <svg viewBox="0 0 24 24" fill={color} aria-hidden="true"><path d={icon.path} /></svg>;
}

export default function Hero() {
  return (
    <section className="wrap intro" aria-label="Introduction">
      <div className="hero">
        <div className="bio">
          <p className="availability">Open to opportunities</p>
          <h1>Hirakjyoti<br /> Talukdar<span>.</span></h1>
          <p className="role">M.Tech CSE at NIT Delhi</p>
          <p className="summary">I build AI applications and distributed systems.</p>
          <div className="actions">
            <Link className="action primary" to="/#projects">View projects <ArrowDown /></Link>
            <a className="action secondary" href="/resume.pdf" download="Hirakjyoti_Talukdar_Resume.pdf">
              <Download /> Download CV
            </a>
          </div>
          <div className="networks">
            {socialLinks.filter(link => ['GitHub','LinkedIn','Email'].includes(link.name)).map(link =>
              <a key={link.name} href={link.url} aria-label={link.name} title={link.name}
                target={link.name === 'Email' ? undefined : '_blank'} rel="noreferrer">
                {link.name === 'GitHub' && <Brand icon={siGithub} />}
                {link.name === 'LinkedIn' && (
                  <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
                    <path fillRule="evenodd" d="M2 0h20a2 2 0 0 1 2 2v20a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2ZM3.5 9h3.6v11.5H3.5ZM5.3 3a2.1 2.1 0 1 0 .01 4.2A2.1 2.1 0 1 0 5.3 3Zm4.2 6h3.4v1.57h.05c.5-.92 1.65-1.86 3.4-1.86 3.62 0 4.3 2.31 4.3 5.4v6.39h-3.58v-5.67c0-1.35-.03-3.09-1.9-3.09-1.89 0-2.19 1.47-2.19 2.99v5.77H9.5Z" />
                  </svg>
                )}
                {link.name === 'Email' && <Mail strokeWidth={2.5} />}
                {link.name}
              </a>
            )}
          </div>
        </div>
        <Portrait />
      </div>
      <div className="tech">
        <h2>Tech stack</h2>
        <ul>{stack.map(icon => (
          <li key={icon.slug}>
            <Brand icon={icon} color={icon === siReact ? '#06b9e9' : '#' + icon.hex} />
            {icon.title}
          </li>
        ))}</ul>
      </div>
    </section>
  );
}
