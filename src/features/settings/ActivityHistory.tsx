import React from 'react';
import { ActivityEvent } from '../../types';
import { useLanguage } from '../../i18n/LanguageContext';
import { History, Trash2, CheckCircle2, Mic, AlertCircle } from 'lucide-react';

interface ActivityHistoryProps {
  events: ActivityEvent[];
  onClearHistory: () => void;
}

export const ActivityHistory: React.FC<ActivityHistoryProps> = ({ events, onClearHistory }) => {
  const { t } = useLanguage();

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <History className="w-5 h-5 text-sathiblue-700" />
          <span>{t('activityLog')}</span>
        </h3>

        {events.length > 0 && (
          <button
            onClick={onClearHistory}
            className="text-xs font-bold text-rose-700 hover:text-rose-900 flex items-center gap-1 p-1.5 rounded-lg hover:bg-rose-50"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>{t('clearHistory')}</span>
          </button>
        )}
      </div>

      {events.length === 0 ? (
        <p className="text-xs text-slate-500 py-3 text-center bg-slate-50 rounded-xl">
          कोई हालिया गतिविधि नहीं है।
        </p>
      ) : (
        <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
          {events.map((evt) => (
            <div
              key={evt.id}
              className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-2.5 text-xs text-slate-700"
            >
              {evt.eventType.includes('voice') ? (
                <Mic className="w-4 h-4 text-sathiblue-600 shrink-0 mt-0.5" />
              ) : evt.eventType.includes('taken') ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <History className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
              )}
              <div className="flex-1">
                <p className="font-semibold text-slate-800">{evt.displaySummary}</p>
                <span className="text-[10px] text-slate-500">{evt.timestamp}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
