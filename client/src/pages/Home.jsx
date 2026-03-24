import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';

export default function Home() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    api.get('/movies').then(({ data }) => setMovies(data.slice(0, 4)));
  }, []);

  return (
    <div className="page">
      {/* Hero */}
      <div style={{
        minHeight: '70vh', display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center', textAlign: 'center',
        position: 'relative', overflow: 'hidden', padding: '4rem 1rem',
      }}>
        {/* BG gradient */}
        <div style={{
          position: 'absolute', inset: 0, zIndex: 0,
          background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(245,197,24,0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{
            display: 'inline-block', background: 'rgba(245,197,24,0.1)',
            border: '1px solid rgba(245,197,24,0.3)', borderRadius: 20,
            padding: '0.25rem 1rem', fontSize: '0.78rem', fontWeight: 600,
            color: 'var(--gold)', letterSpacing: '0.1em', textTransform: 'uppercase',
            marginBottom: '1.5rem',
          }}>Now Booking</div>
          <h1 style={{
            fontFamily: 'Bebas Neue', fontSize: 'clamp(3.5rem, 10vw, 7rem)',
            lineHeight: 0.95, letterSpacing: '0.04em',
            background: 'linear-gradient(135deg, #fff 30%, var(--gold) 100%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            marginBottom: '1.5rem',
          }}>
            The Best Seat<br />in the House
          </h1>
          <p style={{ color: 'var(--muted2)', fontSize: '1.05rem', maxWidth: 480, margin: '0 auto 2.5rem', lineHeight: 1.7 }}>
            Reserve your perfect cinema experience. Pick your seats, pay instantly, enjoy the show.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/movies" className="btn-gold" style={{ fontSize: '1rem', padding: '0.75rem 2rem' }}>
              🎬 Browse Movies
            </Link>
            <Link to="/register" className="btn-ghost" style={{ fontSize: '1rem', padding: '0.75rem 2rem' }}>
              Create Account
            </Link>
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div style={{
        display: 'flex', justifyContent: 'center', gap: '3rem', flexWrap: 'wrap',
        padding: '2rem 1rem', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)',
        marginBottom: '3rem',
      }}>
        {[['🎬', 'Latest Movies', 'New releases every week'],
          ['💺', 'Choose Your Seat', 'Interactive seat map'],
          ['⚡', 'Instant Booking', 'Confirmed in seconds'],
          ['🔒', 'Secure Payment', 'Safe & encrypted']].map(([icon, title, sub]) => (
          <div key={title} style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '1.8rem', marginBottom: '0.4rem' }}>{icon}</div>
            <div style={{ fontFamily: 'Bebas Neue', fontSize: '1rem', letterSpacing: '0.05em' }}>{title}</div>
            <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>{sub}</div>
          </div>
        ))}
      </div>

      {/* Featured Movies */}
      {movies.length > 0 && (
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '1.5rem' }}>
            <h2 style={{ fontFamily: 'Bebas Neue', fontSize: '2rem', letterSpacing: '0.05em' }}>Now Showing</h2>
            <Link to="/movies" style={{ fontSize: '0.85rem', color: 'var(--gold)', textDecoration: 'none' }}>View All →</Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1.25rem' }}>
            {movies.map(movie => (
              <Link key={movie._id} to={`/movies/${movie._id}`} style={{ textDecoration: 'none' }}>
                <div className="cinema-card" style={{ overflow: 'hidden' }}>
                  <div style={{
                    height: 280, background: movie.poster ? `url(${movie.poster}) center/cover` : 'var(--bg3)',
                    display: 'flex', alignItems: 'flex-end',
                    position: 'relative',
                  }}>
                    {!movie.poster && (
                      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem' }}>🎬</div>
                    )}
                    <div style={{
                      position: 'absolute', inset: 0,
                      background: 'linear-gradient(to top, rgba(8,11,18,0.95) 0%, transparent 60%)',
                    }} />
                    <div style={{ position: 'relative', padding: '1rem' }}>
                      <div className="badge-genre">{movie.genre}</div>
                    </div>
                  </div>
                  <div style={{ padding: '0.85rem 1rem 1rem' }}>
                    <div style={{ fontFamily: 'Bebas Neue', fontSize: '1.1rem', letterSpacing: '0.04em', marginBottom: '0.2rem' }}>{movie.title}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--muted)', display: 'flex', gap: '0.75rem' }}>
                      <span>{movie.duration} min</span>
                      {movie.rating > 0 && <span>⭐ {movie.rating}</span>}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
