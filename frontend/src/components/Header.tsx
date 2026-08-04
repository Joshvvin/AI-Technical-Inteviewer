import React from 'react';
import { Bot, Cpu, Database, Volume2, Mic, Settings as SettingsIcon, Sparkles, LogIn, LogOut, User as UserIcon } from 'lucide-react';
import { InterviewSetup, User } from '../types/interview';

interface HeaderProps {
  setup: InterviewSetup;
  user: User | null;
  onOpenSettings: () => void;
  onOpenAuth: () => void;
  onSignOut: () => void;
  sessionActive: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  setup,
  user,
  onOpenSettings,
  onOpenAuth,
  onSignOut,
  sessionActive
}) => {
  return (
    <header className="glass-panel" style={{ borderRadius: 0, borderTop: 0, borderLeft: 0, borderRight: 0, padding: '14px 28px', marginBottom: '24px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
        {/* Brand */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)',
            padding: '10px',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 16px rgba(99, 102, 241, 0.5)'
          }}>
            <Bot size={24} color="#fff" />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <h1 style={{ fontSize: '1.25rem', fontWeight: 800, background: 'linear-gradient(90deg, #fff 0%, #cbd5e1 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                AI Technical Interviewer
              </h1>
              <span className="badge badge-indigo" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <Sparkles size={12} /> PRO ML ENGINE
              </span>
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              {setup.experience_level} {setup.role} Interview • {setup.interviewer_persona} Persona
            </p>
          </div>
        </div>

        {/* System Tech Stack Badges & User Auth Profile */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <div className="badge badge-indigo" title="LangChain AI Agent Active" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Cpu size={14} /> LangChain
          </div>
          <div className="badge badge-purple" title="ChromaDB Vector Store Seeded" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Database size={14} /> ChromaDB
          </div>
          <div className="badge badge-emerald" title="AWS Polly Text-to-Speech Engine Active" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Volume2 size={14} /> AWS Polly
          </div>

          {/* Settings Button */}
          <button onClick={onOpenSettings} className="btn-secondary" style={{ padding: '8px 14px', fontSize: '0.85rem' }}>
            <SettingsIcon size={16} /> Config
          </button>

          {/* User Gmail Auth Badge */}
          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'rgba(255,255,255,0.06)', padding: '4px 10px 4px 6px', borderRadius: '30px', border: '1px solid var(--border-color)' }}>
              <img
                src={user.picture || "https://lh3.googleusercontent.com/a/default-user=s96-c"}
                alt={user.name}
                style={{ width: '28px', height: '28px', borderRadius: '50%', border: '1px solid var(--primary)' }}
              />
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#fff' }}>{user.name}</span>
                <span style={{ fontSize: '0.68rem', color: 'var(--accent-cyan)' }}>{user.email}</span>
              </div>
              <button
                onClick={onSignOut}
                style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '4px', marginLeft: '4px' }}
                title="Sign Out of Gmail"
              >
                <LogOut size={14} />
              </button>
            </div>
          ) : (
            <button onClick={onOpenAuth} className="btn-primary" style={{ padding: '8px 16px', fontSize: '0.85rem', background: 'linear-gradient(135deg, #ea4335 0%, #4285f4 100%)' }}>
              <LogIn size={16} /> Sign in with Gmail
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
