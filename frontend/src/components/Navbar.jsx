import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="navbar">
      <NavLink className="brand" to="/">
        <span className="brand-mark">LF</span>
        <span>Campus Lost &amp; Found</span>
      </NavLink>
      <nav className="nav-links" aria-label="Main navigation">
        <NavLink to="/" end>Dashboard</NavLink>
        <NavLink to="/report">Report Item</NavLink>
        <NavLink to="/browse">Browse Items</NavLink>
      </nav>
    </header>
  );
}
