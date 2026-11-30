import React, { useState } from 'react';
import { useVoice } from '../voice/VoiceContext';
import { Sparkles, ChevronDown, ChevronUp, Bell, CheckCircle } from 'lucide-react';

interface DemoScenariosBarProps {
  onTriggerAlarmTest: () => void;
}

export const DemoScenariosBar: React.FC<DemoScenariosBarProps> = ({ onTriggerAlarmTest }) => {
  const { openVoiceModal } = useVoice();
  const [isExpanded, setIsExpanded] = useState(false);

  const scenarios = [
    {
      id: 'sc-1',
      title: 'P0: BP Dawa (Hindi/Hinglish)',
      phrase: 'Meri BP ki dawa roz subah 9 baje yaad dilana',
      desc: 'Medicine reminder with label and time',
    },
    {
      id: 'sc-2',
      title: 'P0: Missing Time Clarification',
      phrase: 'Mujhe dawa yaad dilana',
      desc: 'Clarifies time and medicine name before saving',
    },
    {
      id: 'sc-3',
      title: 'P1: Doctor Appointment',
      phrase: 'Friday ko doctor ka appointment yaad dilana',
      desc: 'Clarifies doctor name and time',
    },
    {
      id: 'sc-4',
      title: 'P1: Read Message Aloud',
      phrase: 'Mummy ka message padh kar sunao',
      desc: 'Reads sample message aloud & summarizes',
    },
    {
      id: 'sc-5',
      title: 'P1: Emergency Assistance',
      phrase: 'Help emergency call Priya',
      desc: 'Emergency SOS confirmation flow',
    },
    {
      id: 'sc-6',
      title: 'P2: Daily Weather',
      phrase: 'Aaj ka mausam kaisa hai?',
      desc: 'Senior-friendly weather & wellness advice',
    },
  ];

  return (
    <div className="bg-gradient-to-r from-sathiblue-950 via-slate-900 to-sathiblue-900 text-white border-b border-sathiblue-700/50 shadow-md">
      <div className="max-w-4xl mx-auto px-4 py-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="p-1 rounded-lg bg-amber-400 text-slate-950 font-black text-xs flex items-center gap-1 shadow-sm">
              <Sparkles className="w-3.5 h-3.5" />
              EVALUATOR TEST SUITE
            </span>
            <span className="text-xs text-blue-200 hidden sm:inline">
              One-click blueprint verification scenarios
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onTriggerAlarmTest}
              className="text-xs font-bold px-2.5 py-1 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 flex items-center gap-1 shadow-sm transition-all"
            >
              <Bell className="w-3.5 h-3.5 animate-bounce" />
              <span>Test Alarm Chime</span>
            </button>
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              aria-expanded={isExpanded}
              className="text-xs text-blue-200 hover:text-white flex items-center gap-1 px-2 py-1 rounded-lg hover:bg-white/10"
            >
              <span>{isExpanded ? 'Hide Scenarios' : 'Show Test Scenarios'}</span>
              {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {isExpanded && (
          <div className="mt-2.5 pt-2 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 pb-1 animate-fadeIn">
            {scenarios.map((sc) => (
              <button
                key={sc.id}
                onClick={() => openVoiceModal(sc.phrase)}
                className="text-left p-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 transition-all group"
              >
                <div className="flex items-center justify-between text-xs font-bold text-amber-300">
                  <span>{sc.title}</span>
                  <span className="text-[10px] bg-white/20 px-1.5 py-0.5 rounded text-white group-hover:bg-amber-400 group-hover:text-black">
                    Run Voice
                  </span>
                </div>
                <p className="text-xs text-white/90 font-medium mt-1 truncate">
                  "{sc.phrase}"
                </p>
                <p className="text-[11px] text-blue-200/70 mt-0.5 truncate">
                  {sc.desc}
                </p>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
