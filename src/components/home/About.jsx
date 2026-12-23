import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Brain, ChevronDown, Code2, Database, Package, Server, Wrench } from 'lucide-react';
import { skills } from '../../data/skills';

const icons = { Code: Code2, Brain, Package, Database, Server, Tools: Wrench };

export default function About() {
  const [current, setCurrent] = useState(skills[1]);
  return (
    <section className="wrap chapter split" id="about">
      <div>
        <h2>About me<span>.</span></h2>
        <p>I’m a computer science master’s student at NIT Delhi. I’m curious about how machines learn together when their data lives on different devices.</p>
        <p>At IIT Kharagpur, I studied how traffic patterns could guide the placement of computing resources along a vehicle’s route. Today, I explore similar questions in federated learning and distributed systems.</p>
        <Link className="view-all" to="/resume">Read my résumé <ArrowRight size={18} /></Link>
      </div>
      <div className="toolkit">
        <h3>Skills &amp; tools</h3>
        {skills.map(group => {
          const Icon = icons[group.icon];
          const expanded = current === group;
          return (
            <div className="skill-group" key={group.category}>
              <button aria-expanded={expanded} onClick={() => setCurrent(expanded ? null : group)}>
                <Icon size={20} /> {group.category} <ChevronDown size={18} />
              </button>
              {expanded && <ul className="skill-list">
                {group.items.map(item => <li key={item.name}>{item.name}</li>)}
              </ul>}
            </div>
          );
        })}
      </div>
    </section>
  );
}
