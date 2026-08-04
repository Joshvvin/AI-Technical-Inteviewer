import React from 'react';
import { Send, BookOpen, Mic, Volume2 } from 'lucide-react';
import { Question } from '../types/interview';

interface ConceptExplanationWorkspaceProps {
  question: Question | null;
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

  const getLanguagePlaceholder = () => {
    if (!question) return "Type or speak your explanation here...";
    const title = question.title || "";
    const id = question.id || "";
    
    if (id.startsWith("js_") || title.toLowerCase().includes("v8") || title.toLowerCase().includes("javascript")) {
      return "Type or speak your explanation... E.g., 'V8 Ignition compiles JS to bytecode while TurboFan JIT compiles hot code to native machine code using Inline Cache type feedback vectors...'";
    }
    if (id.startsWith("re_") || title.toLowerCase().includes("react")) {
      return "Type or speak your explanation... E.g., 'React Fiber nodes contain child, sibling, and return pointers, enabling time-sliced interruptible rendering work loops...'";
    }
    if (id.startsWith("ty_") || title.toLowerCase().includes("typescript")) {
      return "Type or speak your explanation... E.g., 'Naked type parameters distribute over union types unless wrapped in a tuple [T], which forces non-distributive evaluation...'";
    }
    if (id.startsWith("ja_") || title.toLowerCase().includes("java") || title.toLowerCase().includes("jvm")) {
      return "Type or speak your explanation... E.g., 'Virtual Threads unmount from Carrier OS threads during blocking I/O, allowing millions of concurrent tasks with minimal memory overhead...'";
    }
    return "Type or speak your explanation... E.g., 'CPython GIL guarantees memory safety for reference counting by allowing only one native thread to execute bytecode at a time...'";
  };

  return (
    <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: '24px', gap: '16px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1rem', fontWeight: 700 }}>
          <BookOpen size={18} color="var(--primary)" /> Candidate Explanation Workspace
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

      {/* Speaking & Voice Recognition Guidelines (Replaces Generic Theoretical Text) */}
      <div style={{
        background: 'rgba(99, 102, 241, 0.08)',
        border: '1px solid rgba(99, 102, 241, 0.25)',
        borderRadius: '10px',
        padding: '12px 16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '6px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', fontWeight: 700, color: 'var(--primary)' }}>
          <Mic size={16} /> 🎙️ Voice & Speech-to-Text Clarity Guidelines
        </div>
        <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '0.8rem', color: '#cbd5e1', lineHeight: 1.5 }}>
          <li><strong>Pace & Enunciation:</strong> Speak clearly at a moderate pace. Pause naturally between technical sentences so the AI Speech-to-Text engine accurately transcribes your speech.</li>
          <li><strong>Pronounce Technical Terms:</strong> Articulate technical keywords clearly (e.g. <em>"Virtual DOM", "CPython GIL", "Garbage Collection"</em>) for precise vector scorecard matching.</li>
          <li><strong>Review & Edit:</strong> Your spoken words stream live into the workspace below. You can refine, edit, or add text manually before submitting!</li>
        </ul>
      </div>

      {/* Dynamic Textarea for Conceptual Response */}
      <textarea
        value={explanation}
        onChange={(e) => onExplanationChange(e.target.value)}
        placeholder={getLanguagePlaceholder()}
        style={{
          flex: 1,
          width: '100%',
          minHeight: '320px',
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
