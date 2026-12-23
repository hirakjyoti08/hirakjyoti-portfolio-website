import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X, Moon, Sun } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { motion, useScroll } from 'framer-motion';

const links = [
  ['Home', '/'], ['Projects', '/#projects'], ['Research', '/#research'], ['About', '/#about'],
  ['Experience', '/#experience'], ['Resume', '/resume'],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState('/');
  const { theme, toggleTheme } = useTheme();
  const { pathname, key } = useLocation();
  const { scrollYProgress } = useScroll();
  const nav = useRef(null);
  const toggle = useRef(null);
  const list = useRef(null);

  useEffect(() => {
    setOpen(false);
    if (pathname !== '/') return;
    const sections = Array.from(document.querySelectorAll('main section[id]'));
    function track() {
      const current = sections.filter(node => node.getBoundingClientRect().top <= innerHeight * .35).at(-1);
      setSection(current ? '/#' + current.id : '/');
    }
    track();
    window.addEventListener('scroll', track, { passive: true });
    return () => window.removeEventListener('scroll', track);
  }, [pathname, key]);

  useEffect(() => {
    if (!open) return;
    list.current.querySelector('a').focus({ preventScroll: true });
    function dismiss(event) {
      if (!nav.current.contains(event.target)) setOpen(false);
    }
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
    };
  }, [open]);

  const active = pathname === '/' ? section : pathname === '/projects' ? '/#projects' : pathname;
  return (
    <header className="site-head" onKeyDown={e => {
      if (open && e.key === 'Escape') {
        setOpen(false);
        toggle.current.focus();
      }
    }}>
      <nav ref={nav} className="wrap topbar" aria-label="Main">
        <Link to="/" className="monogram" aria-label="Hirakjyoti Talukdar home">HT<span>.</span></Link>
        <div id="navigation" ref={list} className={'navigation' + (open ? ' expanded' : '')}>
          {links.map(([name, href]) =>
            <Link key={name} to={href} aria-current={active === href ? 'location' : undefined}>
              {name}
            </Link>
          )}
        </div>
        <div className="nav-controls">
          <button type="button" className="icon-btn" onClick={toggleTheme}
            aria-label={'Switch to ' + (theme === 'dark' ? 'light' : 'dark') + ' mode'}>
            {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
          </button>
          <Link to="/contact" className="action contact">Get in touch <ArrowUpRight /></Link>
          <button ref={toggle} type="button" className="icon-btn menu" onClick={() => setOpen(!open)}
            aria-controls="navigation" aria-expanded={open} aria-label="Toggle menu">
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
      {pathname === '/' && <motion.div className="page-progress" style={{ scaleX: scrollYProgress }} />}
    </header>
  );
}
