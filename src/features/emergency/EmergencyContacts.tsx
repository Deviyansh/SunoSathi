import React, { useState } from 'react';
import { TrustedContact } from '../../types';
import { SOSModal } from './SOSModal';
import { useLanguage } from '../../i18n/LanguageContext';
import { useVoice } from '../../voice/VoiceContext';
import {
  PhoneCall,
  UserPlus,
  ShieldAlert,
  AlertTriangle,
  Edit,
  Trash2,
  Phone,
  HeartHandshake,
  X,
  Check,
} from 'lucide-react';

interface EmergencyContactsProps {
  contacts: TrustedContact[];
  onAddContact: (contact: Partial<TrustedContact>) => void;
  onUpdateContact: (id: string, updates: Partial<TrustedContact>) => void;
  onDeleteContact: (id: string) => void;
}

export const EmergencyContacts: React.FC<EmergencyContactsProps> = ({
  contacts,
  onAddContact,
  onUpdateContact,
  onDeleteContact,
}) => {
  const { t, language } = useLanguage();
  const { openVoiceModal } = useVoice();

  const [isSOSOpen, setIsSOSOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingContact, setEditingContact] = useState<TrustedContact | null>(null);

  // Form states
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [relationship, setRelationship] = useState('');
  const [isEmergencyContact, setIsEmergencyContact] = useState(true);

  const emergencyContacts = contacts.filter((c) => c.isEmergencyContact);
  const primaryContact = emergencyContacts[0] || contacts[0];

  const handleOpenEdit = (c: TrustedContact) => {
    setEditingContact(c);
    setName(c.name);
    setPhone(c.phone);
    setRelationship(c.relationship);
    setIsEmergencyContact(c.isEmergencyContact);
    setIsAddModalOpen(true);
  };

  const handleOpenAdd = () => {
    setEditingContact(null);
    setName('');
    setPhone('');
    setRelationship('परिवार (Family)');
    setIsEmergencyContact(true);
    setIsAddModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;

    if (editingContact) {
      onUpdateContact(editingContact.id, {
        name: name.trim(),
        phone: phone.trim(),
        relationship: relationship.trim(),
        isEmergencyContact,
      });
    } else {
      onAddContact({
        name: name.trim(),
        phone: phone.trim(),
        relationship: relationship.trim(),
        isEmergencyContact,
        avatarColor: 'bg-sathiblue-600',
      });
    }
    setIsAddModalOpen(false);
  };

  const handleCallClick = (contact: TrustedContact) => {
    if (confirm(`क्या आप ${contact.name} (${contact.phone}) को कॉल करना चाहते हैं?`)) {
      window.location.href = `tel:${contact.phone.replace(/\s+/g, '')}`;
    }
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Big Emergency SOS Card */}
      <div className="bg-gradient-to-r from-rose-600 to-red-700 text-white rounded-3xl p-6 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4 text-center sm:text-left">
          <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-9 h-9 text-white animate-bounce" />
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-black">
              आपातकालीन मदद (Emergency SOS)
            </h2>
            <p className="text-sm text-rose-100 mt-0.5">
              तुरंत परिवार के प्राथमिक संपर्क ({primaryContact?.name || 'संपर्क'}) को कॉल करें
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsSOSOpen(true)}
          className="w-full sm:w-auto py-3.5 px-6 rounded-2xl bg-white text-rose-700 hover:bg-rose-50 font-black text-lg shadow-lg flex items-center justify-center gap-2 ring-4 ring-rose-300 transition-all min-h-[56px]"
        >
          <PhoneCall className="w-6 h-6 text-rose-600" />
          <span>SOS कॉल करें</span>
        </button>
      </div>

      {/* Header and Add button */}
      <div className="flex items-center justify-between bg-white p-5 rounded-3xl border border-slate-200 shadow-sm">
        <div>
          <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
            <HeartHandshake className="w-6 h-6 text-sathiblue-700" />
            <span>विश्वसनीय संपर्क सूची (Trusted Contacts)</span>
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            आपके परिवार, रिश्तेदार और डॉक्टर के नंबर
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="py-2.5 px-4 rounded-xl bg-sathiblue-700 hover:bg-sathiblue-800 text-white font-bold text-xs sm:text-sm flex items-center gap-1.5 shadow-sm min-h-[46px]"
        >
          <UserPlus className="w-4 h-4" />
          <span>नया संपर्क जोड़ें</span>
        </button>
      </div>

      {/* List of contacts */}
      <div className="grid grid-cols-1 gap-3">
        {contacts.map((contact) => (
          <div
            key={contact.id}
            className="p-5 rounded-3xl border-2 border-slate-200 bg-white hover:border-sathiblue-300 transition-all shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3.5">
              <div
                className={`w-12 h-12 rounded-2xl text-white font-black text-lg flex items-center justify-center shrink-0 shadow-sm ${
                  contact.avatarColor || 'bg-sathiblue-600'
                }`}
              >
                {contact.name.charAt(0)}
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h4 className="text-lg font-black text-slate-900">{contact.name}</h4>
                  {contact.isEmergencyContact && (
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 border border-rose-300">
                      Emergency SOS
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-500 font-semibold">{contact.relationship}</p>
                <p className="text-base font-bold text-sathiblue-900 mt-0.5">{contact.phone}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 self-end sm:self-center">
              <button
                onClick={() => handleCallClick(contact)}
                className="py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs sm:text-sm flex items-center gap-2 shadow-sm min-h-[46px]"
              >
                <Phone className="w-4 h-4" />
                <span>कॉल करें</span>
              </button>

              <button
                onClick={() => handleOpenEdit(contact)}
                className="p-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 min-h-[44px] min-w-[44px] flex items-center justify-center"
                title="एडिट करें"
              >
                <Edit className="w-4 h-4" />
              </button>

              <button
                onClick={() => onDeleteContact(contact.id)}
                className="p-2.5 rounded-xl border border-slate-200 text-rose-600 hover:bg-rose-50 min-h-[44px] min-w-[44px] flex items-center justify-center"
                title="हटाएं"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* SOS Modal */}
      <SOSModal
        isOpen={isSOSOpen}
        onClose={() => setIsSOSOpen(false)}
        primaryContact={primaryContact}
      />

      {/* Add / Edit Contact Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden border border-slate-200">
            <div className="px-5 py-4 bg-sathiblue-800 text-white flex items-center justify-between">
              <h3 className="font-bold text-lg">
                {editingContact ? 'संपर्क बदलें' : 'नया विश्वसनीय संपर्क जोड़ें'}
              </h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 rounded-full text-white/80 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-5 space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">
                  नाम (Name) *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="उदा. बेटी प्रिया, बेटा राहुल"
                  className="w-full p-3 rounded-xl border border-slate-300 text-base focus:ring-2 focus:ring-sathiblue-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">
                  फोन नंबर (Phone Number) *
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full p-3 rounded-xl border border-slate-300 text-base focus:ring-2 focus:ring-sathiblue-500 focus:outline-none font-bold"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">
                  संबंध (Relationship)
                </label>
                <input
                  type="text"
                  value={relationship}
                  onChange={(e) => setRelationship(e.target.value)}
                  placeholder="उदा. बेटी, बेटा, पड़ोसी, डॉक्टर"
                  className="w-full p-3 rounded-xl border border-slate-300 text-base focus:ring-2 focus:ring-sathiblue-500 focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="emergency-checkbox"
                  checked={isEmergencyContact}
                  onChange={(e) => setIsEmergencyContact(e.target.checked)}
                  className="w-5 h-5 text-sathiblue-600 rounded"
                />
                <label htmlFor="emergency-checkbox" className="text-sm font-bold text-slate-800">
                  आपातकालीन संपर्क बनाएं (Include in SOS alert)
                </label>
              </div>

              <div className="pt-3 border-t border-slate-200 flex gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="flex-1 py-3 px-4 rounded-xl border border-slate-300 text-slate-700 font-bold text-sm min-h-[48px]"
                >
                  रद्द करें
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 px-4 rounded-xl bg-sathiblue-700 hover:bg-sathiblue-800 text-white font-extrabold text-sm min-h-[48px] shadow-md"
                >
                  सुरक्षित करें
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
