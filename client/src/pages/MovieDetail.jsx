import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api';

export default function MovieDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [shows, setShows] = useState([]);

  useEffect(() => {
    api.get(`/movies/${id}`).then(({ data }) => setMovie(data));
    api.get(`/shows?movie=${id}`).then(({ data }) => setShows(data));
  }, [id]);

  if (!movie) return <div className="spin-wrap"><div className="spin" /></div>;

  return (
    <div className="page" style={{ maxWidth: 1100, margin: '0 auto', padding: '0 1rem' }}>
      {/* Movie hero */}
      <div style={{
        borderRadius: 16, overflow: 'hidden', border: '1px solid var(--border)',
        marginBottom: '3rem', position: 'relative',
        background: movie.poster ? `url(${movie.poster}) center/cover` : 'var(--bg3)',
        minHeight: 340,
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(90deg, rgba(8,11,18,0.97) 40%, rgba(8,11,18,0.3) 100%)',
        }} />
        <div style={{ position: 'relative', padding: '2.5rem', maxWidth: 560 }}>
          <div className="badge-genre" style={{ marginBottom: '1rem' }}>{movie.genre}</div>
          <h1 style={{ fontFamily: 'Bebas Neue', fontSize: 'clamp(2rem, 5vw, 3.5rem)', letterSpacing: '0.04em', lineHeight: 1, marginBottom: '1rem' }}>
            {movie.title}
          </h1>
          <div style={{ display: 'flex', gap: '1.5rem', color: 'var(--muted2)', fontSize: '0.88rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
            <span>🕐 {movie.duration} min</span>
            {movie.rating > 0 && <span>⭐ {movie.rating}/10</span>}
          </div>
          {movie.description && (
            <p style={{ color: 'var(--muted2)', lineHeight: 1.7, fontSize: '0.92rem' }}>{movie.description}</p>
          )}
        </div>
      </div>

      {/* Shows */}
      <h3 style={{ fontFamily: 'Bebas Neue', fontSize: '1.8rem', letterSpacing: '0.05em', marginBottom: '1.5rem' }}>
        Available Shows
      </h3>

      {shows.length === 0 ? (
        <div className="alert-dark alert-info-dark">No shows scheduled for this movie yet.</div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.25rem' }}>
          {shows.map(show => {
            const available = show.totalSeats - show.bookedSeats.length;
            const pct = available / show.totalSeats;
            const avColor = pct > 0.5 ? 'var(--green)' : pct > 0.2 ? 'var(--gold)' : 'var(--red)';
            return (
              <div key={show._id} className="cinema-card" style={{ padding: '1.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                  <div>
                    <div style={{ fontFamily: 'Bebas Neue', fontSize: '1.3rem', letterSpacing: '0.03em' }}>
                      {show.date}
                    </div>
                    <div style={{ color: 'var(--muted2)', fontSize: '0.85rem' }}>🕐 {show.time}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontFamily: 'Bebas Neue', fontSize: '1.4rem', color: 'var(--gold)' }}>₹{show.price}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>per seat</div>
                  </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontSize: '0.82rem', color: 'var(--muted2)' }}>
                  <span>🏛️ Hall {show.hall}</span>
                  <span style={{ color: avColor, fontWeight: 600 }}>{available} seats left</span>
                </div>
                {/* Availability bar */}
                <div style={{ height: 3, background: 'var(--bg2)', borderRadius: 2, marginBottom: '1rem', overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${(available/show.totalSeats)*100}%`, background: avColor, borderRadius: 2, transition: 'width 0.5s' }} />
                </div>
                <Link to={`/book/${show._id}`} className="btn-gold" style={{ width: '100%', justifyContent: 'center', padding: '0.65rem' }}>
                  Select Seats
                </Link>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
