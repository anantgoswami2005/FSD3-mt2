import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getDashboardStats } from '../services/dashboard.service';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getDashboardStats().then(setStats).catch((err) => setError(err.message));
  }, []);

  const cards = stats ? [
    ['Total Reports', stats.total, 'reports'],
    ['Lost Items', stats.lost, 'lost'],
    ['Found Items', stats.found, 'found'],
    ['Open Reports', stats.open, 'open'],
    ['Returned Items', stats.returned, 'returned'],
  ] : [];

  return (
    <section className="page">
      <div className="hero-panel">
        <div>
          <p className="eyebrow">Campus community portal</p>
          <h1>Lost something? Found something?</h1>
          <p>Report campus items and help them find their way back home.</p>
        </div>
        <Link className="primary-button" to="/report">Report an Item</Link>
      </div>
      {error && <div className="alert error">{error}</div>}
      <div className="stats-grid">
        {cards.map(([label, value, type]) => (
          <article className={`stat-card stat-${type}`} key={label}><span>{label}</span><strong>{value}</strong></article>
        ))}
      </div>
      {!stats && !error && <div className="loading">Loading dashboard...</div>}
    </section>
  );
}
