import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LanguageProvider } from '../src/i18n/LanguageContext';
import { VoiceProvider } from '../src/voice/VoiceContext';
import { ReminderCard } from '../src/features/reminders/ReminderCard';
import { MedicineReminder } from '../src/types';

describe('UI Components & Senior Accessibility', () => {
  const dummyReminder: MedicineReminder = {
    id: 'rem-99',
    label: 'BP की दवा (Telmisartan)',
    dosageNote: '1 गोली नाश्ते के बाद',
    time: '09:00',
    displayTime: 'सुबह 09:00 बजे',
    recurrence: 'daily',
    startDate: '2026-11-30',
    status: 'active',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  it('renders ReminderCard with title, time, dosage note, and accessible buttons', () => {
    const onMarkTaken = vi.fn();
    const onMarkMissed = vi.fn();
    const onTogglePause = vi.fn();
    const onEdit = vi.fn();
    const onDelete = vi.fn();

    render(
      <LanguageProvider>
        <ReminderCard
          reminder={dummyReminder}
          onMarkTaken={onMarkTaken}
          onMarkMissed={onMarkMissed}
          onTogglePause={onTogglePause}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      </LanguageProvider>
    );

    expect(screen.getByText('BP की दवा (Telmisartan)')).toBeInTheDocument();
    expect(screen.getByText('सुबह 09:00 बजे')).toBeInTheDocument();
    expect(screen.getByText('1 गोली नाश्ते के बाद')).toBeInTheDocument();

    const markTakenBtn = screen.getByText('दवा ले ली');
    expect(markTakenBtn).toBeInTheDocument();
    fireEvent.click(markTakenBtn);
    expect(onMarkTaken).toHaveBeenCalledWith('rem-99');
  });
});
