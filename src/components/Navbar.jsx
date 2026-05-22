import { navItems } from '../data/portfolio.js';

export default function Navbar() {
  return (
    <header className="site-header">
      <a className="brand-mark" href="#top" aria-label="Alwin Thomas home">
        <span>AT</span>
      </a>
      <nav className="nav-links" aria-label="Primary navigation">
        {navItems.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
