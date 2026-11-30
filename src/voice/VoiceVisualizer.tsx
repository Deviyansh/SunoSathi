import React from 'react';
import { VoiceState } from '../types';

interface VoiceVisualizerProps {
  state: VoiceState;
  isSimulated?: boolean;
}

export const VoiceVisualizer: React.FC<VoiceVisualizerProps> = ({ state, isSimulated }) => {
  const isListening = state === 'listening';
  const isSpeaking = state === 'executing' || state === 'understanding';

  return (
    <div className="flex flex-col items-center justify-center p-4">
      {/* Waveform / Rings container */}
      <div className="relative flex items-center justify-center w-32 h-32">
        {/* Outer glowing pulsing ring when listening */}
        {isListening && (
          <div className="absolute inset-0 rounded-full bg-blue-500/20 animate-ping opacity-75 duration-1000" />
        )}
        {isSpeaking && (
          <div className="absolute inset-0 rounded-full bg-emerald-500/20 animate-pulse duration-700" />
        )}

        {/* Middle decorative ring */}
        <div
          className={`w-28 h-28 rounded-full border-4 flex items-center justify-center transition-all duration-300 ${
            isListening
              ? 'border-blue-500 bg-blue-50 shadow-senior-active scale-105'
              : isSpeaking
              ? 'border-emerald-500 bg-emerald-50 shadow-senior-glow scale-105'
              : 'border-slate-300 bg-slate-50'
          }`}
        >
          {/* Animated sound wave bars */}
          <div className="flex items-center gap-1.5 h-12">
            {[40, 70, 100, 60, 85, 45, 90].map((heightPct, idx) => (
              <span
                key={idx}
                className={`w-1.5 rounded-full transition-all ${
                  isListening
                    ? 'bg-blue-600 animate-pulse'
                    : isSpeaking
                    ? 'bg-emerald-600 animate-bounce'
                    : 'bg-slate-400 h-2'
                }`}
                style={{
                  height: isListening || isSpeaking ? `${heightPct}%` : '8px',
                  animationDelay: `${idx * 0.12}s`,
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {isSimulated && (
        <span className="mt-2 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-300">
          डेमो वॉइस टेस्ट मोड (Demo Test Mode)
        </span>
      )}
    </div>
  );
};
