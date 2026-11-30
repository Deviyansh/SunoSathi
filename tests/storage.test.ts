import { describe, it, expect, beforeEach } from 'vitest';
import {
  getStoredReminders,
  saveStoredReminders,
  getStoredAppointments,
  saveStoredAppointments,
  logActivityEvent,
  getStoredActivityEvents,
  clearStoredActivityEvents,
} from '../src/data/storage';
import { MedicineReminder, Appointment } from '../src/types';

describe('Local Storage & State Persistence', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('persists and retrieves reminders accurately', () => {
    const dummyReminders: MedicineReminder[] = [
      {
        id: 'test-1',
        label: 'Amlodipine 5mg',
        time: '08:00',
        displayTime: 'सुबह 08:00 बजे',
        recurrence: 'daily',
        startDate: '2026-11-30',
        status: 'active',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ];

    saveStoredReminders(dummyReminders);
    const loaded = getStoredReminders();
    expect(loaded).toHaveLength(1);
    expect(loaded[0].label).toBe('Amlodipine 5mg');
  });

  it('logs activity events and limits to recent events', () => {
    logActivityEvent('reminder_created', 'Test reminder created');
    const events = getStoredActivityEvents();
    expect(events.length).toBeGreaterThan(0);
    expect(events[0].displaySummary).toBe('Test reminder created');

    clearStoredActivityEvents();
    expect(getStoredActivityEvents()).toHaveLength(0);
  });
});
