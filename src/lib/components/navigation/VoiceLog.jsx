// VoiceLog.jsx - parent-only diagnostic: shows why recorded voice did or did not play on this device.
import { useState } from 'react';
import { getVoiceLogLines } from '../../audio/voClip';

export default function VoiceLog() {
  const [lines, setLines] = useState(null);

  return (
    <div style={{ textAlign: 'center', margin: '0 0 1.2rem', fontFamily: 'Nunito, sans-serif' }}>
      <button
        type="button"
        onClick={() => setLines(lines ? null : getVoiceLogLines())}
        style={{
          minHeight: 60, padding: '0 20px', border: '1px solid #CCC', borderRadius: 14,
          background: '#FFF', color: '#555', fontFamily: "'Baloo 2', cursive", fontSize: '0.95rem',
        }}
      >
        {lines ? 'Hide voice log' : 'Voice log'}
      </button>
      {lines && (
        <pre
          style={{
            textAlign: 'left', whiteSpace: 'pre-wrap', wordBreak: 'break-word', userSelect: 'text',
            fontFamily: 'Nunito, sans-serif', fontSize: '0.8rem', color: '#444',
            background: '#F6F6F6', borderRadius: 10, padding: 12, maxHeight: 320, overflow: 'auto',
          }}
        >
          {[lines[0], ...lines.slice(1).reverse()].join('\n')}
        </pre>
      )}
    </div>
  );
}
