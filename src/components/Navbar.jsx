import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useProfile } from '../hooks/useProfile';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);
  const { profile } = useProfile();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth < 1024);
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);

  const nameParts = (profile?.name || 'Shayan Jawaid').split(' ');
  const firstName = nameParts[0];
  const lastName = nameParts.slice(1).join(' ');

  const links = [
    { label: 'Work', href: '#portfolio' },
    { label: 'Services', href: '#services' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="navbar__inner">
          <a href="#" className="navbar__logo">
            {firstName}&nbsp;<span>{lastName}</span>
          </a>

          <div className="navbar__links">
            {links.map((l) => (
              <a key={l.label} href={l.href} className="navbar__link">
                {l.label}
              </a>
            ))}
            <Link to="/admin" className="navbar__admin">Admin</Link>
          </div>

          <div className="navbar__right">
            <a href="#contact" className="btn btn-gold" style={{ display: isMobile ? 'none' : 'inline-flex' }}>
              Hire Me
            </a>
            <button
              className={`hamburger ${menuOpen ? 'open' : ''}`}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="mobile-menu__link"
                onClick={() => setMenuOpen(false)}
              >
                {l.label}
              </a>
            ))}
            <a href="#contact" className="btn btn-gold" onClick={() => setMenuOpen(false)}>
              Hire Me
            </a>
            <Link to="/admin" className="navbar__admin" onClick={() => setMenuOpen(false)}>
              Admin
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
