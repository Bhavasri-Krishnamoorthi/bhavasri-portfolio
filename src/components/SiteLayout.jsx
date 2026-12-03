import { useEffect, useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import AnimatedTechBackground from './AnimatedTechBackground.jsx';

const navigation = [
  { label: 'Home', to: '/', end: true },
  { label: 'About', to: '/about' },
  { label: 'Skills', to: '/skills' },
  { label: 'Projects', to: '/projects' },
  { label: 'Experience', to: '/experience' },
  { label: 'Certifications', to: '/certifications' },
  { label: 'Contact', to: '/contact' }
];

function SiteLayout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (!isMenuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsMenuOpen(false);
    };
    const desktopBreakpoint = window.matchMedia('(min-width: 768px)');
    const handleBreakpointChange = (event) => {
      if (event.matches) setIsMenuOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    desktopBreakpoint.addEventListener('change', handleBreakpointChange);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      desktopBreakpoint.removeEventListener('change', handleBreakpointChange);
    };
  }, [isMenuOpen]);

  return (
    <div className="portfolio">
      <AnimatedTechBackground />
      <header className="navbar">
        <NavLink to="/" end viewTransition className="logo" aria-label="Bhavasri K, home">
          BK<span>.</span>
        </NavLink>

        <button
          type="button"
          className={`nav-toggle${isMenuOpen ? ' is-open' : ''}`}
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>

        <nav
          id="primary-navigation"
          className={`site-navigation${isMenuOpen ? ' is-open' : ''}`}
          aria-label="Main navigation"
        >
          {navigation.map(({ label, to, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              viewTransition
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
              onClick={() => setIsMenuOpen(false)}
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </header>

      <main className="site-main">
        <Outlet />
      </main>

      <footer className="footer">
        <NavLink to="/" end viewTransition className="logo" aria-label="Back to home">BK<span>.</span></NavLink>
        <NavLink to="/" end viewTransition className="footer-home">BACK TO HOME ↑</NavLink>
      </footer>
    </div>
  );
}

export default SiteLayout;
