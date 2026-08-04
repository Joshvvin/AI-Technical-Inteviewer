import React from 'react';
import { Award, CheckCircle2, AlertTriangle, Download, RotateCcw, Sparkles, BookOpen, Layers } from 'lucide-react';
import { EvaluationReport } from '../types/interview';

interface EvaluationScorecardProps {
  report: EvaluationReport;
  onRestart: () => void;
}

export const EvaluationScorecard: React.FC<EvaluationScorecardProps> = ({ report, onRestart }) => {
  const getScoreColor = (score: number) => {
    if (score >= 85) return '#10b981';
    if (score >= 70) return '#38bdf8';
    if (score >= 55) return '#f59e0b';
    return '#f43f5e';
  };

  const handleExportJSON = () => {
    const jsonStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(report, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", jsonStr);
    downloadAnchor.setAttribute("download", `Conceptual_Interview_Evaluation_${report.session_id.substring(0, 8)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', maxWidth: '1100px', margin: '0 auto' }}>
      {/* Top Score Summary Banner */}
      <div className="glass-panel" style={{ padding: '32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          {/* Circular Score Gauge */}
          <div style={{
            position: 'relative',
            width: '110px',
            height: '110px',
            borderRadius: '50%',
            background: `conic-gradient(${getScoreColor(report.overall_score)} ${report.overall_score * 3.6}deg, rgba(255, 255, 255, 0.08) 0deg)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: `0 0 24px ${getScoreColor(report.overall_score)}40`
          }}>
            <div style={{
              width: '90px',
              height: '90px',
              borderRadius: '50%',
              background: '#090d16',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <span style={{ fontSize: '1.8rem', fontWeight: 800, color: '#fff' }}>{report.overall_score}</span>
              <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Conceptual</span>
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <span className="badge badge-emerald" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <Award size={14} /> {report.summary_verdict}
              </span>
            </div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>Theoretical Technical Assessment</h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Session ID: {report.session_id} • LangChain & Vector Rubric Evaluated
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <button onClick={handleExportJSON} className="btn-secondary">
            <Download size={16} /> Export JSON Report
          </button>
          <button onClick={onRestart} className="btn-primary">
            <RotateCcw size={16} /> Start New Interview
          </button>
        </div>
      </div>

      {/* Multi-Dimensional Conceptual Bar Chart */}
      <div className="glass-panel" style={{ padding: '24px' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '18px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Sparkles size={18} color="var(--primary)" /> Conceptual & Theoretical Category Scores
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px' }}>
          {Object.entries(report.category_scores).map(([category, score]) => (
            <div key={category} style={{ background: 'rgba(10, 15, 29, 0.6)', padding: '16px', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.85rem' }}>
                <span style={{ fontWeight: 600, color: 'var(--text-muted)' }}>{category}</span>
                <span style={{ fontWeight: 800, color: getScoreColor(score) }}>{score}/100</span>
              </div>
              <div style={{ height: '8px', background: 'rgba(255, 255, 255, 0.08)', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${score}%`, background: getScoreColor(score), borderRadius: '4px', transition: 'width 0.6s ease' }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Matched vs Missing Core Concepts */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
        {/* Matched Concepts */}
        <div className="glass-panel" style={{ padding: '24px' }}>
          <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#34d399', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <CheckCircle2 size={18} /> Verified Concepts Covered
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {report.matched_key_concepts.map((concept, idx) => (
              <div key={idx} className="badge badge-emerald" style={{ padding: '8px 12px', fontSize: '0.85rem', textTransform: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <CheckCircle2 size={14} /> {concept}
              </div>
            ))}
            {report.matched_key_concepts.length === 0 && (
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>No major key concepts detected in explanation.</p>
            )}
          </div>
        </div>

        {/* Missing Concepts */}
        <div className="glass-panel" style={{ padding: '24px' }}>
          <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#f59e0b', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <AlertTriangle size={18} /> Theoretical Nuances to Expand
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {report.missing_key_concepts.map((concept, idx) => (
              <div key={idx} className="badge badge-amber" style={{ background: 'rgba(245, 158, 11, 0.18)', color: '#fcd34d', border: '1px solid rgba(245, 158, 11, 0.3)', padding: '8px 12px', fontSize: '0.85rem', textTransform: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <AlertTriangle size={14} /> {concept}
              </div>
            ))}
            {report.missing_key_concepts.length === 0 && (
              <p style={{ fontSize: '0.85rem', color: 'var(--accent-emerald)' }}>All core theoretical concepts covered thoroughly!</p>
            )}
          </div>
        </div>
      </div>

      {/* Model Answer Summary */}
      <div className="glass-panel" style={{ padding: '24px' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <BookOpen size={18} color="var(--accent-cyan)" /> Expert Theoretical Benchmark Summary
        </h3>
        <div style={{ background: 'rgba(10, 15, 29, 0.6)', padding: '16px', borderRadius: '12px', border: '1px solid var(--border-color)', fontSize: '0.9rem', lineHeight: 1.6, color: '#e2e8f0', whiteSpace: 'pre-wrap' }}>
          {report.model_answer_summary}
        </div>
      </div>
    </div>
  );
};
