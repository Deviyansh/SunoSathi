import { MedicineReminder, Appointment, MessageDemo, TrustedContact, UserPreferences, ActivityEvent } from '../types';

export const initialPreferences: UserPreferences = {
  preferredLanguage: 'hi',
  textScale: 'large', // default large for senior accessibility!
  highContrast: false,
  speechEnabled: true,
  speechRate: 0.9, // comfortable gentle pace for seniors
  onboardingCompleted: true,
};

export const initialReminders: MedicineReminder[] = [
  {
    id: 'rem-1',
    label: 'BP की दवा (Telmisartan)',
    dosageNote: '1 गोली नाश्ते के बाद',
    time: '09:00',
    displayTime: 'सुबह 09:00 बजे',
    recurrence: 'daily',
    startDate: new Date().toISOString().split('T')[0],
    status: 'active',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: 'rem-2',
    label: 'शुगर की दवा (Metformin 500mg)',
    dosageNote: '1 गोली दोपहर के खाने के साथ',
    time: '13:30',
    displayTime: 'दोपहर 01:30 बजे',
    recurrence: 'daily',
    startDate: new Date().toISOString().split('T')[0],
    status: 'taken',
    lastTakenAt: new Date(Date.now() - 7200000).toISOString(),
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 7200000).toISOString(),
  },
  {
    id: 'rem-3',
    label: 'कैल्शियम और विटामिन D3',
    dosageNote: '1 गोली रात को दूध के साथ',
    time: '20:30',
    displayTime: 'रात 08:30 बजे',
    recurrence: 'daily',
    startDate: new Date().toISOString().split('T')[0],
    status: 'active',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 86400000).toISOString(),
  }
];

export const initialAppointments: Appointment[] = [
  {
    id: 'apt-1',
    doctorName: 'Dr. R. K. Sharma (हृदय रोग विशेषज्ञ)',
    date: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0], // 2 days later
    time: '11:00',
    purpose: 'नियमित BP व हृदय स्वास्थ्य जांच',
    notes: 'पिछली ब्लड रिपोर्ट और ईसीजी साथ ले जाना है',
    status: 'upcoming',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'apt-2',
    doctorName: 'Dr. Anita Mehta (नेत्र रोग विशेषज्ञ)',
    date: new Date(Date.now() + 86400000 * 6).toISOString().split('T')[0],
    time: '16:30',
    purpose: 'आँखों के चश्मे का नंबर चेक करवाना',
    notes: 'शाम 4:30 बजे अपोलो स्पेक्ट्रा क्लीनिक',
    status: 'upcoming',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
];

export const initialMessages: MessageDemo[] = [
  {
    id: 'msg-1',
    sender: 'बेटी प्रिया',
    senderRelation: 'Daughter',
    senderAvatar: '👧',
    preview: 'पापा, क्या आपने सुबह की BP की दवा ले ली? शाम को 6 बजे मैं कॉल करूंगी...',
    body: 'प्रणाम पापा! आशा है आप और मम्मी ठीक हैं। क्या आपने सुबह 9 बजे वाली BP की दवा ले ली? शाम को 6 बजे मैं काम से फ्री होकर वीडियो कॉल करूंगी। नाश्ते में हल्का खाना लीजिएगा।',
    summary: 'प्रिया ने BP की दवा के बारे में पूछा और शाम 6 बजे वीडियो कॉल करने को कहा है।',
    timestamp: 'आज सुबह 10:15',
    isDemo: true,
    readStatus: 'unread',
  },
  {
    id: 'msg-2',
    sender: 'Dr. Sharma Clinic',
    senderRelation: 'Doctor Clinic',
    senderAvatar: '🩺',
    preview: 'रिमाइंडर: परसों सुबह 11:00 बजे डॉ. शर्मा के साथ आपकी अपॉइंटमेंट है...',
    body: 'आदरणीय शर्मा जी, आपका आगामी परामर्श परसों सुबह 11:00 बजे डॉ. आर.के. शर्मा के साथ निर्धारित है। कृपया खाली पेट सुबह की ब्लड टेस्ट रिपोर्ट साथ लाएं। किसी भी बदलाव के लिए 9876543210 पर संपर्क करें।',
    summary: 'परसों 11 बजे डॉ. शर्मा का अपॉइंटमेंट है। पुरानी ब्लड टेस्ट रिपोर्ट साथ ले जानी है।',
    timestamp: 'कल शाम 04:30',
    isDemo: true,
    readStatus: 'read',
  },
  {
    id: 'msg-3',
    sender: 'SBI बैंक अलर्ट',
    senderRelation: 'Pension Account',
    senderAvatar: '🏦',
    preview: 'आपकी इस महीने की पेंशन राशि सफलतापूर्वक खाते में जमा कर दी गई है...',
    body: 'प्रिय ग्राहक, आपके खाता संख्या XXXX3421 में नवंबर माह की पेंशन राशि रु. 32,500 क्रेडिट कर दी गई है। उपलब्ध शेष राशि रु. 48,230 है। सुरक्षित रहें, कभी किसी को OTP न बताएं।',
    summary: 'इस महीने की पेंशन रु. 32,500 बैंक खाते में आ गई है। बैंक ने OTP शेयर न करने की सलाह दी है।',
    timestamp: '2 दिन पहले',
    isDemo: true,
    readStatus: 'read',
  }
];

export const initialContacts: TrustedContact[] = [
  {
    id: 'con-1',
    name: 'बेटी प्रिया (Priya)',
    phone: '+91 98765 43210',
    relationship: 'बेटी (Daughter)',
    isEmergencyContact: true,
    avatarColor: 'bg-rose-500',
  },
  {
    id: 'con-2',
    name: 'बेटा राहुल (Rahul)',
    phone: '+91 98123 45678',
    relationship: 'बेटा (Son)',
    isEmergencyContact: true,
    avatarColor: 'bg-blue-600',
  },
  {
    id: 'con-3',
    name: 'डॉ. आर. के. शर्मा (Dr. Sharma)',
    phone: '+91 98234 56789',
    relationship: 'पारिवारिक चिकित्सक (Family Doctor)',
    isEmergencyContact: false,
    avatarColor: 'bg-emerald-600',
  },
  {
    id: 'con-4',
    name: 'पड़ोसी अशोक जी (Ashok Ji)',
    phone: '+91 98345 67890',
    relationship: 'पड़ोसी (Neighbor)',
    isEmergencyContact: false,
    avatarColor: 'bg-amber-600',
  }
];

export const initialActivityEvents: ActivityEvent[] = [
  {
    id: 'act-1',
    eventType: 'reminder_taken',
    timestamp: new Date(Date.now() - 7200000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    outcome: 'success',
    displaySummary: 'शुगर की दवा (Metformin) दोपहर 1:30 बजे ली गई दर्ज की गई।',
  },
  {
    id: 'act-2',
    eventType: 'voice_request',
    timestamp: 'आज सुबह 09:05',
    outcome: 'success',
    displaySummary: 'आवाज़ द्वारा पूछा गया: "मेरी अगली दवा कब है?"',
  }
];
