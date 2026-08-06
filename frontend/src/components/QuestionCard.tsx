import React from 'react';
import { HelpCircle, Layers, Tag } from 'lucide-react';
import { Question } from '../types/interview';

interface QuestionCardProps {
  question: Question;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({ question }) => {
  return (
    <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <HelpCircle size={20} color="var(--primary)" />
          <h2 style={{ fontSize: '1.2rem', fontWeight: 700 }}>{question.title}</h2>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span className="badge badge-purple">{question.category}</span>
          <span className="badge badge-indigo">{question.difficulty}</span>
        </div>
      </div>

      <p style={{ fontSize: '0.95rem', color: '#f1f5f9', lineHeight: 1.6 }}>
        {question.description}
      </p>

      {question.core_concepts && question.core_concepts.length > 0 && (
        <div>
          <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
            <Layers size={14} color="var(--accent-cyan)" /> Core Concepts to Address:
          </span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {question.core_concepts.map((concept, idx) => (
              <span
                key={idx}
                style={{
                  background: 'rgba(99, 102, 241, 0.12)',
                  border: '1px solid rgba(99, 102, 241, 0.3)',
                  color: '#c7d2fe',
                  padding: '4px 10px',
                  borderRadius: '16px',
                  fontSize: '0.8rem',
                  fontWeight: 500
                }}
              >
                {concept}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
