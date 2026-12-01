import { Link, NavLink } from 'react-router-dom';

import { site } from '../content/site';

function Header() {
  return (
    <header className="mb-16 flex flex-wrap items-center justify-between gap-6">
      <Link to="/" className="font-serif text-2xl font-semibold text-foreground">
        {site.name}
      </Link>

      <nav aria-label="Main navigation">
        <ul className="flex flex-wrap items-center gap-6">
          {site.navigation.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                className={({ isActive }) =>
                  `font-sans text-sm transition-colors ${
                    isActive
                      ? 'text-foreground underline decoration-2 underline-offset-4'
                      : 'text-muted hover:text-foreground'
                  }`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default Header;
