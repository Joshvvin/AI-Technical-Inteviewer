import React, { useState } from 'react';
import { HelpCircle, Clock, Lightbulb, ChevronRight, Layers, CheckCircle } from 'lucide-react';
import { Question } from '../types/interview';

interface QuestionCardProps {
  question: Question;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({ question }) => {
  const [showHint, setShowHint] = useState(false);

  return (
    <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="badge badge-purple">{question.category}</span>
          <span className="badge badge-cyan">{question.difficulty} Level</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          <Clock size={14} /> Theoretical Discussion: 15 mins
        </div>
      </div>

      <div>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '8px', color: '#fff' }}>
          {question.title}
        </h2>
        <p style={{ fontSize: '0.92rem', color: '#cbd5e1', lineHeight: 1.6 }}>
          {question.description}
        </p>
      </div>

      {/* Target Core Concepts Checklist */}
      <div style={{
        background: 'rgba(10, 15, 29, 0.6)',
        border: '1px solid var(--border-color)',
        borderRadius: '12px',
        padding: '14px'
      }}>
        <h4 style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Layers size={14} color="var(--primary)" /> Target Conceptual Discussion Points
        </h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {question.core_concepts.map((concept, idx) => (
            <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: '#e2e8f0' }}>
              <CheckCircle size={14} color="var(--accent-emerald)" />
              <span>{concept}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Hints Toggle */}
      {question.hints && question.hints.length > 0 && (
        <div>
          <button
            onClick={() => setShowHint(!showHint)}
            className="btn-secondary"
            style={{ padding: '6px 12px', fontSize: '0.8rem', borderStyle: 'dashed' }}
          >
            <Lightbulb size={14} color="var(--accent-amber)" />
            {showHint ? 'Hide Theoretical Guidelines' : 'View AI Discussion Hints'}
          </button>

          {showHint && (
            <div style={{
              marginTop: '10px',
              padding: '14px',
              borderRadius: '10px',
              background: 'rgba(245, 158, 11, 0.08)',
              border: '1px solid rgba(245, 158, 11, 0.25)',
              fontSize: '0.85rem',
              color: '#fef08a'
            }}>
              {question.hints.map((hint, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', marginBottom: idx === question.hints!.length - 1 ? 0 : '8px' }}>
                  <ChevronRight size={14} style={{ marginTop: '2px', flexShrink: 0 }} />
                  <span>{hint}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
