import { Link, NavLink } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function Header() {
  const [theme, setTheme] = useState(() => document.body.dataset.bsTheme || 'light');
  useEffect(() => { document.body.dataset.bsTheme = theme; }, [theme]);

  function toggleTheme() {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-dark">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center" to="/">
          <i className="bi bi-stickies-fill me-2 fs-4"></i>
          <span className="fw-bold">Post Manager</span>
          <span className="brand-badge ms-2">Advanced</span>
        </Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMain">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navMain">
          <ul className="navbar-nav ms-auto align-items-lg-center">
            <li className="nav-item">
              <NavLink to="/" className="nav-link">Posts</NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/posts/new" className="nav-link">New Post</NavLink>
            </li>
            <li className="nav-item d-flex align-items-center ms-2">
              <button className="btn btn-sm btn-outline-light btn-rounded" onClick={toggleTheme}>
                {theme === 'dark' ? <><i className="bi bi-sun-fill me-1"></i>Light</> : <><i className="bi bi-moon-fill me-1"></i>Dark</>}
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
