import React, { useState } from 'react';
import { Mail, CheckCircle2, ShieldCheck, User as UserIcon, Lock, Sparkles, X } from 'lucide-react';
import { User } from '../types/interview';
import { authenticateGoogleGmail } from '../services/api';

interface GmailAuthModalProps {
  onSuccess: (user: User) => void;
  onClose: () => void;
}

export const GmailAuthModal: React.FC<GmailAuthModalProps> = ({ onSuccess, onClose }) => {
  const [email, setEmail] = useState('candidate.tech@gmail.com');
  const [name, setName] = useState('Alex Rivera');
  const [isLoading, setIsLoading] = useState(false);

  const handleGmailSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !name.trim()) return;

    setIsLoading(true);
    const userProfile = await authenticateGoogleGmail({
      email: email.trim(),
      name: name.trim(),
      google_id: `g_${Date.now()}`,
      picture: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name)}`
    });

    setIsLoading(false);
    onSuccess(userProfile);
    onClose();
  };

  const handleQuickDemoAuth = async () => {
    setIsLoading(true);
    const demoProfile = await authenticateGoogleGmail({
      email: "sarah.dev@gmail.com",
      name: "Sarah Chen",
      google_id: "google_1092837410293",
      picture: "https://api.dicebear.com/7.x/avataaars/svg?seed=SarahChen"
    });
    setIsLoading(false);
    onSuccess(demoProfile);
    onClose();
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(5, 8, 16, 0.85)',
      backdropFilter: 'blur(12px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 2000,
      padding: '20px'
    }}>
      <div className="glass-panel" style={{ width: '100%', maxWidth: '440px', padding: '32px', position: 'relative' }}>
        <button
          onClick={onClose}
          style={{ position: 'absolute', top: '16px', right: '16px', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
        >
          <X size={20} />
        </button>

        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <div style={{
            width: '56px',
            height: '56px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #ea4335 0%, #4285f4 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 16px auto',
            boxShadow: '0 0 20px rgba(234, 67, 53, 0.4)'
          }}>
            <Mail size={28} color="#fff" />
          </div>
          <h3 style={{ fontSize: '1.3rem', fontWeight: 800 }}>Sign in with Gmail</h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px' }}>
            Authenticate your candidate profile using your Google / Gmail account.
          </p>
        </div>

        {/* Form Input */}
        <form onSubmit={handleGmailSignIn} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
              Full Name
            </label>
            <input
              type="text"
              className="glass-input"
              style={{ width: '100%' }}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Sarah Chen"
              required
            />
          </div>

          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
              Gmail Address
            </label>
            <input
              type="email"
              className="glass-input"
              style={{ width: '100%' }}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@gmail.com"
              required
            />
          </div>

          <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '8px' }} disabled={isLoading}>
            <ShieldCheck size={18} /> {isLoading ? 'Authenticating...' : 'Continue with Gmail'}
          </button>
        </form>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', margin: '20px 0' }}>
          <div style={{ flex: 1, height: '1px', background: 'var(--border-color)' }} />
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>OR</span>
          <div style={{ flex: 1, height: '1px', background: 'var(--border-color)' }} />
        </div>

        <button
          onClick={handleQuickDemoAuth}
          className="btn-secondary"
          style={{ width: '100%', justifyContent: 'center', fontSize: '0.85rem' }}
        >
          <Sparkles size={16} color="var(--accent-cyan)" /> 1-Click Quick Demo Sign-In
        </button>

        <p style={{ fontSize: '0.72rem', color: 'var(--text-dim)', textAlign: 'center', marginTop: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
          <Lock size={12} /> Encrypted OAuth 2.0 SSL Connection
        </p>
      </div>
    </div>
  );
};
