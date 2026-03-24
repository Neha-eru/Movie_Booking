import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api';
import { useAuth } from '../App';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'user' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async e => {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      const { data } = await api.post('/auth/register', form);
      login(data.token, data.user);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally { setLoading(false); }
  };

  return (
    <div className="page" style={{ minHeight: '85vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem 1rem' }}>
      <div style={{ width: '100%', maxWidth: 440 }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <div style={{
            width: 56, height: 56, background: 'var(--gold)', borderRadius: 14,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'Bebas Neue', fontSize: '1.8rem', color: '#000', margin: '0 auto 1.25rem',
          }}>C</div>
          <h2 style={{ fontFamily: 'Bebas Neue', fontSize: '2.2rem', letterSpacing: '0.05em', marginBottom: '0.4rem' }}>Create Account</h2>
          <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>Join CineBook today</p>
        </div>

        <div style={{ background: 'var(--card)', borderRadius: 16, border: '1px solid var(--border)', padding: '2rem' }}>
          {error && <div className="alert-dark alert-err">{error}</div>}
          <form onSubmit={handleSubmit}>
            {[['name','Full Name','text','Your name'],['email','Email','email','you@email.com'],['password','Password','password','••••••••']].map(([key,label,type,ph]) => (
              <div key={key} style={{ marginBottom: '1.25rem' }}>
                <label className="form-label-dark">{label}</label>
                <input type={type} className="input-dark" required placeholder={ph}
                  value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })} />
              </div>
            ))}
            <div style={{ marginBottom: '1.75rem' }}>
              <label className="form-label-dark">Account Type</label>
              <select className="input-dark" value={form.role} onChange={e => setForm({ ...form, role: e.target.value })}>
                <option value="user">User – Browse & Book</option>
                <option value="admin">Admin – Manage Movies & Shows</option>
              </select>
            </div>
            <button type="submit" className="btn-gold" disabled={loading}
              style={{ width: '100%', justifyContent: 'center', padding: '0.8rem', fontSize: '0.95rem' }}>
              {loading ? 'Creating…' : 'Create Account'}
            </button>
          </form>
        </div>
        <p style={{ textAlign: 'center', marginTop: '1.5rem', color: 'var(--muted)', fontSize: '0.88rem' }}>
          Already have an account? <Link to="/login" style={{ color: 'var(--gold)', textDecoration: 'none', fontWeight: 600 }}>Login</Link>
        </p>
      </div>
    </div>
  );
}
