import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';

// ── Payment Modal ────────────────────────────────────────────────────────────
function PaymentModal({ show, selected, onSuccess, onClose }) {
  const [step, setStep] = useState('form'); // form | processing | done
  const [card, setCard] = useState({ name: '', number: '', expiry: '', cvv: '' });
  const [error, setError] = useState('');

  const total = selected.length * show.price;
  const convenience = Math.round(total * 0.02);
  const grand = total + convenience;

  const formatCard = v => v.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
  const formatExpiry = v => {
    const d = v.replace(/\D/g, '').slice(0, 4);
    return d.length >= 3 ? d.slice(0,2) + '/' + d.slice(2) : d;
  };

  const handlePay = async e => {
    e.preventDefault();
    setError('');
    const num = card.number.replace(/\s/g,'');
    if (num.length < 16) return setError('Enter a valid 16-digit card number.');
    if (card.expiry.length < 5) return setError('Enter a valid expiry date.');
    if (card.cvv.length < 3) return setError('Enter a valid CVV.');

    setStep('processing');
    // Simulate payment processing (2s)
    await new Promise(r => setTimeout(r, 2000));
    try {
      await api.post('/bookings', { showId: show._id, seats: selected });
      setStep('done');
      setTimeout(onSuccess, 2200);
    } catch (err) {
      setStep('form');
      setError(err.response?.data?.message || 'Payment failed. Try again.');
    }
  };

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 1000,
      background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(8px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem',
    }}>
      <div style={{
        background: 'var(--card)', border: '1px solid var(--border2)',
        borderRadius: 20, width: '100%', maxWidth: 480,
        boxShadow: '0 24px 80px rgba(0,0,0,0.7)',
        animation: 'fadeUp 0.3s ease',
        overflow: 'hidden',
      }}>

        {/* Header */}
        <div style={{ padding: '1.5rem 1.75rem 1.25rem', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontFamily: 'Bebas Neue', fontSize: '1.5rem', letterSpacing: '0.04em' }}>Secure Checkout</div>
            <div style={{ fontSize: '0.78rem', color: 'var(--muted)', marginTop: '0.15rem' }}>🔒 256-bit SSL encrypted</div>
          </div>
          {step !== 'processing' && step !== 'done' && (
            <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--muted)', cursor: 'pointer', fontSize: '1.3rem', padding: '0.25rem' }}>✕</button>
          )}
        </div>

        {/* Order Summary */}
        <div style={{ padding: '1.25rem 1.75rem', background: 'var(--bg2)', borderBottom: '1px solid var(--border)' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.75rem' }}>Order Summary</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', marginBottom: '0.4rem' }}>
            <span style={{ color: 'var(--muted2)' }}>{show.movie?.title} — Seats {selected.sort((a,b)=>a-b).join(', ')}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--muted2)', marginBottom: '0.35rem' }}>
            <span>{selected.length} × ₹{show.price}</span>
            <span>₹{total}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--muted2)', marginBottom: '0.75rem' }}>
            <span>Convenience fee (2%)</span>
            <span>₹{convenience}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, borderTop: '1px solid var(--border)', paddingTop: '0.7rem' }}>
            <span>Total</span>
            <span style={{ color: 'var(--gold)', fontFamily: 'DM Mono', fontSize: '1.1rem' }}>₹{grand}</span>
          </div>
        </div>

        {/* Body */}
        <div style={{ padding: '1.5rem 1.75rem' }}>
          {step === 'form' && (
            <form onSubmit={handlePay}>
              {error && <div className="alert-dark alert-err" style={{ marginBottom: '1rem' }}>{error}</div>}

              {/* Card type indicators */}
              <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.25rem' }}>
                {['💳 Visa', '💳 Mastercard', '💳 Rupay'].map(c => (
                  <div key={c} style={{ flex: 1, textAlign: 'center', padding: '0.35rem', background: 'var(--bg2)', borderRadius: 6, fontSize: '0.72rem', color: 'var(--muted2)', border: '1px solid var(--border)' }}>{c}</div>
                ))}
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <label className="form-label-dark">Cardholder Name</label>
                <input className="input-dark" required placeholder="JOHN DOE"
                  value={card.name} onChange={e => setCard({ ...card, name: e.target.value.toUpperCase() })} />
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <label className="form-label-dark">Card Number</label>
                <input className="input-dark" required placeholder="1234 5678 9012 3456"
                  value={card.number} onChange={e => setCard({ ...card, number: formatCard(e.target.value) })}
                  style={{ fontFamily: 'DM Mono', letterSpacing: '0.12em' }} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                <div>
                  <label className="form-label-dark">Expiry</label>
                  <input className="input-dark" required placeholder="MM/YY"
                    value={card.expiry} onChange={e => setCard({ ...card, expiry: formatExpiry(e.target.value) })}
                    style={{ fontFamily: 'DM Mono' }} />
                </div>
                <div>
                  <label className="form-label-dark">CVV</label>
                  <input className="input-dark" required placeholder="•••" maxLength={4} type="password"
                    value={card.cvv} onChange={e => setCard({ ...card, cvv: e.target.value.replace(/\D/g,'').slice(0,4) })}
                    style={{ fontFamily: 'DM Mono' }} />
                </div>
              </div>
              <button type="submit" className="btn-gold" style={{ width: '100%', justifyContent: 'center', padding: '0.9rem', fontSize: '1rem' }}>
                Pay ₹{grand} →
              </button>
            </form>
          )}

          {step === 'processing' && (
            <div style={{ textAlign: 'center', padding: '2rem 0' }}>
              <div style={{
                width: 60, height: 60, border: '3px solid var(--border2)', borderTopColor: 'var(--gold)',
                borderRadius: '50%', animation: 'spin 0.7s linear infinite', margin: '0 auto 1.5rem',
              }} />
              <div style={{ fontFamily: 'Bebas Neue', fontSize: '1.5rem', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>Processing Payment</div>
              <div style={{ color: 'var(--muted)', fontSize: '0.88rem' }}>Please do not close this window…</div>
            </div>
          )}

          {step === 'done' && (
            <div style={{ textAlign: 'center', padding: '2rem 0' }}>
              <div style={{
                width: 64, height: 64, background: 'rgba(45,198,83,0.15)', border: '2px solid var(--green)',
                borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.8rem', margin: '0 auto 1.5rem',
                animation: 'fadeUp 0.4s ease',
              }}>✓</div>
              <div style={{ fontFamily: 'Bebas Neue', fontSize: '1.8rem', letterSpacing: '0.05em', color: 'var(--green)', marginBottom: '0.5rem' }}>
                Booking Confirmed!
              </div>
              <div style={{ color: 'var(--muted2)', fontSize: '0.9rem' }}>Redirecting to your bookings…</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Main BookSeat Page ────────────────────────────────────────────────────────
export default function BookSeat() {
  const { showId } = useParams();
  const navigate = useNavigate();
  const [show, setShow] = useState(null);
  const [selected, setSelected] = useState([]);
  const [showPayment, setShowPayment] = useState(false);

  useEffect(() => {
    api.get(`/shows/${showId}`).then(({ data }) => setShow(data));
  }, [showId]);

  const toggleSeat = (num) => {
    if (!show || show.bookedSeats.includes(num)) return;
    setSelected(prev => prev.includes(num) ? prev.filter(s => s !== num) : [...prev, num]);
  };

  const handleSuccess = () => {
    setShowPayment(false);
    navigate('/my-bookings');
  };

  if (!show) return <div className="spin-wrap"><div className="spin" /></div>;

  const total = show.totalSeats;
  const COLS = 10;
  const rows = [];
  for (let i = 0; i < total; i += COLS) {
    rows.push(Array.from({ length: Math.min(COLS, total - i) }, (_, j) => i + j + 1));
  }

  const seatTotal = selected.length * show.price;

  return (
    <div className="page" style={{ maxWidth: 860, margin: '0 auto', padding: '0 1rem' }}>
      {showPayment && (
        <PaymentModal show={show} selected={selected} onSuccess={handleSuccess} onClose={() => setShowPayment(false)} />
      )}

      {/* Header */}
      <div style={{ marginBottom: '2rem' }}>
        <div style={{ color: 'var(--muted)', fontSize: '0.82rem', marginBottom: '0.5rem' }}>
          <span style={{ cursor: 'pointer', color: 'var(--gold)' }} onClick={() => navigate(-1)}>← Back</span>
        </div>
        <h2 style={{ fontFamily: 'Bebas Neue', fontSize: '2rem', letterSpacing: '0.04em', marginBottom: '0.35rem' }}>
          {show.movie?.title}
        </h2>
        <div style={{ display: 'flex', gap: '1.5rem', color: 'var(--muted2)', fontSize: '0.85rem', flexWrap: 'wrap' }}>
          <span>📅 {show.date}</span>
          <span>🕐 {show.time}</span>
          <span>🏛️ Hall {show.hall}</span>
          <span style={{ color: 'var(--gold)', fontWeight: 600 }}>₹{show.price}/seat</span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '2rem', alignItems: 'start' }}>
        {/* Seat map */}
        <div>
          {/* Screen */}
          <div style={{
            textAlign: 'center', marginBottom: '2rem',
            background: 'linear-gradient(180deg, rgba(245,197,24,0.15) 0%, transparent 100%)',
            border: '1px solid rgba(245,197,24,0.2)',
            borderRadius: 8, padding: '0.5rem',
            color: 'var(--gold)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.15em',
          }}>▬▬▬▬▬▬▬  SCREEN  ▬▬▬▬▬▬▬</div>

          {/* Legend */}
          <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            {[
              ['var(--bg3)', 'var(--border2)', 'var(--muted2)', 'Available'],
              ['rgba(245,197,24,0.2)', 'var(--gold)', 'var(--gold)', 'Selected'],
              ['rgba(230,57,70,0.15)', 'rgba(230,57,70,0.4)', 'var(--red)', 'Booked'],
            ].map(([bg, border, color, label]) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.78rem', color: 'var(--muted2)' }}>
                <div style={{ width: 20, height: 20, background: bg, border: `1px solid ${border}`, borderRadius: 4 }} />
                <span>{label}</span>
              </div>
            ))}
          </div>

          {/* Rows */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', alignItems: 'center' }}>
            {rows.map((row, ri) => (
              <div key={ri} style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
                <div style={{ width: 18, textAlign: 'right', fontSize: '0.68rem', color: 'var(--muted)', fontFamily: 'DM Mono' }}>
                  {String.fromCharCode(65 + ri)}
                </div>
                {row.map(num => {
                  const booked = show.bookedSeats.includes(num);
                  const sel = selected.includes(num);
                  return (
                    <button key={num} onClick={() => toggleSeat(num)} title={`Seat ${num}`}
                      disabled={booked}
                      style={{
                        width: 36, height: 34, borderRadius: 6,
                        border: `1px solid ${booked ? 'rgba(230,57,70,0.4)' : sel ? 'var(--gold)' : 'var(--border2)'}`,
                        background: booked ? 'rgba(230,57,70,0.15)' : sel ? 'rgba(245,197,24,0.2)' : 'var(--bg3)',
                        color: booked ? 'var(--red)' : sel ? 'var(--gold)' : 'var(--muted2)',
                        cursor: booked ? 'not-allowed' : 'pointer',
                        fontSize: '0.65rem', fontFamily: 'DM Mono',
                        transition: 'all 0.15s',
                        transform: sel ? 'scale(1.1)' : 'scale(1)',
                      }}
                    >{num}</button>
                  );
                })}
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1.5rem', fontSize: '0.8rem', color: 'var(--muted)' }}>
            <span>Total: {total} seats</span>
            <span style={{ color: 'var(--green)' }}>{total - show.bookedSeats.length} available</span>
          </div>
        </div>

        {/* Summary panel */}
        <div style={{ width: 220, position: 'sticky', top: 80 }}>
          <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 14, padding: '1.25rem' }}>
            <div style={{ fontFamily: 'Bebas Neue', fontSize: '1.1rem', letterSpacing: '0.05em', marginBottom: '1rem', color: 'var(--muted2)' }}>
              Your Selection
            </div>

            {selected.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '1rem 0', color: 'var(--muted)', fontSize: '0.82rem' }}>
                <div style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>💺</div>
                Click seats to select
              </div>
            ) : (
              <>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '1rem' }}>
                  {selected.sort((a,b) => a-b).map(s => (
                    <div key={s} onClick={() => toggleSeat(s)} style={{
                      padding: '0.2rem 0.5rem', background: 'rgba(245,197,24,0.1)',
                      border: '1px solid rgba(245,197,24,0.3)', borderRadius: 6,
                      fontSize: '0.75rem', color: 'var(--gold)', cursor: 'pointer', fontFamily: 'DM Mono',
                    }}>{s} ✕</div>
                  ))}
                </div>

                <div className="divider" style={{ margin: '0.75rem 0' }} />

                <div style={{ fontSize: '0.8rem', color: 'var(--muted2)', marginBottom: '0.35rem', display: 'flex', justifyContent: 'space-between' }}>
                  <span>{selected.length} seat{selected.length !== 1 ? 's' : ''}</span>
                  <span>₹{seatTotal}</span>
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--muted)', marginBottom: '0.75rem', display: 'flex', justifyContent: 'space-between' }}>
                  <span>Convenience</span>
                  <span>₹{Math.round(seatTotal * 0.02)}</span>
                </div>
                <div style={{ fontWeight: 700, fontSize: '1.05rem', display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', color: 'var(--gold)' }}>
                  <span>Total</span>
                  <span style={{ fontFamily: 'DM Mono' }}>₹{seatTotal + Math.round(seatTotal * 0.02)}</span>
                </div>
              </>
            )}

            <button className="btn-gold"
              disabled={selected.length === 0}
              onClick={() => setShowPayment(true)}
              style={{ width: '100%', justifyContent: 'center', padding: '0.75rem', fontSize: '0.9rem' }}>
              Proceed to Pay
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
