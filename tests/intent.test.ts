import { describe, it, expect } from 'vitest';
import { IntentEngine } from '../src/voice/IntentEngine';

describe('IntentEngine - Blueprint Voice Tests', () => {
  it('extracts Hindi medicine reminder correctly: "Mujhe roz subah 8 baje dawa yaad dilana"', () => {
    const result = IntentEngine.analyze('Mujhe roz subah 8 baje dawa yaad dilana');
    expect(result.intent).toBe('create_reminder');
    expect(result.slots.time).toBe('08:00');
    expect(result.slots.recurrence).toBe('daily');
    expect(result.confirmationReady).toBeDefined();
  });

  it('extracts Hinglish reminder: "Meri medicine ka reminder 8 PM set kar do"', () => {
    const result = IntentEngine.analyze('Meri medicine ka reminder 8 PM set kar do');
    expect(result.intent).toBe('create_reminder');
    expect(result.slots.time).toBe('20:00');
    expect(result.confirmationReady).toBeDefined();
  });

  it('extracts English reminder: "Remind me to take my medicine every evening at eight"', () => {
    const result = IntentEngine.analyze('Remind me to take my medicine every evening at eight');
    expect(result.intent).toBe('create_reminder');
    expect(result.slots.time).toBe('20:00');
    expect(result.confirmationReady).toBeDefined();
  });

  it('asks for missing details when time is missing: "Mujhe dawa yaad dilana"', () => {
    const result = IntentEngine.analyze('Mujhe dawa yaad dilana');
    expect(result.intent).toBe('create_reminder');
    expect(result.clarificationNeeded).toBeDefined();
    expect(result.clarificationNeeded?.field).toBe('time');
  });

  it('handles cancellation: "Rehne do, cancel karo"', () => {
    const result = IntentEngine.analyze('Rehne do, cancel karo');
    expect(result.intent).toBe('cancel');
  });

  it('handles correction: "Nahi, 9 baje nahi, 10 baje"', () => {
    const result = IntentEngine.analyze('Nahi, 9 baje nahi, 10 baje', {
      pendingIntent: 'create_reminder',
      accumulatedSlots: { medicineName: 'BP ki dawa', time: '09:00' },
    });
    expect(result.intent).toBe('correction');
    expect(result.slots.time).toBe('10:00');
  });

  it('extracts appointment: "Friday ko doctor ka appointment yaad dilana"', () => {
    const result = IntentEngine.analyze('Friday ko doctor ka appointment yaad dilana');
    expect(result.intent).toBe('create_appointment');
    expect(result.slots.appointmentDate).toContain('Friday');
  });

  it('extracts message reader: "Mummy ka message padh kar sunao"', () => {
    const result = IntentEngine.analyze('Mummy ka message padh kar sunao');
    expect(result.intent).toBe('read_message');
    expect(result.slots.messageSender).toBe('Mummy');
    expect(result.confirmationReady).toBeDefined();
  });

  it('extracts emergency call: "Help emergency call Priya"', () => {
    const result = IntentEngine.analyze('Help emergency call Priya');
    expect(result.intent).toBe('emergency_call');
    expect(result.slots.contactName).toBe('Priya');
    expect(result.confirmationReady).toBeDefined();
  });
});
