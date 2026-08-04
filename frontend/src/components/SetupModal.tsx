import React, { useState, useEffect } from 'react';
import { Sliders, Volume2, Bot, Layers, CheckCircle2, Code2 } from 'lucide-react';
import { InterviewSetup } from '../types/interview';

interface SetupModalProps {
  currentSetup: InterviewSetup;
  onSave: (newSetup: InterviewSetup) => void;
  onClose?: () => void;
}

export const SetupModal: React.FC<SetupModalProps> = ({ currentSetup, onSave, onClose }) => {
  const [setup, setSetup] = useState<InterviewSetup>(currentSetup);
  const [selectedLang, setSelectedLang] = useState<string>('Python');

  const languages = ['JavaScript', 'React', 'Python', 'TypeScript', 'Java'];
  const levels = ['Junior', 'Mid', 'Senior', 'Lead / Staff Architect'];
  const personas = ['Balanced & Supportive', 'Demanding Staff Engineer', 'Fast-Paced System Design'];
  const pollyVoices = ['Joanna (Neural)', 'Matthew (Neural)', 'Stephen (Neural)', 'Amy (British Neural)'];

  const getDynamicRole = (lang: string, level: string): string => {
    const isJunior = level === 'Junior';
    const isMid = level === 'Mid';
    const isSenior = level === 'Senior';

    switch (lang) {
      case 'JavaScript':
        return isJunior ? 'Junior JavaScript Engineer' :
               isMid ? 'Mid-Level JavaScript Developer' :
               isSenior ? 'Senior JavaScript Systems Architect' :
               'Staff JavaScript Engine Specialist';
      case 'React':
        return isJunior ? 'Junior React UI Developer' :
               isMid ? 'Mid-Level React Frontend Engineer' :
               isSenior ? 'Senior React Systems Architect' :
               'Staff React & Next.js Architect';
      case 'Python':
        return isJunior ? 'Junior Python Developer' :
               isMid ? 'Mid-Level Python Backend Engineer' :
               isSenior ? 'Senior Python Systems Architect' :
               'Staff Python Infrastructure Specialist';
      case 'TypeScript':
        return isJunior ? 'Junior TypeScript Developer' :
               isMid ? 'Mid-Level TypeScript Engineer' :
               isSenior ? 'Senior TypeScript Type System Specialist' :
               'Staff TypeScript Compiler & Architecture Lead';
      case 'Java':
        return isJunior ? 'Junior Java Developer' :
               isMid ? 'Mid-Level Java Backend Engineer' :
               isSenior ? 'Senior Java & JVM Architect' :
               'Staff Java Enterprise Architect';
      default:
        return `${level} ${lang} Engineer`;
    }
  };

  // Update role dynamically when language or experience level changes
  const handleLangChange = (lang: string) => {
    setSelectedLang(lang);
    const newRole = getDynamicRole(lang, setup.experience_level);
    setSetup(prev => ({ ...prev, role: newRole }));
  };

  const handleLevelChange = (lvl: string) => {
    const newRole = getDynamicRole(selectedLang, lvl);
    setSetup(prev => ({ ...prev, experience_level: lvl, role: newRole }));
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
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Target engineering role dynamically adapts to your selected technology & seniority level.</p>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Tech Ecosystem Selection */}
          <div>
            <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '8px' }}>
              Select Primary Technology Domain
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
              {languages.map(lang => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => handleLangChange(lang)}
                  style={{
                    padding: '10px',
                    borderRadius: '8px',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    background: selectedLang === lang ? 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)' : 'rgba(15, 23, 42, 0.6)',
                    color: selectedLang === lang ? '#fff' : 'var(--text-muted)',
                    border: selectedLang === lang ? 'none' : '1px solid var(--border-color)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px'
                  }}
                >
                  <Code2 size={14} /> {lang}
                </button>
              ))}
            </div>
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
                  onClick={() => handleLevelChange(lvl)}
                  style={{
                    padding: '10px 14px',
                    borderRadius: '8px',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    background: setup.experience_level === lvl ? 'rgba(99, 102, 241, 0.2)' : 'rgba(15, 23, 42, 0.6)',
                    color: setup.experience_level === lvl ? '#fff' : 'var(--text-muted)',
                    border: setup.experience_level === lvl ? '1px solid var(--primary)' : '1px solid var(--border-color)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}
                >
                  {lvl}
                  {setup.experience_level === lvl && <CheckCircle2 size={16} color="var(--primary)" />}
                </button>
              ))}
            </div>
          </div>

          {/* Dynamic Target Role Display */}
          <div>
            <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '8px' }}>
              Target Engineering Role (Auto-Configured)
            </label>
            <input
              type="text"
              className="glass-input"
              style={{ width: '100%', color: 'var(--primary)', fontWeight: 700 }}
              value={setup.role}
              onChange={(e) => setSetup({ ...setup, role: e.target.value })}
            />
          </div>

          {/* Persona & Voice Selection */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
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

            <div>
              <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '8px' }}>
                AWS Polly Voice
              </label>
              <select
                className="glass-input"
                style={{ width: '100%' }}
                value={setup.aws_polly_voice}
                onChange={(e) => setSetup({ ...setup, aws_polly_voice: e.target.value })}
              >
                {pollyVoices.map(v => <option key={v} value={v} style={{ background: '#121a2c', color: '#fff' }}>{v}</option>)}
              </select>
            </div>
          </div>

          <button
            onClick={handleStart}
            className="btn-primary"
            style={{ width: '100%', padding: '14px', marginTop: '12px', fontSize: '1rem' }}
          >
            Launch Customized Session
          </button>
        </div>
      </div>
    </div>
  );
};
