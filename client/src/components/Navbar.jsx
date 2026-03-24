import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../App';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = () => { logout(); navigate('/login'); };
  const isActive = (path) => location.pathname === path;

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 100,
      background: scrolled ? 'rgba(8,11,18,0.97)' : 'rgba(8,11,18,0.75)',
      backdropFilter: 'blur(20px)',
      borderBottom: '1px solid rgba(255,255,255,0.06)',
      transition: 'background 0.3s',
      padding: '0 2rem',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', height: 64, gap: '2rem' }}>
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{
            width: 34, height: 34, background: 'var(--gold)', borderRadius: 8,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.1rem', fontWeight: 900, color: '#000', flexShrink: 0,
            fontFamily: 'Bebas Neue',
          }}>C</div>
          <span style={{ fontFamily: 'Bebas Neue', fontSize: '1.5rem', letterSpacing: '0.1em', color: 'var(--text)' }}>
            CineBook
          </span>
        </Link>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', marginLeft: '0.5rem' }}>
          {[['/', 'Home'], ['/movies', 'Movies']].map(([path, label]) => (
            <Link key={path} to={path} style={{
              textDecoration: 'none', padding: '0.4rem 0.9rem', borderRadius: 8,
              fontSize: '0.88rem', fontWeight: 500,
              color: isActive(path) ? 'var(--gold)' : 'var(--muted2)',
              background: isActive(path) ? 'rgba(245,197,24,0.1)' : 'transparent',
              transition: 'all 0.2s',
            }}>{label}</Link>
          ))}
          {user?.role === 'admin' && (
            <Link to="/admin" style={{
              textDecoration: 'none', padding: '0.4rem 0.9rem', borderRadius: 8,
              fontSize: '0.88rem', fontWeight: 500,
              color: isActive('/admin') ? 'var(--gold)' : 'var(--muted2)',
              background: isActive('/admin') ? 'rgba(245,197,24,0.1)' : 'transparent',
            }}>Admin</Link>
          )}
        </div>

        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          {user ? (
            <>
              <Link to="/my-bookings" style={{
                textDecoration: 'none', padding: '0.4rem 0.9rem', borderRadius: 8,
                fontSize: '0.85rem', fontWeight: 500,
                color: isActive('/my-bookings') ? 'var(--gold)' : 'var(--muted2)',
                background: isActive('/my-bookings') ? 'rgba(245,197,24,0.1)' : 'transparent',
              }}>My Bookings</Link>
              <div style={{
                display: 'flex', alignItems: 'center', gap: '0.5rem',
                padding: '0.35rem 0.75rem', background: 'var(--bg3)',
                borderRadius: 8, border: '1px solid var(--border)',
              }}>
                <div style={{
                  width: 26, height: 26, borderRadius: '50%',
                  background: 'var(--gold)', color: '#000',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.75rem', fontWeight: 700,
                }}>{user.name[0].toUpperCase()}</div>
                <span style={{ fontSize: '0.82rem', color: 'var(--muted2)' }}>{user.name}</span>
              </div>
              <button onClick={handleLogout} className="btn-ghost" style={{ padding: '0.4rem 0.9rem', fontSize: '0.82rem' }}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" style={{
                textDecoration: 'none', padding: '0.4rem 0.9rem', borderRadius: 8,
                fontSize: '0.88rem', fontWeight: 500, color: 'var(--muted2)',
              }}>Login</Link>
              <Link to="/register" className="btn-gold" style={{ fontSize: '0.85rem', padding: '0.45rem 1.1rem' }}>
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
