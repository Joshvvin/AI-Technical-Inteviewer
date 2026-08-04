import React from 'react';
import { Bot, Cpu, Database, Settings as SettingsIcon, Sparkles, LogIn, LogOut, User as UserIcon } from 'lucide-react';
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
              {setup.role} • {setup.interviewer_persona} Persona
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

          <button
            onClick={onOpenSettings}
            className="glass-panel"
            style={{
              padding: '6px 12px',
              fontSize: '0.8rem',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              cursor: 'pointer',
              color: 'var(--text-muted)',
              borderRadius: '8px'
            }}
          >
            <SettingsIcon size={14} /> Configure Session
          </button>

          {/* User Sign-In / User Profile Avatar */}
          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(15, 23, 42, 0.7)', padding: '4px 10px', borderRadius: '20px', border: '1px solid var(--border-color)' }}>
              <img
                src={user.picture || "https://lh3.googleusercontent.com/a/default-user=s96-c"}
                alt={user.name}
                style={{ width: '26px', height: '26px', borderRadius: '50%' }}
              />
              <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#f1f5f9' }}>{user.name.split(' ')[0]}</span>
              <button
                onClick={onSignOut}
                title="Sign Out"
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', padding: '2px' }}
              >
                <LogOut size={14} />
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="btn-primary"
              style={{ padding: '6px 14px', fontSize: '0.8rem' }}
            >
              <LogIn size={14} /> Gmail Sign-In
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
