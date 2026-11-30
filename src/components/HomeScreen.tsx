import React from 'react';
import { MedicineReminder, Appointment, MessageDemo, TrustedContact } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { useVoice } from '../voice/VoiceContext';
import { TabType } from './BottomNav';
import {
  Mic,
  Pill,
  Calendar,
  MessageSquare,
  PhoneCall,
  Clock,
  CheckCircle2,
  ChevronRight,
  ShieldAlert,
  Sun,
  Heart,
  Volume2,
} from 'lucide-react';

interface HomeScreenProps {
  reminders: MedicineReminder[];
  appointments: Appointment[];
  messages: MessageDemo[];
  contacts: TrustedContact[];
  onNavigateTab: (tab: TabType) => void;
  onMarkTaken: (id: string) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  reminders,
  appointments,
  messages,
  contacts,
  onNavigateTab,
  onMarkTaken,
}) => {
  const { t, language } = useLanguage();
  const { openVoiceModal } = useVoice();

  // Find next upcoming active reminder
  const nextReminder = reminders.find((r) => r.status === 'active' || r.status === 'missed');
  // Find next upcoming appointment
  const nextAppointment = appointments.find((a) => a.status === 'upcoming');
  // Unread messages count
  const unreadCount = messages.filter((m) => m.readStatus === 'unread').length;

  return (
    <div className="space-y-6 pb-24">
      {/* 1. Senior Warm Greeting Banner */}
      <div className="bg-gradient-to-br from-white to-blue-50/60 p-6 rounded-3xl border border-blue-100 shadow-sm relative overflow-hidden">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">🙏</span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                {t('greeting')}
              </h2>
            </div>
            <p className="text-base sm:text-lg font-bold text-sathiblue-800 mt-1">
              {t('greetingSub')}
            </p>
            <p className="text-xs sm:text-sm text-slate-500 mt-2 bg-white/80 py-1.5 px-3 rounded-xl border border-slate-200 inline-block">
              {t('greetingPrompt')}
            </p>
          </div>
        </div>
      </div>

      {/* 2. Centre: The Largest Element is the Voice Microphone Control (Section 4 Rule 2) */}
      <div className="flex flex-col items-center justify-center p-6 bg-white rounded-3xl border-2 border-slate-200/90 shadow-senior-card text-center space-y-4">
        <div className="relative">
          {/* Subtle pulse wave */}
          <div className="absolute inset-0 rounded-full bg-sathiblue-400/20 animate-ping duration-1000" />

          {/* Master Mic Button */}
          <button
            onClick={() => openVoiceModal()}
            aria-label="बोलने के लिए माइक दबाएं (Tap to speak)"
            className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-gradient-to-b from-sathiblue-600 via-sathiblue-700 to-sathiblue-800 hover:from-sathiblue-700 hover:to-sathiblue-900 text-white flex flex-col items-center justify-center shadow-senior-active transform active:scale-95 transition-all ring-8 ring-blue-100 focus:outline-none"
          >
            <Mic className="w-12 h-12 sm:w-14 sm:h-14" />
          </button>
        </div>

        <div>
          <h3 className="text-xl sm:text-2xl font-black text-slate-900">
            {t('tapToSpeak')}
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            अपनी मातृभाषा (हिन्दी, English या Hinglish) में बोलें
          </p>
        </div>

        {/* Quick voice suggestions */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 pt-1">
          {[
            'BP की दवा याद दिलाना',
            'डॉक्टर का अपॉइंटमेंट',
            'मैसेज पढ़कर सुनाओ',
            'आज का मौसम',
          ].map((phrase, idx) => (
            <button
              key={idx}
              onClick={() => openVoiceModal(phrase)}
              className="text-xs font-semibold px-3 py-1.5 rounded-full bg-slate-100 hover:bg-sathiblue-100 text-slate-700 hover:text-sathiblue-900 border border-slate-200 transition-all min-h-[36px]"
            >
              "{phrase}"
            </button>
          ))}
        </div>
      </div>

      {/* 3. Today's Focus Schedule: Next Medicine & Next Appointment */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-lg sm:text-xl font-black text-slate-900 flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-sathiblue-700" />
            <span>{t('todaySchedule')}</span>
          </h3>
          <button
            onClick={() => onNavigateTab('reminders')}
            className="text-xs font-bold text-sathiblue-700 hover:underline flex items-center gap-0.5 min-h-[36px] px-2"
          >
            <span>सभी देखें</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {/* Next Medicine Card */}
          <div className="p-5 rounded-3xl bg-white border-2 border-slate-200 shadow-sm space-y-3 flex flex-col justify-between">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-200 text-sathiblue-700 flex items-center justify-center shrink-0">
                  <Pill className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-sathiblue-700">
                    {t('nextReminder')}
                  </span>
                  {nextReminder ? (
                    <>
                      <h4 className="text-lg font-black text-slate-900 mt-0.5">
                        {nextReminder.label}
                      </h4>
                      <p className="text-xs font-semibold text-slate-600 mt-0.5">
                        {nextReminder.dosageNote || 'समय पर दवा लें'}
                      </p>
                    </>
                  ) : (
                    <h4 className="text-base font-bold text-emerald-700 mt-1">
                      आज की सभी दवाइयां पूरी हो चुकी हैं!
                    </h4>
                  )}
                </div>
              </div>

              {nextReminder && (
                <div className="text-right">
                  <span className="text-base font-black text-sathiblue-900 bg-blue-50 px-2.5 py-1 rounded-xl border border-blue-200 block">
                    {nextReminder.displayTime || nextReminder.time}
                  </span>
                </div>
              )}
            </div>

            {nextReminder ? (
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs text-slate-500 font-medium">
                  स्थिति: {nextReminder.status === 'taken' ? 'ले ली गई' : 'बाकी है'}
                </span>
                <button
                  onClick={() => onMarkTaken(nextReminder.id)}
                  className="py-2 px-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm min-h-[40px]"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{t('markTaken')}</span>
                </button>
              </div>
            ) : (
              <button
                onClick={() => onNavigateTab('reminders')}
                className="w-full py-2 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs"
              >
                दवा सूची देखें
              </button>
            )}
          </div>

          {/* Next Appointment Card */}
          <div className="p-5 rounded-3xl bg-white border-2 border-slate-200 shadow-sm space-y-3 flex flex-col justify-between">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-200 text-indigo-700 flex items-center justify-center shrink-0">
                  <Calendar className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-indigo-700">
                    {t('nextAppointment')}
                  </span>
                  {nextAppointment ? (
                    <>
                      <h4 className="text-lg font-black text-slate-900 mt-0.5">
                        {nextAppointment.doctorName}
                      </h4>
                      <p className="text-xs font-semibold text-slate-600 mt-0.5">
                        {nextAppointment.purpose}
                      </p>
                    </>
                  ) : (
                    <h4 className="text-base font-bold text-slate-500 mt-1">
                      {t('noAppointmentsUpcoming')}
                    </h4>
                  )}
                </div>
              </div>

              {nextAppointment && (
                <div className="text-right">
                  <span className="text-sm font-black text-indigo-950 bg-indigo-50 px-2.5 py-1 rounded-xl border border-indigo-200 block">
                    {nextAppointment.date}
                  </span>
                  <span className="text-xs text-slate-500 mt-0.5 block">
                    {nextAppointment.time}
                  </span>
                </div>
              )}
            </div>

            <button
              onClick={() => onNavigateTab('appointments')}
              className="w-full py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-800 font-bold text-xs flex items-center justify-center gap-1 min-h-[40px]"
            >
              <span>अपॉइंटमेंट विवरण देखें</span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>
          </div>
        </div>
      </div>

      {/* 4. Quick Action Modules: Messages & Emergency Help */}
      <div className="grid grid-cols-2 gap-3.5">
        <button
          onClick={() => onNavigateTab('more')}
          className="p-5 rounded-3xl bg-white border-2 border-slate-200 hover:border-sathiblue-400 text-left transition-all shadow-sm space-y-2 min-h-[110px]"
        >
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center">
              <MessageSquare className="w-5 h-5" />
            </div>
            {unreadCount > 0 && (
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-rose-500 text-white">
                {unreadCount} नए
              </span>
            )}
          </div>
          <div>
            <h4 className="font-bold text-base text-slate-900">संदेश पाठक</h4>
            <p className="text-xs text-slate-500 mt-0.5">पारिवारिक संदेश सुनें</p>
          </div>
        </button>

        <button
          onClick={() => onNavigateTab('more')}
          className="p-5 rounded-3xl bg-rose-50/70 border-2 border-rose-200 hover:border-rose-400 text-left transition-all shadow-sm space-y-2 min-h-[110px]"
        >
          <div className="w-10 h-10 rounded-2xl bg-rose-600 text-white flex items-center justify-center">
            <PhoneCall className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-base text-rose-950">आपातकालीन मदद</h4>
            <p className="text-xs text-rose-800 mt-0.5">विश्वसनीय संपर्कों को कॉल</p>
          </div>
        </button>
      </div>
    </div>
  );
};
