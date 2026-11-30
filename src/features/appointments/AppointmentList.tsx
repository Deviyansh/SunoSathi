import React, { useState } from 'react';
import { Appointment } from '../../types';
import { AppointmentModal } from './AppointmentModal';
import { useLanguage } from '../../i18n/LanguageContext';
import { useVoice } from '../../voice/VoiceContext';
import { speechService } from '../../voice/SpeechService';
import {
  Calendar,
  Clock,
  User,
  Plus,
  Mic,
  Volume2,
  Trash2,
  Edit,
  CheckCircle,
  Info,
} from 'lucide-react';

interface AppointmentListProps {
  appointments: Appointment[];
  onAddAppointment: (appointment: Partial<Appointment>) => void;
  onUpdateAppointment: (id: string, updates: Partial<Appointment>) => void;
  onDeleteAppointment: (id: string) => void;
}

export const AppointmentList: React.FC<AppointmentListProps> = ({
  appointments,
  onAddAppointment,
  onUpdateAppointment,
  onDeleteAppointment,
}) => {
  const { t, language } = useLanguage();
  const { openVoiceModal } = useVoice();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAppointment, setEditingAppointment] = useState<Appointment | null>(null);

  const upcomingAppointments = appointments.filter((a) => a.status === 'upcoming');
  const pastAppointments = appointments.filter((a) => a.status !== 'upcoming');

  const handleSpeak = (apt: Appointment) => {
    const text =
      language === 'hi'
        ? `${apt.doctorName} के साथ ${apt.date} को ${apt.time} बजे अपॉइंटमेंट है। उद्देश्य: ${apt.purpose}`
        : language === 'hinglish'
        ? `${apt.doctorName} ke saath ${apt.date} ko ${apt.time} baje appointment hai. Purpose: ${apt.purpose}`
        : `Appointment with ${apt.doctorName} on ${apt.date} at ${apt.time}. Purpose: ${apt.purpose}`;

    speechService.speak(text, language, 0.9);
  };

  const handleModalSave = (data: Partial<Appointment>) => {
    if (editingAppointment) {
      onUpdateAppointment(editingAppointment.id, data);
    } else {
      onAddAppointment(data);
    }
    setEditingAppointment(null);
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-5 rounded-3xl border border-slate-200 shadow-sm">
        <div>
          <h2 className="text-2xl font-black text-slate-900 flex items-center gap-2">
            <Calendar className="w-7 h-7 text-sathiblue-700" />
            <span>डॉक्टर अपॉइंटमेंट</span>
          </h2>
          <p className="text-sm text-slate-600 mt-0.5">
            आपके आगामी स्वास्थ्य परामर्श और डॉक्टर की विज़िट
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => openVoiceModal('Friday ko doctor ka appointment yaad dilana')}
            className="flex-1 sm:flex-none py-2.5 px-4 rounded-xl bg-sathiblue-700 hover:bg-sathiblue-800 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm min-h-[46px] transition-all"
          >
            <Mic className="w-4 h-4" />
            <span>बोलकर जोड़ें</span>
          </button>

          <button
            onClick={() => {
              setEditingAppointment(null);
              setIsModalOpen(true);
            }}
            className="flex-1 sm:flex-none py-2.5 px-4 rounded-xl border-2 border-sathiblue-600 text-sathiblue-700 hover:bg-blue-50 font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 min-h-[46px] transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>फॉर्म से जोड़ें</span>
          </button>
        </div>
      </div>

      {/* Honest Boundary Banner */}
      <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 flex items-start gap-3 text-sathiblue-950">
        <Info className="w-5 h-5 text-sathiblue-700 shrink-0 mt-0.5" />
        <div className="text-xs sm:text-sm leading-relaxed">
          <p className="font-bold">अपॉइंटमेंट रिमाइंडर व ऑर्गनाइज़र</p>
          <p className="text-slate-700 mt-0.5">
            यह आपके डॉक्टर परामर्श के समय को याद रखने के लिए है। यह अस्पताल का प्रत्यक्ष टिकट या लाइव बुकिंग नहीं करता।
          </p>
        </div>
      </div>

      {/* Upcoming Appointments */}
      <div className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-slate-800 flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-sathiblue-600" />
          <span>आगामी अपॉइंटमेंट्स ({upcomingAppointments.length})</span>
        </h3>

        {upcomingAppointments.length === 0 ? (
          <div className="p-8 text-center bg-white rounded-3xl border border-slate-200 shadow-sm space-y-2">
            <Calendar className="w-12 h-12 text-slate-400 mx-auto" />
            <p className="text-base font-bold text-slate-800">
              कोई आगामी अपॉइंटमेंट निर्धारित नहीं है।
            </p>
            <p className="text-xs text-slate-500">
              नया अपॉइंटमेंट जोड़ने के लिए "बोलकर जोड़ें" का उपयोग करें।
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3">
            {upcomingAppointments.map((apt) => (
              <div
                key={apt.id}
                className="p-5 rounded-3xl border-2 border-slate-200 bg-white hover:border-sathiblue-400 transition-all shadow-sm space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-200 text-indigo-700 flex items-center justify-center shrink-0">
                      <User className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-lg font-black text-slate-900">
                        {apt.doctorName}
                      </h4>
                      <p className="text-sm font-semibold text-sathiblue-700 mt-0.5">
                        {apt.purpose}
                      </p>
                      <div className="flex items-center gap-3 mt-2 text-slate-600 text-sm">
                        <span className="flex items-center gap-1 font-bold text-slate-800">
                          <Calendar className="w-4 h-4 text-sathiblue-600" />
                          {apt.date}
                        </span>
                        <span className="flex items-center gap-1 font-bold text-slate-800">
                          <Clock className="w-4 h-4 text-sathiblue-600" />
                          {apt.time}
                        </span>
                      </div>
                      {apt.notes && (
                        <p className="text-xs text-slate-600 bg-slate-50 p-2 rounded-xl mt-2 border border-slate-200">
                          📝 {apt.notes}
                        </p>
                      )}
                    </div>
                  </div>

                  <button
                    onClick={() => handleSpeak(apt)}
                    title="बोलकर सुनें"
                    aria-label="Listen to appointment details"
                    className="p-2 min-h-[44px] min-w-[44px] rounded-xl hover:bg-slate-100 text-slate-500 hover:text-sathiblue-700 flex items-center justify-center shrink-0"
                  >
                    <Volume2 className="w-5 h-5" />
                  </button>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                    आगामी (Scheduled)
                  </span>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => {
                        setEditingAppointment(apt);
                        setIsModalOpen(true);
                      }}
                      className="p-2 text-slate-600 hover:bg-slate-100 rounded-xl min-h-[44px] min-w-[44px] flex items-center justify-center"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onDeleteAppointment(apt.id)}
                      className="p-2 text-rose-600 hover:bg-rose-50 rounded-xl min-h-[44px] min-w-[44px] flex items-center justify-center"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <AppointmentModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingAppointment(null);
        }}
        onSave={handleModalSave}
        initialData={editingAppointment}
      />
    </div>
  );
};
