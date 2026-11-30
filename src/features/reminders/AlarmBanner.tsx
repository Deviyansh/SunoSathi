import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Pill, CheckCircle2, Clock, Volume2, X } from 'lucide-react';
import { MedicineReminder } from '../../types';
import { useLanguage } from '../../i18n/LanguageContext';
import { speechService } from '../../voice/SpeechService';

interface AlarmBannerProps {
  reminder: MedicineReminder | null;
  onDismiss: () => void;
  onMarkTaken: (id: string) => void;
  onSnooze: (id: string) => void;
}

export const AlarmBanner: React.FC<AlarmBannerProps> = ({
  reminder,
  onDismiss,
  onMarkTaken,
  onSnooze,
}) => {
  const { language, t } = useLanguage();

  useEffect(() => {
    if (reminder) {
      // Speak audio announcement for senior
      const alertMsg =
        language === 'hi'
          ? `नमस्ते! यह आपकी ${reminder.label} का समय है। कृपया ${reminder.dosageNote || 'दवा'} ले लीजिए।`
          : language === 'hinglish'
          ? `Hello! Yeh aapki ${reminder.label} ka time hai. Please ${reminder.dosageNote || 'medicine'} le lijiye.`
          : `Hello! It is time for your ${reminder.label}. Please take ${reminder.dosageNote || 'your medicine'}.`;

      speechService.speak(alertMsg, language, 0.9);
    }
  }, [reminder, language]);

  if (!reminder) return null;

  const handleTaken = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
      });
    } catch {}
    onMarkTaken(reminder.id);
  };

  return (
    <div
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="alarm-banner-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn"
    >
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 border-4 border-emerald-500 space-y-5 text-center relative overflow-hidden">
        {/* Glow indicator */}
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-emerald-100 rounded-full blur-2xl" />

        <div className="flex justify-between items-center">
          <span className="text-xs font-black uppercase tracking-wider px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full border border-emerald-300 flex items-center gap-1.5 mx-auto">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 animate-ping" />
            दवा का समय हो गया (Medicine Time Alert)
          </span>
          <button
            onClick={onDismiss}
            aria-label="Close alert"
            className="text-slate-400 hover:text-slate-700 p-2 min-h-[44px] min-w-[44px] rounded-full"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Big medicine icon */}
        <div className="w-24 h-24 mx-auto rounded-3xl bg-emerald-50 border-2 border-emerald-200 flex items-center justify-center text-emerald-600 shadow-inner animate-bounce">
          <Pill className="w-12 h-12" />
        </div>

        <div>
          <h2 id="alarm-banner-title" className="text-2xl sm:text-3xl font-black text-slate-900">
            {reminder.label}
          </h2>
          <p className="text-lg font-bold text-emerald-700 mt-1">
            {reminder.displayTime || reminder.time}
          </p>
          {reminder.dosageNote && (
            <p className="text-base text-slate-600 bg-slate-100 py-2 px-3 rounded-xl mt-2 font-medium inline-block">
              {reminder.dosageNote}
            </p>
          )}
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <button
            onClick={() => onSnooze(reminder.id)}
            className="py-3 px-4 rounded-2xl border-2 border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-700 font-extrabold text-base min-h-[54px] flex items-center justify-center gap-2"
          >
            <Clock className="w-5 h-5 text-slate-500" />
            <span>10 मिनट बाद (Snooze)</span>
          </button>

          <button
            onClick={handleTaken}
            className="py-3 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-base min-h-[54px] shadow-lg flex items-center justify-center gap-2 ring-4 ring-emerald-200"
          >
            <CheckCircle2 className="w-6 h-6" />
            <span>दवा ले ली (Mark Taken)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
