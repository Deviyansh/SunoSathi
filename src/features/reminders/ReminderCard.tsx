import React from 'react';
import { MedicineReminder } from '../../types';
import { useLanguage } from '../../i18n/LanguageContext';
import { speechService } from '../../voice/SpeechService';
import {
  Pill,
  Clock,
  CheckCircle2,
  XCircle,
  Pause,
  Play,
  Trash2,
  Edit,
  Volume2,
} from 'lucide-react';

interface ReminderCardProps {
  reminder: MedicineReminder;
  onMarkTaken: (id: string) => void;
  onMarkMissed: (id: string) => void;
  onTogglePause: (id: string) => void;
  onEdit: (reminder: MedicineReminder) => void;
  onDelete: (id: string) => void;
}

export const ReminderCard: React.FC<ReminderCardProps> = ({
  reminder,
  onMarkTaken,
  onMarkMissed,
  onTogglePause,
  onEdit,
  onDelete,
}) => {
  const { t, language } = useLanguage();

  const handleSpeak = () => {
    const text =
      language === 'hi'
        ? `${reminder.label}, समय ${reminder.displayTime || reminder.time}, ${reminder.dosageNote || ''}`
        : language === 'hinglish'
        ? `${reminder.label}, time ${reminder.displayTime || reminder.time}, ${reminder.dosageNote || ''}`
        : `${reminder.label}, scheduled for ${reminder.displayTime || reminder.time}, ${reminder.dosageNote || ''}`;

    speechService.speak(text, language, 0.9);
  };

  const isTaken = reminder.status === 'taken';
  const isPaused = reminder.status === 'paused';
  const isMissed = reminder.status === 'missed';

  return (
    <div
      className={`p-4 sm:p-5 rounded-3xl border-2 transition-all duration-200 shadow-sm ${
        isTaken
          ? 'bg-emerald-50/70 border-emerald-300'
          : isPaused
          ? 'bg-slate-100/70 border-slate-300 opacity-80'
          : isMissed
          ? 'bg-rose-50/70 border-rose-300'
          : 'bg-white border-slate-200 hover:border-sathiblue-400'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div
            className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-sm ${
              isTaken
                ? 'bg-emerald-600 text-white'
                : isMissed
                ? 'bg-rose-600 text-white'
                : 'bg-sathiblue-100 text-sathiblue-800'
            }`}
          >
            <Pill className="w-6 h-6" />
          </div>

          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                {reminder.label}
              </h3>
              {/* Status Badge with Icon + Text */}
              <span
                className={`text-xs font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1 ${
                  isTaken
                    ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                    : isPaused
                    ? 'bg-amber-100 text-amber-800 border border-amber-300'
                    : isMissed
                    ? 'bg-rose-100 text-rose-800 border border-rose-300'
                    : 'bg-blue-100 text-sathiblue-800 border border-blue-300'
                }`}
              >
                {isTaken && <CheckCircle2 className="w-3.5 h-3.5" />}
                {isMissed && <XCircle className="w-3.5 h-3.5" />}
                {isPaused && <Pause className="w-3.5 h-3.5" />}
                <span>
                  {isTaken
                    ? t('takenStatus')
                    : isPaused
                    ? t('pausedStatus')
                    : isMissed
                    ? t('missedStatus')
                    : t('activeStatus')}
                </span>
              </span>
            </div>

            <div className="flex items-center gap-2 mt-1 text-slate-600">
              <Clock className="w-4 h-4 text-sathiblue-600 shrink-0" />
              <span className="text-base font-bold text-sathiblue-950">
                {reminder.displayTime || reminder.time}
              </span>
              <span className="text-xs text-slate-500 font-medium">
                ({reminder.recurrence === 'daily' ? 'रोज़ / Daily' : 'Scheduled'})
              </span>
            </div>

            {reminder.dosageNote && (
              <p className="text-sm font-medium text-slate-700 mt-1 bg-white/80 py-1 px-2.5 rounded-lg border border-slate-200 inline-block">
                {reminder.dosageNote}
              </p>
            )}
          </div>
        </div>

        {/* Read aloud icon */}
        <button
          onClick={handleSpeak}
          title="यह रिमाइंडर बोलकर सुनें"
          aria-label="Listen to reminder details"
          className="p-2 min-h-[44px] min-w-[44px] rounded-xl hover:bg-slate-100 text-slate-500 hover:text-sathiblue-700 flex items-center justify-center shrink-0"
        >
          <Volume2 className="w-5 h-5" />
        </button>
      </div>

      {/* Action Buttons */}
      <div className="mt-4 pt-3 border-t border-slate-200/80 flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2 flex-wrap">
          {!isTaken ? (
            <button
              onClick={() => onMarkTaken(reminder.id)}
              className="py-2 px-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm flex items-center gap-1.5 shadow-sm min-h-[44px] transition-all"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{t('markTaken')}</span>
            </button>
          ) : (
            <span className="text-xs font-bold text-emerald-700 flex items-center gap-1 py-1.5 px-2.5 bg-emerald-100 rounded-lg">
              <CheckCircle2 className="w-4 h-4" />
              <span>आज ली जा चुकी है</span>
            </span>
          )}

          <button
            onClick={() => onTogglePause(reminder.id)}
            className="py-2 px-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 font-semibold text-xs min-h-[44px] flex items-center gap-1"
          >
            {isPaused ? <Play className="w-3.5 h-3.5 text-emerald-600" /> : <Pause className="w-3.5 h-3.5" />}
            <span>{isPaused ? t('resume') : t('pause')}</span>
          </button>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => onEdit(reminder)}
            title="रिमाइंडर बदलें"
            aria-label="Edit reminder"
            className="p-2 rounded-xl text-slate-600 hover:bg-slate-200 hover:text-slate-900 min-h-[44px] min-w-[44px] flex items-center justify-center"
          >
            <Edit className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(reminder.id)}
            title="रिमाइंडर हटाएं"
            aria-label="Delete reminder"
            className="p-2 rounded-xl text-rose-600 hover:bg-rose-100 hover:text-rose-800 min-h-[44px] min-w-[44px] flex items-center justify-center"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
