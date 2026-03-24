import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';

export default function Movies() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    api.get('/movies').then(({ data }) => { setMovies(data); setLoading(false); });
  }, []);

  const filtered = movies.filter(m =>
    m.title.toLowerCase().includes(search.toLowerCase()) ||
    m.genre.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <div className="spin-wrap"><div className="spin" /></div>;

  return (
    <div className="page" style={{ maxWidth: 1200, margin: '0 auto', padding: '0 1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ fontFamily: 'Bebas Neue', fontSize: '2.5rem', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>Now Showing</h2>
          <p style={{ color: 'var(--muted)', fontSize: '0.88rem' }}>{movies.length} movies available</p>
        </div>
        <input className="input-dark" placeholder="🔍 Search movies or genres…" style={{ width: 260 }}
          value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      {filtered.length === 0 && (
        <div className="alert-dark alert-info-dark">
          {search ? `No movies matching "${search}"` : 'No movies available yet. Ask an admin to add some!'}
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1.5rem' }}>
        {filtered.map(movie => (
          <Link key={movie._id} to={`/movies/${movie._id}`} style={{ textDecoration: 'none' }}>
            <div className="cinema-card" style={{ overflow: 'hidden', height: '100%', display: 'flex', flexDirection: 'column' }}>
              <div style={{
                height: 300, position: 'relative',
                background: movie.poster ? `url(${movie.poster}) center/cover` : 'var(--bg3)',
              }}>
                {!movie.poster && (
                  <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3.5rem' }}>🎬</div>
                )}
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(to top, rgba(8,11,18,0.9) 0%, transparent 55%)',
                }} />
                {movie.rating > 0 && (
                  <div style={{
                    position: 'absolute', top: 10, right: 10,
                    background: 'rgba(8,11,18,0.8)', backdropFilter: 'blur(8px)',
                    borderRadius: 8, padding: '0.25rem 0.5rem',
                    fontSize: '0.78rem', fontWeight: 600, color: 'var(--gold)',
                    border: '1px solid rgba(245,197,24,0.3)',
                  }}>⭐ {movie.rating}</div>
                )}
                <div style={{ position: 'absolute', bottom: 10, left: 10 }}>
                  <div className="badge-genre">{movie.genre}</div>
                </div>
              </div>
              <div style={{ padding: '1rem', flex: 1, display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <div style={{ fontFamily: 'Bebas Neue', fontSize: '1.15rem', letterSpacing: '0.04em' }}>{movie.title}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>{movie.duration} min</div>
                {movie.description && (
                  <div style={{ fontSize: '0.8rem', color: 'var(--muted2)', lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {movie.description}
                  </div>
                )}
                <div style={{ marginTop: 'auto', paddingTop: '0.75rem' }}>
                  <div style={{ textAlign: 'center', background: 'rgba(245,197,24,0.08)', border: '1px solid rgba(245,197,24,0.2)', borderRadius: 8, padding: '0.5rem', fontSize: '0.82rem', color: 'var(--gold)', fontWeight: 600 }}>
                    View Shows →
                  </div>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
