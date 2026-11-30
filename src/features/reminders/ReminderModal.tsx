import React, { useState, useEffect } from 'react';
import { MedicineReminder, RecurrenceType } from '../../types';
import { useLanguage } from '../../i18n/LanguageContext';
import { X, Pill, Clock, AlertCircle } from 'lucide-react';

interface ReminderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (reminder: Partial<MedicineReminder>) => void;
  initialData?: MedicineReminder | null;
}

export const ReminderModal: React.FC<ReminderModalProps> = ({
  isOpen,
  onClose,
  onSave,
  initialData,
}) => {
  const { t } = useLanguage();

  const [label, setLabel] = useState('');
  const [dosageNote, setDosageNote] = useState('');
  const [time, setTime] = useState('09:00');
  const [recurrence, setRecurrence] = useState<RecurrenceType>('daily');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (initialData) {
      setLabel(initialData.label);
      setDosageNote(initialData.dosageNote || '');
      setTime(initialData.time);
      setRecurrence(initialData.recurrence);
    } else {
      setLabel('');
      setDosageNote('');
      setTime('09:00');
      setRecurrence('daily');
    }
    setError(null);
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!label.trim()) {
      setError('कृपया दवा का नाम दर्ज करें (Please enter medicine name)');
      return;
    }
    if (!time) {
      setError('कृपया समय चुनें (Please select time)');
      return;
    }

    // Format display time
    const [hours, minutes] = time.split(':').map(Number);
    const period = hours >= 12 ? 'PM' : 'AM';
    const displayHour = hours % 12 === 0 ? 12 : hours % 12;
    const periodHindi = hours < 12 ? 'सुबह' : hours < 16 ? 'दोपहर' : hours < 20 ? 'शाम' : 'रात';
    const displayTime = `${periodHindi} ${displayHour}:${minutes.toString().padStart(2, '0')} ${period}`;

    onSave({
      label: label.trim(),
      dosageNote: dosageNote.trim() || undefined,
      time,
      displayTime,
      recurrence,
      startDate: new Date().toISOString().split('T')[0],
      status: initialData ? initialData.status : 'active',
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn"
    >
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden border border-slate-200">
        <div className="px-5 py-4 bg-sathiblue-800 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Pill className="w-5 h-5 text-blue-200" />
            <h2 className="text-lg font-bold">
              {initialData ? 'दवा रिमाइंडर बदलें (Edit Reminder)' : 'नया दवा रिमाइंडर (Add Reminder)'}
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="p-1 rounded-full text-white/80 hover:text-white hover:bg-white/20 min-h-[44px] min-w-[44px] flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {error && (
            <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl text-xs font-bold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">
              दवा का नाम (Medicine Name) *
            </label>
            <input
              type="text"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              placeholder="उदा. BP की दवा, Telmisartan, शुगर की गोली"
              className="w-full p-3 rounded-xl border border-slate-300 text-base focus:ring-2 focus:ring-sathiblue-500 focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">
              खुराक या निर्देश (Dosage note - optional)
            </label>
            <input
              type="text"
              value={dosageNote}
              onChange={(e) => setDosageNote(e.target.value)}
              placeholder="उदा. 1 गोली नाश्ते के बाद पानी के साथ"
              className="w-full p-3 rounded-xl border border-slate-300 text-base focus:ring-2 focus:ring-sathiblue-500 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">
                समय (Time) *
              </label>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full p-3 rounded-xl border border-slate-300 text-base focus:ring-2 focus:ring-sathiblue-500 focus:outline-none font-bold"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">
                आवृत्ति (Recurrence)
              </label>
              <select
                value={recurrence}
                onChange={(e) => setRecurrence(e.target.value as RecurrenceType)}
                className="w-full p-3 rounded-xl border border-slate-300 text-base focus:ring-2 focus:ring-sathiblue-500 focus:outline-none"
              >
                <option value="daily">रोज़ (Daily)</option>
                <option value="weekly">हफ़्ते में एक बार (Weekly)</option>
                <option value="as_needed">ज़रूरत पड़ने पर (As needed)</option>
              </select>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-200 flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 px-4 rounded-xl border border-slate-300 text-slate-700 font-bold text-sm min-h-[48px] hover:bg-slate-100"
            >
              रद्द करें (Cancel)
            </button>
            <button
              type="submit"
              className="flex-1 py-3 px-4 rounded-xl bg-sathiblue-700 hover:bg-sathiblue-800 text-white font-extrabold text-sm min-h-[48px] shadow-md"
            >
              सुरक्षित करें (Save)
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
