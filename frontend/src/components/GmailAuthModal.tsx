import React, { useState, useEffect } from 'react';
import { Mail, ShieldCheck, Lock, Sparkles, X, UserCheck } from 'lucide-react';
import { User } from '../types/interview';
import { authenticateGoogleGmail } from '../services/api';

declare global {
  interface Window {
    google?: any;
  }
}

interface GmailAuthModalProps {
  onSuccess: (user: User) => void;
  onClose: () => void;
  isMandatoryGate?: boolean;
}

export const GmailAuthModal: React.FC<GmailAuthModalProps> = ({ onSuccess, onClose, isMandatoryGate = false }) => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Initialize Official Google Identity Services (GIS) OAuth 2.0 Button
  useEffect(() => {
    const metaEnv = (import.meta as any).env;
    const googleClientId = metaEnv?.VITE_GOOGLE_CLIENT_ID || "1092837410293-demo-client-id.apps.googleusercontent.com";

    const initGoogleOAuth = () => {
      if (window.google?.accounts?.id) {
        try {
          window.google.accounts.id.initialize({
            client_id: googleClientId,
            callback: handleGoogleCredentialResponse,
            auto_select: false
          });

          const btnContainer = document.getElementById("google-oauth-btn-wrapper");
          if (btnContainer) {
            window.google.accounts.id.renderButton(btnContainer, {
              theme: "outline",
              size: "large",
              width: 320,
              text: "continue_with",
              shape: "pill"
            });
          }
        } catch (err) {
          console.warn("[GoogleOAuth] GIS button init note:", err);
        }
      }
    };

    let intervalId: any = null;
    if (window.google?.accounts?.id) {
      initGoogleOAuth();
    } else {
      intervalId = setInterval(() => {
        if (window.google?.accounts?.id) {
          initGoogleOAuth();
          clearInterval(intervalId);
        }
      }, 300);
    }

    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, []);

  // Handle Google OAuth 2.0 Credential Callback
  const handleGoogleCredentialResponse = async (response: any) => {
    if (!response || !response.credential) return;
    setIsLoading(true);

    try {
      const jwtToken = response.credential;
      const base64Url = jwtToken.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(atob(base64).split('').map((c) => {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
      }).join(''));
      
      const googleUser = JSON.parse(jsonPayload);

      const userProfile = await authenticateGoogleGmail({
        id_token: jwtToken,
        email: googleUser.email,
        name: googleUser.name || googleUser.email.split('@')[0],
        google_id: googleUser.sub,
        picture: googleUser.picture
      });

      setIsLoading(false);
      onSuccess(userProfile);
      onClose();
    } catch (err) {
      console.error("[GoogleOAuth] Token verification failed:", err);
      setIsLoading(false);
    }
  };

  const handleManualFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setIsLoading(true);
    const inferredName = name.trim() || email.split('@')[0];
    const userProfile = await authenticateGoogleGmail({
      email: email.trim(),
      name: inferredName,
      google_id: `g_${Date.now()}`,
      picture: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(inferredName)}`
    });

    setIsLoading(false);
    onSuccess(userProfile);
    onClose();
  };

  const handleContinueAsGuest = () => {
    const guestUser: User = {
      name: "Guest Candidate",
      email: "guest@candidate.local",
      picture: "https://api.dicebear.com/7.x/avataaars/svg?seed=GuestCandidate",
      session_token: `guest_token_${Date.now()}`
    };
    onSuccess(guestUser);
    onClose();
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(5, 8, 16, 0.92)',
      backdropFilter: 'blur(16px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 2000,
      padding: '20px'
    }}>
      <div className="glass-panel" style={{ width: '100%', maxWidth: '440px', padding: '32px', position: 'relative' }}>
        {!isMandatoryGate && (
          <button
            onClick={onClose}
            style={{ position: 'absolute', top: '16px', right: '16px', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
          >
            <X size={20} />
          </button>
        )}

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
          <h3 style={{ fontSize: '1.3rem', fontWeight: 800 }}>Welcome to AI Interviewer</h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px' }}>
            Please authenticate using Google OAuth or continue as a Guest candidate to start your interview.
          </p>
        </div>

        {/* Live Official Google Identity Services OAuth Button */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
          <div id="google-oauth-btn-wrapper" style={{ minHeight: '44px', display: 'flex', justifyContent: 'center' }}></div>
          {isLoading && <p style={{ fontSize: '0.8rem', color: 'var(--primary)' }}>Verifying Google OAuth 2.0 Token...</p>}
        </div>

        {/* Continue as Guest Button */}
        <button
          type="button"
          onClick={handleContinueAsGuest}
          className="glass-panel"
          style={{
            width: '100%',
            padding: '12px',
            fontSize: '0.9rem',
            fontWeight: 600,
            cursor: 'pointer',
            color: '#fff',
            borderRadius: '24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            background: 'rgba(255, 255, 255, 0.08)',
            border: '1px solid var(--border-color)',
            marginBottom: '16px'
          }}
        >
          <UserCheck size={18} color="var(--accent-cyan)" /> Continue as Guest
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', margin: '16px 0' }}>
          <div style={{ flex: 1, height: '1px', background: 'var(--border-color)' }} />
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>OR ENTER GMAIL MANUALLY</span>
          <div style={{ flex: 1, height: '1px', background: 'var(--border-color)' }} />
        </div>

        {/* Manual Gmail Form */}
        <form onSubmit={handleManualFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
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
              placeholder="name@gmail.com"
              required
            />
          </div>

          <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '6px' }} disabled={isLoading}>
            <ShieldCheck size={18} /> {isLoading ? 'Authenticating...' : 'Sign In with Gmail'}
          </button>
        </form>

        <p style={{ fontSize: '0.72rem', color: 'var(--text-dim)', textAlign: 'center', marginTop: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
          <Lock size={12} /> Google OAuth 2.0 Verified SSL Connection
        </p>
      </div>
    </div>
  );
};
