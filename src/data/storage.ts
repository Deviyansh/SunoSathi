import {
  MedicineReminder,
  Appointment,
  MessageDemo,
  TrustedContact,
  UserPreferences,
  ActivityEvent,
} from '../types';
import {
  initialPreferences,
  initialReminders,
  initialAppointments,
  initialMessages,
  initialContacts,
  initialActivityEvents,
} from './initialData';

const KEYS = {
  PREFS: 'sunosathi_preferences',
  REMINDERS: 'sunosathi_reminders',
  APPOINTMENTS: 'sunosathi_appointments',
  MESSAGES: 'sunosathi_messages',
  CONTACTS: 'sunosathi_contacts',
  ACTIVITY: 'sunosathi_activity',
};

export const getStoredPreferences = (): UserPreferences => {
  try {
    const raw = localStorage.getItem(KEYS.PREFS);
    return raw ? JSON.parse(raw) : initialPreferences;
  } catch {
    return initialPreferences;
  }
};

export const saveStoredPreferences = (prefs: UserPreferences): void => {
  try {
    localStorage.setItem(KEYS.PREFS, JSON.stringify(prefs));
  } catch (err) {
    console.error('Failed to save preferences to localStorage', err);
  }
};

export const getStoredReminders = (): MedicineReminder[] => {
  try {
    const raw = localStorage.getItem(KEYS.REMINDERS);
    return raw ? JSON.parse(raw) : initialReminders;
  } catch {
    return initialReminders;
  }
};

export const saveStoredReminders = (reminders: MedicineReminder[]): void => {
  try {
    localStorage.setItem(KEYS.REMINDERS, JSON.stringify(reminders));
  } catch (err) {
    console.error('Failed to save reminders to localStorage', err);
  }
};

export const getStoredAppointments = (): Appointment[] => {
  try {
    const raw = localStorage.getItem(KEYS.APPOINTMENTS);
    return raw ? JSON.parse(raw) : initialAppointments;
  } catch {
    return initialAppointments;
  }
};

export const saveStoredAppointments = (appointments: Appointment[]): void => {
  try {
    localStorage.setItem(KEYS.APPOINTMENTS, JSON.stringify(appointments));
  } catch (err) {
    console.error('Failed to save appointments to localStorage', err);
  }
};

export const getStoredMessages = (): MessageDemo[] => {
  try {
    const raw = localStorage.getItem(KEYS.MESSAGES);
    return raw ? JSON.parse(raw) : initialMessages;
  } catch {
    return initialMessages;
  }
};

export const saveStoredMessages = (messages: MessageDemo[]): void => {
  try {
    localStorage.setItem(KEYS.MESSAGES, JSON.stringify(messages));
  } catch (err) {
    console.error('Failed to save messages to localStorage', err);
  }
};

export const getStoredContacts = (): TrustedContact[] => {
  try {
    const raw = localStorage.getItem(KEYS.CONTACTS);
    return raw ? JSON.parse(raw) : initialContacts;
  } catch {
    return initialContacts;
  }
};

export const saveStoredContacts = (contacts: TrustedContact[]): void => {
  try {
    localStorage.setItem(KEYS.CONTACTS, JSON.stringify(contacts));
  } catch (err) {
    console.error('Failed to save contacts to localStorage', err);
  }
};

export const getStoredActivityEvents = (): ActivityEvent[] => {
  try {
    const raw = localStorage.getItem(KEYS.ACTIVITY);
    return raw ? JSON.parse(raw) : initialActivityEvents;
  } catch {
    return initialActivityEvents;
  }
};

export const logActivityEvent = (
  eventType: ActivityEvent['eventType'],
  displaySummary: string,
  outcome: ActivityEvent['outcome'] = 'success'
): void => {
  try {
    const current = getStoredActivityEvents();
    const newEvent: ActivityEvent = {
      id: 'act-' + Date.now(),
      eventType,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      outcome,
      displaySummary,
    };
    const updated = [newEvent, ...current].slice(0, 30); // keep last 30
    localStorage.setItem(KEYS.ACTIVITY, JSON.stringify(updated));
  } catch (err) {
    console.error('Failed to log activity event', err);
  }
};

export const clearStoredActivityEvents = (): void => {
  try {
    localStorage.setItem(KEYS.ACTIVITY, JSON.stringify([]));
  } catch (err) {
    console.error('Failed to clear activity', err);
  }
};

export const resetAllDataToDefault = (): void => {
  try {
    localStorage.setItem(KEYS.PREFS, JSON.stringify(initialPreferences));
    localStorage.setItem(KEYS.REMINDERS, JSON.stringify(initialReminders));
    localStorage.setItem(KEYS.APPOINTMENTS, JSON.stringify(initialAppointments));
    localStorage.setItem(KEYS.MESSAGES, JSON.stringify(initialMessages));
    localStorage.setItem(KEYS.CONTACTS, JSON.stringify(initialContacts));
    localStorage.setItem(KEYS.ACTIVITY, JSON.stringify(initialActivityEvents));
  } catch (err) {
    console.error('Failed to reset data', err);
  }
};
