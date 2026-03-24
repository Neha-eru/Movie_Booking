import React, { useEffect, useState } from 'react';
import api from '../api';
import { Link } from 'react-router-dom';

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/bookings/my').then(({ data }) => { setBookings(data); setLoading(false); });
  }, []);

  if (loading) return <div className="spin-wrap"><div className="spin" /></div>;

  return (
    <div className="page" style={{ maxWidth: 860, margin: '0 auto', padding: '0 1rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontFamily: 'Bebas Neue', fontSize: '2.5rem', letterSpacing: '0.05em', marginBottom: '0.3rem' }}>My Bookings</h2>
        <p style={{ color: 'var(--muted)', fontSize: '0.88rem' }}>{bookings.length} booking{bookings.length !== 1 ? 's' : ''} total</p>
      </div>

      {bookings.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem 0' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎟️</div>
          <div style={{ fontFamily: 'Bebas Neue', fontSize: '1.5rem', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>No Bookings Yet</div>
          <div style={{ color: 'var(--muted)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>Go grab your seats before they're gone!</div>
          <Link to="/movies" className="btn-gold">Browse Movies</Link>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {bookings.map(b => (
            <div key={b._id} className="cinema-card" style={{ padding: '1.5rem', display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
              {/* Left: movie placeholder */}
              <div style={{
                width: 60, height: 80, background: 'var(--bg3)', borderRadius: 8,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.8rem', flexShrink: 0, border: '1px solid var(--border)',
              }}>🎬</div>

              {/* Middle: details */}
              <div style={{ flex: 1, minWidth: 200 }}>
                <div style={{ fontFamily: 'Bebas Neue', fontSize: '1.3rem', letterSpacing: '0.04em', marginBottom: '0.4rem' }}>
                  {b.show?.movie?.title || 'Movie'}
                </div>
                <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap', fontSize: '0.82rem', color: 'var(--muted2)', marginBottom: '0.6rem' }}>
                  <span>📅 {b.show?.date}</span>
                  <span>🕐 {b.show?.time}</span>
                  <span>🏛️ Hall {b.show?.hall}</span>
                </div>
                <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                  {b.seats?.map(s => (
                    <div key={s} style={{
                      padding: '0.15rem 0.5rem', background: 'var(--bg2)',
                      border: '1px solid var(--border2)', borderRadius: 6,
                      fontSize: '0.72rem', color: 'var(--muted2)', fontFamily: 'DM Mono',
                    }}>Seat {s}</div>
                  ))}
                </div>
              </div>

              {/* Right: amount & status */}
              <div style={{ textAlign: 'right', flexShrink: 0 }}>
                <div style={{ fontFamily: 'DM Mono', fontSize: '1.3rem', color: 'var(--gold)', marginBottom: '0.4rem' }}>
                  ₹{b.totalAmount}
                </div>
                <div className={`badge-status ${b.status === 'confirmed' ? 'badge-confirmed' : 'badge-cancelled'}`}>
                  {b.status}
                </div>
                <div style={{ fontSize: '0.72rem', color: 'var(--muted)', marginTop: '0.5rem' }}>
                  {new Date(b.createdAt).toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' })}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
