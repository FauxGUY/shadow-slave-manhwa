import { useState } from 'react';
import { saveMessage } from '../store';
import { ShieldAlert, Send } from 'lucide-react';

const Copyright = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !message) return;

    saveMessage({
      id: Date.now(),
      email,
      text: message,
      date: new Date().toLocaleString()
    });

    setSuccess(true);
    setEmail('');
    setMessage('');
    
    setTimeout(() => setSuccess(false), 5000);
  };

  return (
    <div className="container animate-fade-up" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh', paddingTop: '72px' }}>
      <div style={{ 
        width: '100%', 
        maxWidth: '550px',
        background: 'var(--bg-surface)',
        padding: '3rem',
        borderRadius: '24px',
        border: '1px solid var(--border-light)',
        boxShadow: '0 20px 40px rgba(0,0,0,0.4)'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <div style={{ display: 'inline-flex', padding: '1rem', background: 'rgba(239, 68, 68, 0.1)', borderRadius: '50%', marginBottom: '1.5rem' }}>
            <ShieldAlert size={36} color="#ef4444" />
          </div>
          <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>DMCA / Takedown Request</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6' }}>
            If you are the copyright holder of any material on this site and wish for it to be removed, please provide your details below. We take intellectual property seriously.
          </p>
        </div>

        {success ? (
          <div style={{ 
            padding: '2rem', 
            background: 'rgba(34, 197, 94, 0.1)', 
            color: '#4ade80', 
            borderRadius: '16px', 
            textAlign: 'center',
            border: '1px solid rgba(34,197,94,0.2)'
          }}>
            <h3 style={{ marginBottom: '0.5rem', color: '#fff' }}>Request Sent Successfully</h3>
            <p>Our admin team will review your request shortly.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '1px' }}>Contact Email</label>
              <input 
                type="email" 
                placeholder="you@example.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-field"
                required
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '1px' }}>Request Details</label>
              <textarea 
                placeholder="Please describe the copyrighted material and provide proof of ownership..." 
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="input-field"
                rows="5"
                style={{ resize: 'vertical' }}
                required
              />
            </div>
            <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '1rem', background: '#fff', color: '#000' }}>
              Submit Request <Send size={18} />
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Copyright;
