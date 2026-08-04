import React, { useState } from 'react';
import { Send, FileText, Sparkles, BookOpen, Layers, CheckCircle2 } from 'lucide-react';
import { Question } from '../types/interview';

interface ConceptExplanationWorkspaceProps {
  question: Question;
  explanation: string;
  onExplanationChange: (text: string) => void;
  onSubmit: () => void;
  isEvaluating: boolean;
}

export const ConceptExplanationWorkspace: React.FC<ConceptExplanationWorkspaceProps> = ({
  question,
  explanation,
  onExplanationChange,
  onSubmit,
  isEvaluating
}) => {
  const wordCount = explanation.trim().split(/\s+/).filter(Boolean).length;

  return (
    <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: '24px', gap: '16px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1rem', fontWeight: 700 }}>
          <BookOpen size={18} color="var(--primary)" /> Conceptual & Theoretical Response Workspace
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Word Count: <strong style={{ color: '#fff' }}>{wordCount}</strong> words
          </span>
          <button
            onClick={onSubmit}
            className="btn-primary"
            style={{ padding: '8px 18px', fontSize: '0.85rem' }}
            disabled={isEvaluating || !explanation.trim()}
          >
            <Send size={16} /> {isEvaluating ? 'Evaluating Concepts...' : 'Submit Explanation'}
          </button>
        </div>
      </div>

      <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
        Provide your comprehensive theoretical explanation. Explain internal engine mechanics, system trade-offs, edge cases, and memory/concurrency behavior. You can dictate verbally using the speech controls or type directly below.
      </p>

      {/* Main Textarea for Conceptual Response */}
      <textarea
        value={explanation}
        onChange={(e) => onExplanationChange(e.target.value)}
        placeholder="Type or speak your in-depth conceptual explanation here... E.g., 'The Python GIL ensures thread safety for CPython memory management by allowing only one native thread to execute bytecode at a time...'"
        style={{
          flex: 1,
          width: '100%',
          minHeight: '340px',
          background: 'rgba(9, 13, 22, 0.8)',
          border: '1px solid var(--border-color)',
          borderRadius: '12px',
          color: '#f1f5f9',
          padding: '18px',
          fontFamily: 'var(--font-sans)',
          fontSize: '0.95rem',
          lineHeight: 1.6,
          outline: 'none',
          resize: 'none'
        }}
      />
    </div>
  );
};
