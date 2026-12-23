import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { socialLinks } from '../../data/social';

export default function Footer() {
  return (
    <footer className="wrap site-footer">
      <Link to="/">© {new Date().getFullYear()} Hirakjyoti Talukdar</Link>
      <div>
        {socialLinks.map(({ name, url }) => (
          <a href={url} key={name} target="_blank" rel="noreferrer">{name} <ArrowUpRight size={15} /></a>
        ))}
      </div>
    </footer>
  );
}
