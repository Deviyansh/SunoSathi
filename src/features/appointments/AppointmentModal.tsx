import React, { useState, useEffect } from 'react';
import { Appointment } from '../../types';
import { X, Calendar, Clock, User, FileText, AlertCircle } from 'lucide-react';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (appointment: Partial<Appointment>) => void;
  initialData?: Appointment | null;
}

export const AppointmentModal: React.FC<AppointmentModalProps> = ({
  isOpen,
  onClose,
  onSave,
  initialData,
}) => {
  const [doctorName, setDoctorName] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('11:00');
  const [purpose, setPurpose] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (initialData) {
      setDoctorName(initialData.doctorName);
      setDate(initialData.date);
      setTime(initialData.time);
      setPurpose(initialData.purpose);
      setNotes(initialData.notes || '');
    } else {
      setDoctorName('');
      setDate(new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0]);
      setTime('11:00');
      setPurpose('');
      setNotes('');
    }
    setError(null);
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!doctorName.trim()) {
      setError('कृपया डॉक्टर या क्लीनिक का नाम दर्ज करें');
      return;
    }
    if (!date) {
      setError('कृपया तारीख चुनें');
      return;
    }
    if (!time) {
      setError('कृपया समय चुनें');
      return;
    }

    onSave({
      doctorName: doctorName.trim(),
      date,
      time,
      purpose: purpose.trim() || 'नियमित स्वास्थ्य परामर्श',
      notes: notes.trim() || undefined,
      status: initialData ? initialData.status : 'upcoming',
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
            <Calendar className="w-5 h-5 text-blue-200" />
            <h2 className="text-lg font-bold">
              {initialData ? 'अपॉइंटमेंट बदलें (Edit Appointment)' : 'नया डॉक्टर अपॉइंटमेंट जोड़ें'}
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
              डॉक्टर / क्लीनिक का नाम (Doctor Name) *
            </label>
            <input
              type="text"
              value={doctorName}
              onChange={(e) => setDoctorName(e.target.value)}
              placeholder="उदा. Dr. R. K. Sharma (हृदय रोग विशेषज्ञ)"
              className="w-full p-3 rounded-xl border border-slate-300 text-base focus:ring-2 focus:ring-sathiblue-500 focus:outline-none"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1">
                तारीख (Date) *
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full p-3 rounded-xl border border-slate-300 text-base focus:ring-2 focus:ring-sathiblue-500 focus:outline-none font-bold"
                required
              />
            </div>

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
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">
              परामर्श का कारण (Purpose)
            </label>
            <input
              type="text"
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
              placeholder="उदा. नियमित BP चेकअप, आँखों की जांच"
              className="w-full p-3 rounded-xl border border-slate-300 text-base focus:ring-2 focus:ring-sathiblue-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1">
              विशेष नोट (Notes - e.g. रिपोर्ट साथ लानी है)
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="उदा. पुरानी ब्लड रिपोर्ट और ECG साथ ले जाना है"
              className="w-full p-3 rounded-xl border border-slate-300 text-base focus:ring-2 focus:ring-sathiblue-500 focus:outline-none"
            />
          </div>

          <div className="pt-3 border-t border-slate-200 flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 px-4 rounded-xl border border-slate-300 text-slate-700 font-bold text-sm min-h-[48px] hover:bg-slate-100"
            >
              रद्द करें
            </button>
            <button
              type="submit"
              className="flex-1 py-3 px-4 rounded-xl bg-sathiblue-700 hover:bg-sathiblue-800 text-white font-extrabold text-sm min-h-[48px] shadow-md"
            >
              सुरक्षित करें
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
