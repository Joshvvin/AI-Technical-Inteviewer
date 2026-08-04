import React from 'react';
import { Bot, Volume2, Mic, BrainCircuit, Activity } from 'lucide-react';
import { AvatarState } from '../types/interview';

interface InterviewerAvatarProps {
  avatarState: AvatarState;
  interviewerMessage: string;
  onPlaySpeech: () => void;
  voiceName: string;
}

export const InterviewerAvatar: React.FC<InterviewerAvatarProps> = ({
  avatarState,
  interviewerMessage,
  onPlaySpeech,
  voiceName
}) => {
  const getBadge = () => {
    switch (avatarState) {
      case 'SPEAKING':
        return <span className="badge badge-emerald" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}><Volume2 size={12} className="audio-pulse" /> AWS Polly Speaking</span>;
      case 'LISTENING':
        return <span className="badge badge-cyan" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}><Mic size={12} className="audio-pulse" /> AWS Transcribe Listening</span>;
      case 'EVALUATING':
        return <span className="badge badge-purple" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}><BrainCircuit size={12} className="audio-pulse" /> LangChain AST Evaluating</span>;
      default:
        return <span className="badge badge-indigo" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}><Activity size={12} /> AI Ready</span>;
    }
  };

  const getGlowColor = () => {
    switch (avatarState) {
      case 'SPEAKING': return 'rgba(16, 185, 129, 0.4)';
      case 'LISTENING': return 'rgba(6, 182, 212, 0.4)';
      case 'EVALUATING': return 'rgba(168, 85, 247, 0.4)';
      default: return 'rgba(99, 102, 241, 0.4)';
    }
  };

  return (
    <div className="glass-panel" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {/* Avatar Graphic */}
          <div className={avatarState !== 'IDLE' ? 'audio-pulse' : 'float-anim'} style={{
            position: 'relative',
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)',
            border: '2px solid rgba(99, 102, 241, 0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: `0 0 20px ${getGlowColor()}`
          }}>
            <Bot size={26} color="#818cf8" />
          </div>
          <div>
            <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>Principal AI Interviewer</h3>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Voice: {voiceName} • LangChain Engine</p>
          </div>
        </div>

        {getBadge()}
      </div>

      {/* Message Output */}
      <div style={{
        background: 'rgba(10, 15, 29, 0.6)',
        border: '1px solid var(--border-color)',
        borderRadius: '12px',
        padding: '14px',
        fontSize: '0.9rem',
        lineHeight: 1.5,
        color: '#e2e8f0',
        position: 'relative'
      }}>
        "{interviewerMessage}"
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
        <button onClick={onPlaySpeech} className="btn-secondary" style={{ padding: '6px 12px', fontSize: '0.8rem' }}>
          <Volume2 size={14} color="var(--accent-cyan)" /> Replay Polly Audio
        </button>
      </div>
    </div>
  );
};
