import React, { useEffect, useState } from 'react';
import api from '../api';

const initMovie = { title: '', genre: '', duration: '', description: '', poster: '', rating: '' };
const initShow  = { movie: '', date: '', time: '', hall: '', totalSeats: 50, price: '' };

const GENRES = ['Action','Drama','Comedy','Thriller','Horror','Sci-Fi','Romance','Animation','Documentary','Fantasy'];

function TabBtn({ label, active, onClick }) {
  return (
    <button onClick={onClick} style={{
      padding: '0.5rem 1.25rem', borderRadius: 8, border: 'none', cursor: 'pointer',
      background: active ? 'rgba(245,197,24,0.12)' : 'transparent',
      color: active ? 'var(--gold)' : 'var(--muted2)',
      fontFamily: 'DM Sans', fontWeight: 600, fontSize: '0.88rem',
      borderBottom: active ? '2px solid var(--gold)' : '2px solid transparent',
      transition: 'all 0.2s',
    }}>{label}</button>
  );
}

export default function AdminPanel() {
  const [movies, setMovies] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [movieForm, setMovieForm] = useState(initMovie);
  const [showForm, setShowForm] = useState(initShow);
  const [tab, setTab] = useState('movies');
  const [flash, setFlash] = useState('');

  const fetchMovies = () => api.get('/movies').then(({ data }) => setMovies(data));
  const fetchBookings = () => api.get('/bookings/all').then(({ data }) => setBookings(data));

  useEffect(() => { fetchMovies(); fetchBookings(); }, []);

  const showFlash = msg => { setFlash(msg); setTimeout(() => setFlash(''), 3000); };

  const addMovie = async e => {
    e.preventDefault();
    try {
      await api.post('/movies', { ...movieForm, duration: +movieForm.duration, rating: +movieForm.rating || 0 });
      setMovieForm(initMovie); fetchMovies(); showFlash('✅ Movie added successfully!');
    } catch (err) { showFlash('❌ ' + (err.response?.data?.message || 'Error')); }
  };

  const deleteMovie = async id => {
    if (!window.confirm('Delete this movie?')) return;
    await api.delete(`/movies/${id}`); fetchMovies();
  };

  const addShow = async e => {
    e.preventDefault();
    try {
      await api.post('/shows', { ...showForm, totalSeats: +showForm.totalSeats, price: +showForm.price });
      setShowForm(initShow); showFlash('✅ Show scheduled successfully!');
    } catch (err) { showFlash('❌ ' + (err.response?.data?.message || 'Error')); }
  };

  const statCards = [
    ['🎬', 'Movies', movies.length, 'var(--gold)'],
    ['🎟️', 'Total Bookings', bookings.length, 'var(--blue)'],
    ['💰', 'Revenue', '₹' + bookings.reduce((s, b) => s + b.totalAmount, 0).toLocaleString(), 'var(--green)'],
    ['✅', 'Confirmed', bookings.filter(b => b.status === 'confirmed').length, 'var(--green)'],
  ];

  return (
    <div className="page" style={{ maxWidth: 1100, margin: '0 auto', padding: '0 1rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontFamily: 'Bebas Neue', fontSize: '2.5rem', letterSpacing: '0.05em', marginBottom: '0.3rem' }}>Admin Panel</h2>
        <p style={{ color: 'var(--muted)', fontSize: '0.88rem' }}>Manage movies, shows, and bookings</p>
      </div>

      {flash && (
        <div className={`alert-dark ${flash.startsWith('✅') ? 'alert-ok' : 'alert-err'}`} style={{ marginBottom: '1.5rem' }}>
          {flash}
        </div>
      )}

      {/* Stat cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        {statCards.map(([icon, label, value, color]) => (
          <div key={label} style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 12, padding: '1.25rem' }}>
            <div style={{ fontSize: '1.4rem', marginBottom: '0.5rem' }}>{icon}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '0.25rem' }}>{label}</div>
            <div style={{ fontFamily: 'DM Mono', fontSize: '1.5rem', color, fontWeight: 700 }}>{value}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '0.25rem', borderBottom: '1px solid var(--border)', marginBottom: '1.75rem' }}>
        {['movies', 'shows', 'bookings'].map(t => (
          <TabBtn key={t} label={t.charAt(0).toUpperCase() + t.slice(1)} active={tab === t} onClick={() => setTab(t)} />
        ))}
      </div>

      {/* Movies tab */}
      {tab === 'movies' && (
        <div style={{ display: 'grid', gridTemplateColumns: '360px 1fr', gap: '2rem', alignItems: 'start' }}>
          {/* Form */}
          <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 14, padding: '1.5rem' }}>
            <div style={{ fontFamily: 'Bebas Neue', fontSize: '1.2rem', letterSpacing: '0.05em', marginBottom: '1.25rem' }}>Add New Movie</div>
            <form onSubmit={addMovie}>
              {[['title','Title','text'],['poster','Poster URL (optional)','text']].map(([k,l,t]) => (
                <div key={k} style={{ marginBottom: '1rem' }}>
                  <label className="form-label-dark">{l}</label>
                  <input type={t} className="input-dark" placeholder={l} required={k === 'title'}
                    value={movieForm[k]} onChange={e => setMovieForm({ ...movieForm, [k]: e.target.value })} />
                </div>
              ))}
              <div style={{ marginBottom: '1rem' }}>
                <label className="form-label-dark">Genre</label>
                <select className="input-dark" required value={movieForm.genre} onChange={e => setMovieForm({ ...movieForm, genre: e.target.value })}>
                  <option value="">Select Genre</option>
                  {GENRES.map(g => <option key={g} value={g}>{g}</option>)}
                </select>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                <div>
                  <label className="form-label-dark">Duration (min)</label>
                  <input type="number" className="input-dark" required placeholder="120"
                    value={movieForm.duration} onChange={e => setMovieForm({ ...movieForm, duration: e.target.value })} />
                </div>
                <div>
                  <label className="form-label-dark">Rating /10</label>
                  <input type="number" step="0.1" min="0" max="10" className="input-dark" placeholder="8.5"
                    value={movieForm.rating} onChange={e => setMovieForm({ ...movieForm, rating: e.target.value })} />
                </div>
              </div>
              <div style={{ marginBottom: '1.25rem' }}>
                <label className="form-label-dark">Description</label>
                <textarea className="input-dark" rows={3} placeholder="Brief description…"
                  value={movieForm.description} onChange={e => setMovieForm({ ...movieForm, description: e.target.value })}
                  style={{ resize: 'vertical' }} />
              </div>
              <button type="submit" className="btn-gold" style={{ width: '100%', justifyContent: 'center', padding: '0.75rem' }}>
                Add Movie
              </button>
            </form>
          </div>

          {/* List */}
          <div>
            <div style={{ fontFamily: 'Bebas Neue', fontSize: '1.2rem', letterSpacing: '0.05em', marginBottom: '1rem' }}>
              Movies ({movies.length})
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {movies.map(m => (
                <div key={m._id} style={{
                  background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 10,
                  padding: '0.9rem 1.1rem', display: 'flex', alignItems: 'center', gap: '1rem',
                }}>
                  <div style={{
                    width: 40, height: 40, background: m.poster ? `url(${m.poster}) center/cover` : 'var(--bg3)',
                    borderRadius: 6, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem',
                  }}>{!m.poster && '🎬'}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{m.title}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>{m.genre} · {m.duration}min{m.rating > 0 ? ` · ⭐${m.rating}` : ''}</div>
                  </div>
                  <button className="btn-danger-ghost" onClick={() => deleteMovie(m._id)}>Delete</button>
                </div>
              ))}
              {movies.length === 0 && <div style={{ color: 'var(--muted)', fontSize: '0.88rem' }}>No movies yet.</div>}
            </div>
          </div>
        </div>
      )}

      {/* Shows tab */}
      {tab === 'shows' && (
        <div style={{ maxWidth: 480 }}>
          <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 14, padding: '1.5rem' }}>
            <div style={{ fontFamily: 'Bebas Neue', fontSize: '1.2rem', letterSpacing: '0.05em', marginBottom: '1.25rem' }}>Schedule a Show</div>
            <form onSubmit={addShow}>
              <div style={{ marginBottom: '1rem' }}>
                <label className="form-label-dark">Movie</label>
                <select className="input-dark" required value={showForm.movie} onChange={e => setShowForm({ ...showForm, movie: e.target.value })}>
                  <option value="">Select Movie</option>
                  {movies.map(m => <option key={m._id} value={m._id}>{m.title}</option>)}
                </select>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                <div>
                  <label className="form-label-dark">Date</label>
                  <input type="date" className="input-dark" required value={showForm.date} onChange={e => setShowForm({ ...showForm, date: e.target.value })} />
                </div>
                <div>
                  <label className="form-label-dark">Time</label>
                  <input type="time" className="input-dark" required value={showForm.time} onChange={e => setShowForm({ ...showForm, time: e.target.value })} />
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginBottom: '1.25rem' }}>
                <div>
                  <label className="form-label-dark">Hall</label>
                  <input className="input-dark" required placeholder="A1" value={showForm.hall} onChange={e => setShowForm({ ...showForm, hall: e.target.value })} />
                </div>
                <div>
                  <label className="form-label-dark">Price ₹</label>
                  <input type="number" className="input-dark" required placeholder="250" value={showForm.price} onChange={e => setShowForm({ ...showForm, price: e.target.value })} />
                </div>
                <div>
                  <label className="form-label-dark">Seats</label>
                  <input type="number" className="input-dark" placeholder="50" value={showForm.totalSeats} onChange={e => setShowForm({ ...showForm, totalSeats: e.target.value })} />
                </div>
              </div>
              <button type="submit" className="btn-gold" style={{ width: '100%', justifyContent: 'center', padding: '0.75rem' }}>
                Schedule Show
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Bookings tab */}
      {tab === 'bookings' && (
        <div>
          <div style={{ fontFamily: 'Bebas Neue', fontSize: '1.2rem', letterSpacing: '0.05em', marginBottom: '1rem' }}>
            All Bookings ({bookings.length})
          </div>
          <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 14, overflow: 'hidden' }}>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border)', background: 'var(--bg2)' }}>
                    {['User', 'Movie', 'Date & Time', 'Seats', 'Amount', 'Status'].map(h => (
                      <th key={h} style={{ padding: '0.9rem 1rem', textAlign: 'left', fontSize: '0.72rem', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.07em', fontWeight: 600 }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((b, i) => (
                    <tr key={b._id} style={{ borderBottom: i < bookings.length - 1 ? '1px solid var(--border)' : 'none' }}>
                      <td style={{ padding: '0.85rem 1rem' }}>
                        <div style={{ fontWeight: 500 }}>{b.user?.name}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>{b.user?.email}</div>
                      </td>
                      <td style={{ padding: '0.85rem 1rem', color: 'var(--muted2)' }}>{b.show?.movie?.title}</td>
                      <td style={{ padding: '0.85rem 1rem', color: 'var(--muted2)', fontFamily: 'DM Mono', fontSize: '0.78rem' }}>
                        {b.show?.date}<br/>{b.show?.time}
                      </td>
                      <td style={{ padding: '0.85rem 1rem', color: 'var(--muted2)', fontFamily: 'DM Mono', fontSize: '0.78rem' }}>
                        {b.seats?.join(', ')}
                      </td>
                      <td style={{ padding: '0.85rem 1rem', color: 'var(--gold)', fontFamily: 'DM Mono', fontWeight: 700 }}>₹{b.totalAmount}</td>
                      <td style={{ padding: '0.85rem 1rem' }}>
                        <span className={`badge-status ${b.status === 'confirmed' ? 'badge-confirmed' : 'badge-cancelled'}`}>{b.status}</span>
                      </td>
                    </tr>
                  ))}
                  {bookings.length === 0 && (
                    <tr><td colSpan={6} style={{ padding: '2rem', textAlign: 'center', color: 'var(--muted)' }}>No bookings yet.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
