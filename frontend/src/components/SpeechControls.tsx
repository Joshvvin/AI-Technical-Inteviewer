import React, { useState, useEffect } from 'react';
import { Mic, MicOff, Send, AudioWaveform as WaveformIcon } from 'lucide-react';

interface SpeechControlsProps {
  onSendExplanation: (text: string) => void;
  onListeningStateChange: (isListening: boolean) => void;
}

export const SpeechControls: React.FC<SpeechControlsProps> = ({ onSendExplanation, onListeningStateChange }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [waveHeight, setWaveHeight] = useState<number[]>([15, 30, 45, 20, 35, 50, 25, 40]);

  useEffect(() => {
    let interval: any;
    if (isRecording) {
      interval = setInterval(() => {
        setWaveHeight(Array.from({ length: 12 }, () => Math.floor(Math.random() * 35) + 10));
      }, 150);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  const toggleRecording = () => {
    const nextState = !isRecording;
    setIsRecording(nextState);
    onListeningStateChange(nextState);

    if (nextState) {
      setTimeout(() => {
        setTranscript('The solution utilizes a Hash Map for fast O(1) key lookups alongside a Doubly-Linked List to manage capacity eviction.');
      }, 1800);
    }
  };

  const handleSend = () => {
    if (!transcript.trim()) return;
    onSendExplanation(transcript);
    setTranscript('');
    if (isRecording) {
      setIsRecording(false);
      onListeningStateChange(false);
    }
  };

  return (
    <div className="glass-panel" style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>
          <WaveformIcon size={16} color="var(--accent-cyan)" /> Candidate Voice Speech Recording
        </div>
        <span style={{ fontSize: '0.75rem', color: 'var(--accent-cyan)' }}>Voice Input Active</span>
      </div>

      {/* Voice & Speech-to-Text Clarity Guidelines */}
      <div style={{
        background: 'rgba(99, 102, 241, 0.08)',
        border: '1px solid rgba(99, 102, 241, 0.25)',
        borderRadius: '10px',
        padding: '12px 14px',
        display: 'flex',
        flexDirection: 'column',
        gap: '6px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.82rem', fontWeight: 700, color: 'var(--primary)' }}>
          <Mic size={15} /> 🎙️ Voice & Speech-to-Text Clarity Guidelines
        </div>
        <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '0.78rem', color: '#cbd5e1', lineHeight: 1.5 }}>
          <li><strong>Pace & Enunciation:</strong> Speak clearly at a moderate pace. Pause naturally between sentences so the AI STT engine transcribes accurately.</li>
          <li><strong>Pronounce Technical Terms:</strong> Articulate technical keywords clearly (e.g. <em>"Virtual DOM", "CPython GIL"</em>) for precise vector scorecard matching.</li>
          <li><strong>Review & Edit:</strong> Your spoken words stream into the transcript input below. You can refine or edit before appending!</li>
        </ul>
      </div>

      {/* Animated Waveform Visualization */}
      {isRecording && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '6px',
          height: '40px',
          background: 'rgba(6, 182, 212, 0.08)',
          borderRadius: '8px',
          border: '1px solid rgba(6, 182, 212, 0.2)'
        }}>
          {waveHeight.map((h, i) => (
            <div
              key={i}
              style={{
                width: '4px',
                height: `${h}px`,
                background: 'var(--accent-cyan)',
                borderRadius: '4px',
                transition: 'height 0.15s ease'
              }}
            />
          ))}
        </div>
      )}

      {/* Transcript Input & Controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <button
          onClick={toggleRecording}
          style={{
            padding: '10px 16px',
            borderRadius: '10px',
            border: 'none',
            background: isRecording ? '#ef4444' : 'var(--accent-cyan)',
            color: '#fff',
            fontWeight: 600,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '0.85rem',
            boxShadow: isRecording ? '0 0 12px rgba(239, 68, 68, 0.5)' : 'none'
          }}
        >
          {isRecording ? <MicOff size={16} /> : <Mic size={16} />}
          {isRecording ? 'Stop Dictating' : 'Start Voice Dictation'}
        </button>

        <input
          type="text"
          value={transcript}
          onChange={(e) => setTranscript(e.target.value)}
          placeholder="Dictate your response or type here..."
          className="glass-input"
          style={{ flex: 1, fontSize: '0.85rem' }}
        />

        <button
          onClick={handleSend}
          className="btn-primary"
          style={{ padding: '10px 16px', fontSize: '0.85rem' }}
          disabled={!transcript.trim()}
        >
          <Send size={16} /> Append
        </button>
      </div>
    </div>
  );
};
