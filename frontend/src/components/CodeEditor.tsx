import React, { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { Question } from '../types/interview';

interface CodeEditorProps {
  question: Question;
  language: string;
  onLanguageChange: (lang: string) => void;
  code: string;
  onCodeChange: (code: string) => void;
  onRunCode: () => void;
  onSubmitAnswer: () => void;
  isExecuting: boolean;
}

export const CodeEditor: React.FC<CodeEditorProps> = () => {
  return (
    <div className="glass-panel" style={{ padding: '16px' }}>
      Conceptual workspace active.
    </div>
  );
};
