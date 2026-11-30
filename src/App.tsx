import React, { useState, useEffect } from 'react';
import {
  MedicineReminder,
  Appointment,
  MessageDemo,
  TrustedContact,
  UserPreferences,
  ActivityEvent,
  TextScale,
} from './types';
import {
  getStoredPreferences,
  saveStoredPreferences,
  getStoredReminders,
  saveStoredReminders,
  getStoredAppointments,
  saveStoredAppointments,
  getStoredMessages,
  saveStoredMessages,
  getStoredContacts,
  saveStoredContacts,
  getStoredActivityEvents,
  clearStoredActivityEvents,
  resetAllDataToDefault,
  logActivityEvent,
} from './data/storage';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import { VoiceProvider } from './voice/VoiceContext';
import { Header } from './components/Header';
import { BottomNav, TabType } from './components/BottomNav';
import { HomeScreen } from './components/HomeScreen';
import { ReminderList } from './features/reminders/ReminderList';
import { AppointmentList } from './features/appointments/AppointmentList';
import { MoreScreen } from './components/MoreScreen';
import { VoiceModal } from './components/VoiceModal';
import { OnboardingModal } from './components/OnboardingModal';
import { SettingsModal } from './features/settings/SettingsModal';
import { AlarmBanner } from './features/reminders/AlarmBanner';
import { DemoScenariosBar } from './components/DemoScenariosBar';

export const AppContent: React.FC = () => {
  const { language, setLanguage } = useLanguage();

  // Storage states
  const [preferences, setPreferences] = useState<UserPreferences>(getStoredPreferences);
  const [reminders, setReminders] = useState<MedicineReminder[]>(getStoredReminders);
  const [appointments, setAppointments] = useState<Appointment[]>(getStoredAppointments);
  const [messages, setMessages] = useState<MessageDemo[]>(getStoredMessages);
  const [contacts, setContacts] = useState<TrustedContact[]>(getStoredContacts);
  const [activityEvents, setActivityEvents] = useState<ActivityEvent[]>(getStoredActivityEvents);

  // Navigation & Modals
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(!preferences.onboardingCompleted);
  const [activeAlarmReminder, setActiveAlarmReminder] = useState<MedicineReminder | null>(null);

  // Sync to localStorage
  useEffect(() => {
    saveStoredPreferences(preferences);
  }, [preferences]);

  useEffect(() => {
    saveStoredReminders(reminders);
  }, [reminders]);

  useEffect(() => {
    saveStoredAppointments(appointments);
  }, [appointments]);

  useEffect(() => {
    saveStoredMessages(messages);
  }, [messages]);

  useEffect(() => {
    saveStoredContacts(contacts);
  }, [contacts]);

  // Update preferences helper
  const handleUpdatePreferences = (updates: Partial<UserPreferences>) => {
    setPreferences((prev) => ({ ...prev, ...updates }));
  };

  // Medicine Reminders Handlers
  const handleAddReminder = (data: Partial<MedicineReminder>) => {
    const newRem: MedicineReminder = {
      id: 'rem-' + Date.now(),
      label: data.label || 'दवा (Medicine)',
      dosageNote: data.dosageNote,
      time: data.time || '09:00',
      displayTime: data.displayTime || data.time,
      recurrence: data.recurrence || 'daily',
      startDate: data.startDate || new Date().toISOString().split('T')[0],
      status: 'active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setReminders((prev) => [newRem, ...prev]);
    logActivityEvent('reminder_created', `दवा जोड़ी गई: ${newRem.label}`);
    setActivityEvents(getStoredActivityEvents());
  };

  const handleUpdateReminder = (id: string, updates: Partial<MedicineReminder>) => {
    setReminders((prev) =>
      prev.map((r) => (r.id === id ? { ...r, ...updates, updatedAt: new Date().toISOString() } : r))
    );
    if (updates.status === 'taken') {
      logActivityEvent('reminder_taken', `दवा ली गई: ${reminders.find((r) => r.id === id)?.label}`);
    }
    setActivityEvents(getStoredActivityEvents());
  };

  const handleDeleteReminder = (id: string) => {
    const target = reminders.find((r) => r.id === id);
    if (confirm(`क्या आप ${target?.label || 'यह दवा'} हटाना चाहते हैं?`)) {
      setReminders((prev) => prev.filter((r) => r.id !== id));
      logActivityEvent('reminder_deleted', `दवा हटाई गई: ${target?.label}`);
      setActivityEvents(getStoredActivityEvents());
    }
  };

  // Appointments Handlers
  const handleAddAppointment = (data: Partial<Appointment>) => {
    const newApt: Appointment = {
      id: 'apt-' + Date.now(),
      doctorName: data.doctorName || 'Dr. Sharma',
      date: data.date || new Date().toISOString().split('T')[0],
      time: data.time || '11:00',
      purpose: data.purpose || 'नियमित स्वास्थ्य परामर्श',
      notes: data.notes,
      status: 'upcoming',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setAppointments((prev) => [newApt, ...prev]);
    logActivityEvent('appointment_created', `अपॉइंटमेंट जोड़ा गया: ${newApt.doctorName}`);
    setActivityEvents(getStoredActivityEvents());
  };

  const handleUpdateAppointment = (id: string, updates: Partial<Appointment>) => {
    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, ...updates, updatedAt: new Date().toISOString() } : a))
    );
  };

  const handleDeleteAppointment = (id: string) => {
    const target = appointments.find((a) => a.id === id);
    if (confirm(`क्या आप ${target?.doctorName} का अपॉइंटमेंट हटाना चाहते हैं?`)) {
      setAppointments((prev) => prev.filter((a) => a.id !== id));
      logActivityEvent('appointment_cancelled', `अपॉइंटमेंट हटाया गया: ${target?.doctorName}`);
      setActivityEvents(getStoredActivityEvents());
    }
  };

  // Messages Handlers
  const handleMarkMessageRead = (id: string) => {
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, readStatus: 'read' as const } : m))
    );
  };

  // Contacts Handlers
  const handleAddContact = (contact: Partial<TrustedContact>) => {
    const newCon: TrustedContact = {
      id: 'con-' + Date.now(),
      name: contact.name || 'संपर्क',
      phone: contact.phone || '',
      relationship: contact.relationship || 'परिवार',
      isEmergencyContact: contact.isEmergencyContact ?? false,
      avatarColor: 'bg-sathiblue-600',
    };
    setContacts((prev) => [...prev, newCon]);
  };

  const handleUpdateContact = (id: string, updates: Partial<TrustedContact>) => {
    setContacts((prev) => prev.map((c) => (c.id === id ? { ...c, ...updates } : c)));
  };

  const handleDeleteContact = (id: string) => {
    setContacts((prev) => prev.filter((c) => c.id !== id));
  };

  // Alarm simulation trigger for evaluators/users
  const handleTriggerAlarmTest = () => {
    const target = reminders[0] || {
      id: 'test-alarm',
      label: 'BP की दवा (Telmisartan)',
      dosageNote: '1 गोली नाश्ते के बाद गुनगुने पानी से',
      time: '09:00',
      displayTime: 'सुबह 09:00 बजे',
      recurrence: 'daily',
      startDate: new Date().toISOString().split('T')[0],
      status: 'active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setActiveAlarmReminder(target as MedicineReminder);
  };

  // Reset all data
  const handleResetData = () => {
    if (confirm('क्या आप सभी डेटा को डिफ़ॉल्ट पर रीसेट करना चाहते हैं?')) {
      resetAllDataToDefault();
      setPreferences(getStoredPreferences());
      setReminders(getStoredReminders());
      setAppointments(getStoredAppointments());
      setMessages(getStoredMessages());
      setContacts(getStoredContacts());
      setActivityEvents(getStoredActivityEvents());
      setIsSettingsOpen(false);
    }
  };

  // Export JSON Schedule
  const handleExportData = () => {
    const exportObject = {
      app: 'SunoSathi',
      exportedAt: new Date().toISOString(),
      reminders,
      appointments,
      contacts,
    };
    const blob = new Blob([JSON.stringify(exportObject, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `SunoSathi-Schedule-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Activity clear
  const handleClearHistory = () => {
    clearStoredActivityEvents();
    setActivityEvents([]);
  };

  // Voice Callbacks
  const handleVoiceReminderSaved = (payload: any) => {
    handleAddReminder(payload);
    setActiveTab('reminders');
  };

  const handleVoiceAppointmentSaved = (payload: any) => {
    handleAddAppointment(payload);
    setActiveTab('appointments');
  };

  const handleVoiceEmergencyTriggered = (contactName: string) => {
    setActiveTab('more');
  };

  const handleVoiceMessageReadRequested = (sender: string) => {
    setActiveTab('more');
  };

  const handleVoiceMedicineMarkedTaken = () => {
    const nextRem = reminders.find((r) => r.status === 'active' || r.status === 'missed');
    if (nextRem) {
      handleUpdateReminder(nextRem.id, { status: 'taken', lastTakenAt: new Date().toISOString() });
    }
  };

  // Determine text scale CSS class
  const textScaleClass =
    preferences.textScale === 'extra-large'
      ? 'text-lg sm:text-xl'
      : preferences.textScale === 'large'
      ? 'text-base sm:text-lg'
      : 'text-sm sm:text-base';

  return (
    <VoiceProvider
      onReminderSaved={handleVoiceReminderSaved}
      onAppointmentSaved={handleVoiceAppointmentSaved}
      onEmergencyTriggered={handleVoiceEmergencyTriggered}
      onMessageReadRequested={handleVoiceMessageReadRequested}
      onMedicineMarkedTaken={handleVoiceMedicineMarkedTaken}
    >
      <div
        className={`min-h-screen flex flex-col transition-colors ${
          preferences.highContrast
            ? 'bg-black text-white high-contrast'
            : 'bg-slate-50 text-slate-900'
        } ${textScaleClass}`}
      >
        {/* Evaluator Demo Scenarios Bar */}
        <DemoScenariosBar onTriggerAlarmTest={handleTriggerAlarmTest} />

        {/* Global Header */}
        <Header
          textScale={preferences.textScale}
          setTextScale={(scale) => handleUpdatePreferences({ textScale: scale })}
          highContrast={preferences.highContrast}
          setHighContrast={(val) => handleUpdatePreferences({ highContrast: val })}
          speechEnabled={preferences.speechEnabled}
          setSpeechEnabled={(val) => handleUpdatePreferences({ speechEnabled: val })}
          onOpenSettings={() => setIsSettingsOpen(true)}
        />

        {/* Main Application Area */}
        <main className="flex-1 max-w-2xl w-full mx-auto p-4 sm:p-5">
          {activeTab === 'home' && (
            <HomeScreen
              reminders={reminders}
              appointments={appointments}
              messages={messages}
              contacts={contacts}
              onNavigateTab={(tab) => setActiveTab(tab)}
              onMarkTaken={(id) => handleUpdateReminder(id, { status: 'taken', lastTakenAt: new Date().toISOString() })}
            />
          )}

          {activeTab === 'reminders' && (
            <ReminderList
              reminders={reminders}
              onAddReminder={handleAddReminder}
              onUpdateReminder={handleUpdateReminder}
              onDeleteReminder={handleDeleteReminder}
            />
          )}

          {activeTab === 'appointments' && (
            <AppointmentList
              appointments={appointments}
              onAddAppointment={handleAddAppointment}
              onUpdateAppointment={handleUpdateAppointment}
              onDeleteAppointment={handleDeleteAppointment}
            />
          )}

          {activeTab === 'more' && (
            <MoreScreen
              messages={messages}
              onMarkMessageRead={handleMarkMessageRead}
              contacts={contacts}
              onAddContact={handleAddContact}
              onUpdateContact={handleUpdateContact}
              onDeleteContact={handleDeleteContact}
              onOpenSettings={() => setIsSettingsOpen(true)}
            />
          )}
        </main>

        {/* Bottom Navigation */}
        <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* Interactive Voice Shell Modal */}
        <VoiceModal />

        {/* Onboarding Tour Modal */}
        <OnboardingModal
          isOpen={isOnboardingOpen}
          onComplete={() => {
            setIsOnboardingOpen(false);
            handleUpdatePreferences({ onboardingCompleted: true });
          }}
        />

        {/* Settings Modal */}
        <SettingsModal
          isOpen={isSettingsOpen}
          onClose={() => setIsSettingsOpen(false)}
          preferences={preferences}
          onUpdatePreferences={handleUpdatePreferences}
          activityEvents={activityEvents}
          onClearHistory={handleClearHistory}
          onResetData={handleResetData}
          onExportData={handleExportData}
        />

        {/* Medicine Alarm In-App Notification Banner */}
        <AlarmBanner
          reminder={activeAlarmReminder}
          onDismiss={() => setActiveAlarmReminder(null)}
          onMarkTaken={(id) => {
            handleUpdateReminder(id, { status: 'taken', lastTakenAt: new Date().toISOString() });
            setActiveAlarmReminder(null);
          }}
          onSnooze={(id) => {
            setActiveAlarmReminder(null);
          }}
        />
      </div>
    </VoiceProvider>
  );
};

export const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
};

export default App;
