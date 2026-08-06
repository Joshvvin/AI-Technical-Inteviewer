import React from 'react';
import { Bot, Volume2, Mic, BrainCircuit, Activity } from 'lucide-react';
import { AvatarState } from '../types/interview';

interface InterviewerAvatarProps {
  avatarState?: AvatarState;
  state?: AvatarState;
  interviewerMessage?: string;
  currentMessage?: string;
  onPlaySpeech?: () => void;
  voiceName?: string;
  persona?: string;
}

export const InterviewerAvatar: React.FC<InterviewerAvatarProps> = ({
  avatarState,
  state,
  interviewerMessage,
  currentMessage,
  onPlaySpeech,
  voiceName,
  persona
}) => {
  const currentState = avatarState || state || 'IDLE';
  const displayMsg = interviewerMessage || currentMessage || 'Ready for your conceptual interview session.';

  const getBadge = () => {
    switch (currentState) {
      case 'SPEAKING':
        return <span className="badge badge-emerald" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}><Volume2 size={12} className="audio-pulse" /> AI Voice Speaking</span>;
      case 'LISTENING':
        return <span className="badge badge-cyan" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}><Mic size={12} className="audio-pulse" /> Listening to Candidate</span>;
      case 'EVALUATING':
        return <span className="badge badge-purple" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}><BrainCircuit size={12} className="audio-pulse" /> Evaluating Response</span>;
      default:
        return <span className="badge badge-indigo" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}><Activity size={12} /> AI Ready</span>;
    }
  };

  const getGlowColor = () => {
    switch (currentState) {
      case 'SPEAKING': return 'rgba(16, 185, 129, 0.4)';
      case 'LISTENING': return 'rgba(6, 182, 212, 0.4)';
      case 'EVALUATING': return 'rgba(168, 85, 247, 0.4)';
      default: return 'rgba(99, 102, 241, 0.4)';
    }
  };

  return (
    <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '16px' }}>
      <div style={{ position: 'relative' }}>
        <div
          style={{
            width: '96px',
            height: '96px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: `0 0 32px ${getGlowColor()}`,
            transition: 'all 0.3s ease'
          }}
        >
          <Bot size={48} color="#fff" />
        </div>
      </div>

      <div>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>AI Technical Interviewer</h3>
        {persona && <p style={{ fontSize: '0.78rem', color: 'var(--primary)', fontWeight: 600, marginTop: '2px' }}>{persona}</p>}
        <div style={{ marginTop: '8px' }}>{getBadge()}</div>
      </div>

      <div style={{
        background: 'rgba(15, 23, 42, 0.6)',
        border: '1px solid var(--border-color)',
        borderRadius: '12px',
        padding: '14px',
        width: '100%',
        fontSize: '0.85rem',
        color: '#e2e8f0',
        lineHeight: 1.5,
        minHeight: '80px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        "{displayMsg}"
      </div>
    </div>
  );
};
