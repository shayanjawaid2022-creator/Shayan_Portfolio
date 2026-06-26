import { useProfile } from '../hooks/useProfile';

export default function Footer() {
  const { profile } = useProfile();
  const name = profile?.name || 'Shayan Jawaid';
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__inner">
          <div>
            <div className="footer__logo">{name}</div>
            <p className="footer__copy" style={{ marginTop: '0.4rem' }}>
              © {year} {name}. All rights reserved.
            </p>
          </div>
          <nav className="footer__links">
            {[
              { label: 'Work', href: '#portfolio' },
              { label: 'Services', href: '#services' },
              { label: 'About', href: '#about' },
              { label: 'Contact', href: '#contact' },
            ].map((l) => (
              <a key={l.label} href={l.href} className="footer__link">{l.label}</a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
