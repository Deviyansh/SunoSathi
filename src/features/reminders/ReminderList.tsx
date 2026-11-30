import React, { useState } from 'react';
import { MedicineReminder } from '../../types';
import { ReminderCard } from './ReminderCard';
import { ReminderModal } from './ReminderModal';
import { useLanguage } from '../../i18n/LanguageContext';
import { useVoice } from '../../voice/VoiceContext';
import {
  Pill,
  Plus,
  Mic,
  ShieldAlert,
  CalendarCheck,
  CheckCircle2,
} from 'lucide-react';

interface ReminderListProps {
  reminders: MedicineReminder[];
  onAddReminder: (reminder: Partial<MedicineReminder>) => void;
  onUpdateReminder: (id: string, updates: Partial<MedicineReminder>) => void;
  onDeleteReminder: (id: string) => void;
}

export const ReminderList: React.FC<ReminderListProps> = ({
  reminders,
  onAddReminder,
  onUpdateReminder,
  onDeleteReminder,
}) => {
  const { t } = useLanguage();
  const { openVoiceModal } = useVoice();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingReminder, setEditingReminder] = useState<MedicineReminder | null>(null);

  const activeReminders = reminders.filter((r) => r.status === 'active' || r.status === 'missed');
  const takenReminders = reminders.filter((r) => r.status === 'taken');
  const pausedReminders = reminders.filter((r) => r.status === 'paused');

  const handleEdit = (reminder: MedicineReminder) => {
    setEditingReminder(reminder);
    setIsModalOpen(true);
  };

  const handleModalSave = (data: Partial<MedicineReminder>) => {
    if (editingReminder) {
      onUpdateReminder(editingReminder.id, data);
    } else {
      onAddReminder(data);
    }
    setEditingReminder(null);
  };

  const handleTogglePause = (id: string) => {
    const current = reminders.find((r) => r.id === id);
    if (!current) return;
    const nextStatus = current.status === 'paused' ? 'active' : 'paused';
    onUpdateReminder(id, { status: nextStatus });
  };

  const handleMarkTaken = (id: string) => {
    onUpdateReminder(id, {
      status: 'taken',
      lastTakenAt: new Date().toISOString(),
    });
  };

  const handleMarkMissed = (id: string) => {
    onUpdateReminder(id, { status: 'missed' });
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Top Header & Action Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-5 rounded-3xl border border-slate-200 shadow-sm">
        <div>
          <h2 className="text-2xl font-black text-slate-900 flex items-center gap-2">
            <Pill className="w-7 h-7 text-sathiblue-700" />
            <span>दवाइयां और रिमाइंडर</span>
          </h2>
          <p className="text-sm text-slate-600 mt-0.5">
            अपनी नियमित दवाओं की सूची और समय-सारणी
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Quick Voice Add */}
          <button
            onClick={() => openVoiceModal('Meri BP ki dawa roz subah 9 baje yaad dilana')}
            className="flex-1 sm:flex-none py-2.5 px-4 rounded-xl bg-sathiblue-700 hover:bg-sathiblue-800 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm min-h-[46px] transition-all"
          >
            <Mic className="w-4 h-4" />
            <span>बोलकर जोड़ें</span>
          </button>

          {/* Manual Form Add */}
          <button
            onClick={() => {
              setEditingReminder(null);
              setIsModalOpen(true);
            }}
            className="flex-1 sm:flex-none py-2.5 px-4 rounded-xl border-2 border-sathiblue-600 text-sathiblue-700 hover:bg-blue-50 font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 min-h-[46px] transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>फॉर्म से जोड़ें</span>
          </button>
        </div>
      </div>

      {/* Safety & Medical Boundary Box (Required by Blueprint Section 7 & 8) */}
      <div className="bg-amber-50/80 border border-amber-200 rounded-2xl p-4 flex items-start gap-3 text-amber-950">
        <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        <div className="text-xs sm:text-sm leading-relaxed">
          <p className="font-bold">{t('medicalDisclaimerTitle')}</p>
          <p className="text-amber-900/90 mt-0.5">{t('medicalDisclaimer')}</p>
        </div>
      </div>

      {/* Group 1: Today's Remaining / Active Reminders */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-base sm:text-lg font-bold text-slate-800 flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-sathiblue-600" />
            <span>आज की बाकी दवाइयां ({activeReminders.length})</span>
          </h3>
        </div>

        {activeReminders.length === 0 ? (
          <div className="p-8 text-center bg-white rounded-3xl border border-slate-200 shadow-sm space-y-2">
            <CalendarCheck className="w-12 h-12 text-emerald-600 mx-auto opacity-70" />
            <p className="text-base font-bold text-slate-800">
              बहुत बढ़िया! आज के लिए कोई दवा बाकी नहीं है।
            </p>
            <p className="text-xs text-slate-500">
              नई दवा जोड़ने के लिए ऊपर दिए गए "बोलकर जोड़ें" या माइक का उपयोग करें।
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3">
            {activeReminders.map((reminder) => (
              <ReminderCard
                key={reminder.id}
                reminder={reminder}
                onMarkTaken={handleMarkTaken}
                onMarkMissed={handleMarkMissed}
                onTogglePause={handleTogglePause}
                onEdit={handleEdit}
                onDelete={onDeleteReminder}
              />
            ))}
          </div>
        )}
      </div>

      {/* Group 2: Already Taken Today */}
      {takenReminders.length > 0 && (
        <div className="space-y-3 pt-2">
          <h3 className="text-base sm:text-lg font-bold text-emerald-800 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            <span>आज ली जा चुकी दवाइयां ({takenReminders.length})</span>
          </h3>
          <div className="grid grid-cols-1 gap-3">
            {takenReminders.map((reminder) => (
              <ReminderCard
                key={reminder.id}
                reminder={reminder}
                onMarkTaken={handleMarkTaken}
                onMarkMissed={handleMarkMissed}
                onTogglePause={handleTogglePause}
                onEdit={handleEdit}
                onDelete={onDeleteReminder}
              />
            ))}
          </div>
        </div>
      )}

      {/* Group 3: Paused Reminders */}
      {pausedReminders.length > 0 && (
        <div className="space-y-3 pt-2">
          <h3 className="text-base sm:text-lg font-bold text-slate-600 flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-slate-400" />
            <span>अस्थाई रूप से रुकी हुई दवाइयां ({pausedReminders.length})</span>
          </h3>
          <div className="grid grid-cols-1 gap-3">
            {pausedReminders.map((reminder) => (
              <ReminderCard
                key={reminder.id}
                reminder={reminder}
                onMarkTaken={handleMarkTaken}
                onMarkMissed={handleMarkMissed}
                onTogglePause={handleTogglePause}
                onEdit={handleEdit}
                onDelete={onDeleteReminder}
              />
            ))}
          </div>
        </div>
      )}

      {/* Modal for manual add / edit */}
      <ReminderModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingReminder(null);
        }}
        onSave={handleModalSave}
        initialData={editingReminder}
      />
    </div>
  );
};
