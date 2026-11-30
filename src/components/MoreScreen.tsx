import React, { useState } from 'react';
import { MessageReader } from '../features/messages/MessageReader';
import { EmergencyContacts } from '../features/emergency/EmergencyContacts';
import { DailyAssistant } from '../features/assistant/DailyAssistant';
import {
  MessageDemo,
  TrustedContact,
  ActivityEvent,
  UserPreferences,
} from '../types';
import {
  MessageSquare,
  PhoneCall,
  Sun,
  Settings,
  HeartHandshake,
} from 'lucide-react';

interface MoreScreenProps {
  messages: MessageDemo[];
  onMarkMessageRead: (id: string) => void;
  contacts: TrustedContact[];
  onAddContact: (contact: Partial<TrustedContact>) => void;
  onUpdateContact: (id: string, updates: Partial<TrustedContact>) => void;
  onDeleteContact: (id: string) => void;
  onOpenSettings: () => void;
}

type SubSection = 'messages' | 'contacts' | 'assistant';

export const MoreScreen: React.FC<MoreScreenProps> = ({
  messages,
  onMarkMessageRead,
  contacts,
  onAddContact,
  onUpdateContact,
  onDeleteContact,
  onOpenSettings,
}) => {
  const [activeSub, setActiveSub] = useState<SubSection>('messages');

  return (
    <div className="space-y-6">
      {/* Sub-navigation pills */}
      <div className="bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-1">
        <button
          onClick={() => setActiveSub('messages')}
          className={`flex-1 py-2.5 px-3 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-all min-h-[46px] ${
            activeSub === 'messages'
              ? 'bg-sathiblue-700 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <MessageSquare className="w-4 h-4" />
          <span>संदेश</span>
        </button>

        <button
          onClick={() => setActiveSub('contacts')}
          className={`flex-1 py-2.5 px-3 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-all min-h-[46px] ${
            activeSub === 'contacts'
              ? 'bg-rose-600 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <PhoneCall className="w-4 h-4" />
          <span>मदद व संपर्क</span>
        </button>

        <button
          onClick={() => setActiveSub('assistant')}
          className={`flex-1 py-2.5 px-3 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-all min-h-[46px] ${
            activeSub === 'assistant'
              ? 'bg-sathiblue-700 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Sun className="w-4 h-4" />
          <span>दैनिक साथी</span>
        </button>
      </div>

      {/* Render sub-feature */}
      {activeSub === 'messages' && (
        <MessageReader messages={messages} onMarkAsRead={onMarkMessageRead} />
      )}

      {activeSub === 'contacts' && (
        <EmergencyContacts
          contacts={contacts}
          onAddContact={onAddContact}
          onUpdateContact={onUpdateContact}
          onDeleteContact={onDeleteContact}
        />
      )}

      {activeSub === 'assistant' && <DailyAssistant />}
    </div>
  );
};
