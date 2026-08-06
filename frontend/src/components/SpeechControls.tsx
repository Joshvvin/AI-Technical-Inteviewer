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
    <div className="glass-panel" style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '14px', width: '100%', boxSizing: 'border-box', overflow: 'hidden' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>
          <WaveformIcon size={16} color="var(--accent-cyan)" /> Voice Speech Recording
        </div>
        <span style={{ fontSize: '0.72rem', color: 'var(--accent-cyan)', background: 'rgba(6, 182, 212, 0.1)', padding: '2px 8px', borderRadius: '12px' }}>
          Voice Active
        </span>
      </div>

      {/* Animated Waveform Visualization */}
      {isRecording && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '6px',
          height: '36px',
          background: 'rgba(6, 182, 212, 0.08)',
          borderRadius: '8px',
          border: '1px solid rgba(6, 182, 212, 0.2)',
          width: '100%'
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

      {/* Transcript Input Field (Full Width) */}
      <div style={{ width: '100%' }}>
        <input
          type="text"
          value={transcript}
          onChange={(e) => setTranscript(e.target.value)}
          placeholder="Dictated voice text will appear here..."
          className="glass-input"
          style={{ width: '100%', fontSize: '0.85rem', boxSizing: 'border-box' }}
        />
      </div>

      {/* Action Buttons Grid (Fits 340px Sidebar Cleanly) */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', width: '100%' }}>
        <button
          onClick={toggleRecording}
          type="button"
          style={{
            padding: '10px 8px',
            borderRadius: '10px',
            border: 'none',
            background: isRecording ? '#ef4444' : 'var(--accent-cyan)',
            color: '#fff',
            fontWeight: 600,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
            fontSize: '0.8rem',
            boxShadow: isRecording ? '0 0 12px rgba(239, 68, 68, 0.5)' : 'none',
            whiteSpace: 'nowrap'
          }}
        >
          {isRecording ? <MicOff size={14} /> : <Mic size={14} />}
          {isRecording ? 'Stop Dictating' : 'Start Voice'}
        </button>

        <button
          onClick={handleSend}
          type="button"
          className="btn-primary"
          style={{
            padding: '10px 8px',
            fontSize: '0.8rem',
            justifyContent: 'center',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            whiteSpace: 'nowrap'
          }}
          disabled={!transcript.trim()}
        >
          <Send size={14} /> Append Text
        </button>
      </div>
    </div>
  );
};
