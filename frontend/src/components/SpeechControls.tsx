import React, { useState, useEffect } from 'react';
import { Mic, MicOff, Send, Volume2, Sparkles, AudioWaveform as WaveformIcon } from 'lucide-react';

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
      // Simulate AWS Transcribe audio capture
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
          <WaveformIcon size={16} color="var(--accent-cyan)" /> Candidate Verbal Explanation & Transcribe STT
        </div>
        <span style={{ fontSize: '0.75rem', color: 'var(--accent-cyan)' }}>AWS Transcribe Active</span>
      </div>

      {/* Animated Waveform Visualization */}
      {isRecording && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '4px',
          height: '48px',
          background: 'rgba(6, 182, 212, 0.08)',
          borderRadius: '10px',
          border: '1px solid rgba(6, 182, 212, 0.2)'
        }}>
          {waveHeight.map((h, idx) => (
            <div
              key={idx}
              style={{
                width: '4px',
                height: `${h}px`,
                background: 'linear-gradient(180deg, #06b6d4 0%, #3b82f6 100%)',
                borderRadius: '4px',
                transition: 'height 0.15s ease'
              }}
            />
          ))}
        </div>
      )}

      {/* Speech Text Box */}
      <div style={{ display: 'flex', gap: '10px' }}>
        <button
          onClick={toggleRecording}
          style={{
            padding: '12px',
            borderRadius: '10px',
            border: `1px solid ${isRecording ? '#f43f5e' : 'var(--border-color)'}`,
            background: isRecording ? 'rgba(244, 63, 94, 0.25)' : 'rgba(255, 255, 255, 0.06)',
            color: isRecording ? '#f43f5e' : '#fff',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: isRecording ? '0 0 16px rgba(244, 63, 94, 0.4)' : 'none'
          }}
          title={isRecording ? 'Stop Recording' : 'Start Speech Recognition'}
        >
          {isRecording ? <MicOff size={20} className="audio-pulse" /> : <Mic size={20} />}
        </button>

        <input
          type="text"
          className="glass-input"
          style={{ flex: 1 }}
          placeholder="Speak or type your algorithmic explanation here..."
          value={transcript}
          onChange={(e) => setTranscript(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
        />

        <button onClick={handleSend} className="btn-primary" style={{ padding: '0 16px' }}>
          <Send size={16} /> Send
        </button>
      </div>
    </div>
  );
};
