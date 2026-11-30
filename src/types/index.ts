export type SupportedLanguage = 'hi' | 'en' | 'hinglish';

export type TextScale = 'normal' | 'large' | 'extra-large';

export interface UserPreferences {
  preferredLanguage: SupportedLanguage;
  textScale: TextScale;
  highContrast: boolean;
  speechEnabled: boolean;
  speechRate: number; // 0.8 to 1.2
  onboardingCompleted: boolean;
}

export type ReminderStatus = 'active' | 'paused' | 'taken' | 'missed';

export type RecurrenceType = 'daily' | 'twice_daily' | 'thrice_daily' | 'weekly' | 'as_needed';

export interface MedicineReminder {
  id: string;
  label: string; // e.g. "BP ki dawa", "Metformin"
  dosageNote?: string; // e.g. "1 goli khane ke baad"
  time: string; // e.g. "09:00" (24h format for precision)
  displayTime?: string; // formatted "9:00 AM" / "सुबह 9:00 बजे"
  recurrence: RecurrenceType;
  startDate: string; // ISO date string
  status: ReminderStatus;
  lastTakenAt?: string;
  createdAt: string;
  updatedAt: string;
}

export type AppointmentStatus = 'upcoming' | 'completed' | 'cancelled';

export interface Appointment {
  id: string;
  doctorName: string; // e.g. "Dr. Sharma (Cardiologist)"
  date: string; // "YYYY-MM-DD"
  time: string; // "HH:MM"
  purpose: string; // e.g. "Routine heart checkup"
  notes?: string; // e.g. "Bring previous blood reports"
  status: AppointmentStatus;
  createdAt: string;
  updatedAt: string;
}

export interface MessageDemo {
  id: string;
  sender: string;
  senderRelation?: string;
  senderAvatar?: string;
  preview: string;
  body: string;
  summary: string;
  timestamp: string;
  isDemo: true;
  readStatus: 'unread' | 'read';
}

export interface TrustedContact {
  id: string;
  name: string;
  phone: string;
  relationship: string;
  isEmergencyContact: boolean;
  avatarColor?: string;
}

export type ActivityEventType =
  | 'voice_request'
  | 'reminder_created'
  | 'reminder_taken'
  | 'reminder_missed'
  | 'reminder_deleted'
  | 'appointment_created'
  | 'appointment_cancelled'
  | 'message_read'
  | 'emergency_call_initiated'
  | 'settings_updated';

export interface ActivityEvent {
  id: string;
  eventType: ActivityEventType;
  timestamp: string;
  outcome: 'success' | 'clarified' | 'cancelled' | 'error';
  displaySummary: string;
}

export type VoiceState =
  | 'idle'
  | 'listening'
  | 'transcribing'
  | 'understanding'
  | 'clarifying'
  | 'awaiting_confirmation'
  | 'executing'
  | 'success'
  | 'error'
  | 'cancelled';

export interface ClarificationSlot {
  field: 'medicine_name' | 'time' | 'recurrence' | 'doctor_name' | 'appointment_date' | 'appointment_time' | 'contact_name';
  questionHi: string;
  questionEn: string;
  questionHinglish: string;
}

export interface ConfirmationData {
  type: 'create_reminder' | 'delete_reminder' | 'create_appointment' | 'cancel_appointment' | 'emergency_call' | 'read_message';
  title: string;
  summaryHi: string;
  summaryEn: string;
  summaryHinglish: string;
  payload: any;
}

export interface VoiceConversationTurn {
  id: string;
  speaker: 'user' | 'assistant';
  text: string;
  timestamp: string;
}
