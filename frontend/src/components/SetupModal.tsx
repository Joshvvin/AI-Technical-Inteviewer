import React, { useState } from 'react';
import { Sliders, Sparkles, Volume2, Bot, Layers, CheckCircle2 } from 'lucide-react';
import { InterviewSetup } from '../types/interview';

interface SetupModalProps {
  currentSetup: InterviewSetup;
  onSave: (newSetup: InterviewSetup) => void;
  onClose?: () => void;
}

export const SetupModal: React.FC<SetupModalProps> = ({ currentSetup, onSave, onClose }) => {
  const [setup, setSetup] = useState<InterviewSetup>(currentSetup);

  const roles = [
    'JavaScript Core Engineer',
    'React Architecture Specialist',
    'Python Backend & Systems Engineer',
    'TypeScript Advanced Specialist',
    'Java Enterprise & JVM Architect'
  ];

  const levels = ['Junior', 'Mid', 'Senior', 'Lead / Staff Architect'];
  const personas = ['Balanced & Supportive', 'Demanding Staff Engineer', 'Fast-Paced System Design'];
  const pollyVoices = ['Joanna (Neural)', 'Matthew (Neural)', 'Stephen (Neural)', 'Amy (British Neural)'];

  const topicsList = [
    'Data Structures & Algorithms',
    'React & Web Performance',
    'Python & System AST',
    'Machine Learning & Vector Embeddings',
    'REST & Microservice Architecture',
    'Memory Eviction & LRU Cache'
  ];

  const toggleTopic = (topic: string) => {
    setSetup(prev => ({
      ...prev,
      focus_topics: prev.focus_topics.includes(topic)
        ? prev.focus_topics.filter(t => t !== topic)
        : [...prev.focus_topics, topic]
    }));
  };

  const handleStart = () => {
    onSave(setup);
    if (onClose) onClose();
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
      zIndex: 1000,
      padding: '20px'
    }}>
      <div className="glass-panel" style={{ width: '100%', maxWidth: '640px', padding: '32px', maxHeight: '90vh', overflowY: 'auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
          <div style={{ background: 'rgba(99, 102, 241, 0.2)', padding: '10px', borderRadius: '12px', color: 'var(--primary)' }}>
            <Sliders size={24} />
          </div>
          <div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 700 }}>Customize Interview Session</h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Configure AI Interviewer persona, tech domain, AWS Polly voice, and evaluation focus.</p>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Target Role */}
          <div>
            <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '8px' }}>
              Target Engineering Role
            </label>
            <select
              className="glass-input"
              style={{ width: '100%' }}
              value={setup.role}
              onChange={(e) => setSetup({ ...setup, role: e.target.value })}
            >
              {roles.map(r => <option key={r} value={r} style={{ background: '#121a2c', color: '#fff' }}>{r}</option>)}
            </select>
          </div>

          {/* Seniority Level */}
          <div>
            <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '8px' }}>
              Experience Level
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
              {levels.map(lvl => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setSetup({ ...setup, experience_level: lvl })}
                  style={{
                    padding: '10px 14px',
                    borderRadius: '10px',
                    border: `1px solid ${setup.experience_level === lvl ? 'var(--primary)' : 'var(--border-color)'}`,
                    background: setup.experience_level === lvl ? 'rgba(99, 102, 241, 0.25)' : 'rgba(255, 255, 255, 0.04)',
                    color: '#fff',
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: '0.85rem'
                  }}
                >
                  {lvl}
                  {setup.experience_level === lvl && <CheckCircle2 size={16} color="var(--primary)" />}
                </button>
              ))}
            </div>
          </div>

          {/* AI Interviewer Persona */}
          <div>
            <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '8px' }}>
              Interviewer Persona
            </label>
            <select
              className="glass-input"
              style={{ width: '100%' }}
              value={setup.interviewer_persona}
              onChange={(e) => setSetup({ ...setup, interviewer_persona: e.target.value })}
            >
              {personas.map(p => <option key={p} value={p} style={{ background: '#121a2c', color: '#fff' }}>{p}</option>)}
            </select>
          </div>

          {/* AWS Polly Voice Selection */}
          <div>
            <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '8px' }}>
              AWS Polly Text-To-Speech Voice
            </label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Volume2 size={18} color="var(--accent-cyan)" />
              <select
                className="glass-input"
                style={{ flex: 1 }}
                value={setup.aws_polly_voice}
                onChange={(e) => setSetup({ ...setup, aws_polly_voice: e.target.value })}
              >
                {pollyVoices.map(v => <option key={v} value={v} style={{ background: '#121a2c', color: '#fff' }}>{v}</option>)}
              </select>
            </div>
          </div>

          {/* Focus Topics */}
          <div>
            <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '8px' }}>
              Focus Technical Topics
            </label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {topicsList.map(topic => {
                const selected = setup.focus_topics.includes(topic);
                return (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => toggleTopic(topic)}
                    className={selected ? 'badge badge-indigo' : 'badge'}
                    style={{
                      padding: '6px 12px',
                      cursor: 'pointer',
                      fontSize: '0.78rem',
                      background: selected ? 'rgba(99, 102, 241, 0.25)' : 'rgba(255,255,255,0.05)',
                      border: `1px solid ${selected ? 'var(--primary)' : 'var(--border-color)'}`,
                      color: selected ? '#818cf8' : 'var(--text-muted)'
                    }}
                  >
                    {topic}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '28px' }}>
          {onClose && (
            <button onClick={onClose} className="btn-secondary">
              Cancel
            </button>
          )}
          <button onClick={handleStart} className="btn-primary">
            <Sparkles size={18} /> Launch AI Interview Session
          </button>
        </div>
      </div>
    </div>
  );
};
