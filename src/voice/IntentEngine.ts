// Intent & Slot Extraction Engine for Hindi, Hinglish, and English
import { ClarificationSlot, ConfirmationData } from '../types';

export type DetectedIntent =
  | 'create_reminder'
  | 'create_appointment'
  | 'read_message'
  | 'get_weather'
  | 'get_time'
  | 'emergency_call'
  | 'mark_taken'
  | 'confirm'
  | 'cancel'
  | 'greeting'
  | 'correction'
  | 'unknown';

export interface ExtractedSlots {
  medicineName?: string;
  time?: string; // HH:MM (24h)
  displayTime?: string; // e.g. "सुबह 9:00 बजे" / "9:00 AM"
  recurrence?: 'daily' | 'weekly' | 'as_needed';
  dosageNote?: string;
  doctorName?: string;
  appointmentDate?: string;
  appointmentTime?: string;
  contactName?: string;
  messageSender?: string;
}

export interface IntentAnalysisResult {
  intent: DetectedIntent;
  slots: ExtractedSlots;
  confidence: number;
  clarificationNeeded?: ClarificationSlot;
  confirmationReady?: ConfirmationData;
  directResponse?: {
    textHi: string;
    textEn: string;
    textHinglish: string;
  };
}

export class IntentEngine {
  /**
   * Parse Hindi/Hinglish/English time strings into HH:MM (24h) and display string.
   * If multiple time patterns exist (e.g. correction: "9 baje nahi, 10 baje"),
   * returns the last mentioned time.
   */
  public static extractTime(input: string): { time: string; displayTime: string } | null {
    const text = input.toLowerCase();

    let isPM = false;
    let isAM = false;

    if (text.includes('shaam') || text.includes('raat') || text.includes('pm') || text.includes('dopahar') || text.includes('evening') || text.includes('night')) {
      isPM = true;
    }
    if (text.includes('subah') || text.includes('pratah') || text.includes('am') || text.includes('morning')) {
      isAM = true;
    }

    const numberWords: Record<string, number> = {
      // English
      one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12,
      // Hindi romanized
      ek: 1, do: 2, teen: 3, chaar: 4, char: 4, paanch: 5, panch: 5,
      chhe: 6, saat: 7, aath: 8, ath: 8, nau: 9, no: 9, das: 10,
      gyarah: 11, baarah: 12, barah: 12,
      // Hindi Devanagari
      'एक': 1, 'दो': 2, 'तीन': 3, 'चार': 4, 'पाँच': 5, 'पांच': 5,
      'छह': 6, 'सात': 7, 'आठ': 8, 'नौ': 9, 'दस': 10,
      'ग्यारह': 11, 'बारह': 12
    };

    // Find all digit matches in the sentence
    const digitRegex = /(\d{1,2})(?::(\d{2}))?\s*(am|pm|baje|बजे|o'clock)?/gi;
    let match;
    let lastHour = -1;
    let lastMinute = 0;
    let hasDigitMatch = false;

    while ((match = digitRegex.exec(text)) !== null) {
      hasDigitMatch = true;
      lastHour = parseInt(match[1], 10);
      lastMinute = match[2] ? parseInt(match[2], 10) : 0;
      if (match[3]) {
        const marker = match[3].toLowerCase();
        if (marker === 'pm') isPM = true;
        if (marker === 'am') isAM = true;
      }
    }

    let hour = lastHour;
    let minute = lastMinute;

    if (!hasDigitMatch) {
      // Check word number (e.g. "at eight", "aath baje")
      for (const [word, val] of Object.entries(numberWords)) {
        if (new RegExp(`(?:\\bat\\s+|\\b)${word}(?:\\s*(?:baje|बजे|am|pm|o'clock))?\\b`, 'i').test(text)) {
          hour = val;
          break;
        }
      }
    }

    if (hour === -1) return null;

    // Adjust 12-hour to 24-hour
    if (isPM && hour < 12) {
      if (hour >= 1 && hour <= 11) hour += 12;
    } else if (isAM && hour === 12) {
      hour = 0;
    }

    // Default heuristics if neither AM nor PM explicitly specified:
    if (!isAM && !isPM) {
      if (text.includes('raat') || text.includes('night') || text.includes('evening') || text.includes('dinner')) {
        if (hour < 12) hour += 12;
      } else if (text.includes('dopahar') || text.includes('afternoon') || text.includes('lunch')) {
        if (hour >= 1 && hour <= 5) hour += 12;
      }
    }

    const hh = hour.toString().padStart(2, '0');
    const mm = minute.toString().padStart(2, '0');
    const time = `${hh}:${mm}`;

    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 === 0 ? 12 : hour % 12;
    const periodHindi = hour < 12 ? 'सुबह' : hour < 16 ? 'दोपहर' : hour < 20 ? 'शाम' : 'रात';
    const displayTime = `${periodHindi} ${displayHour}:${minute.toString().padStart(2, '0')} ${ampm}`;

    return { time, displayTime };
  }

  /**
   * Main analysis method
   */
  public static analyze(
    rawText: string,
    existingContext?: {
      pendingIntent?: DetectedIntent;
      accumulatedSlots?: ExtractedSlots;
    }
  ): IntentAnalysisResult {
    const text = rawText.trim().toLowerCase();
    const original = rawText.trim();

    // 1. Check for Cancellation
    if (
      text.includes('cancel') ||
      text.includes('radd') ||
      text.includes('रद्द') ||
      text.includes('rehne do') ||
      text.includes('रहने दो') ||
      text.includes('mat karo') ||
      text.includes('stop') ||
      text === 'no' ||
      text === 'nahi' ||
      text === 'नहीं'
    ) {
      return {
        intent: 'cancel',
        slots: {},
        confidence: 0.95,
        directResponse: {
          textHi: 'ठीक है, इसे रद्द कर दिया गया है।',
          textHinglish: 'Theek hai, ise cancel kar diya gaya hai.',
          textEn: 'Action cancelled.'
        }
      };
    }

    // 2. Check for Correction (e.g. "Nahi, 9 baje nahi, 10 baje")
    if (text.includes('nahi') && (text.includes('baje') || text.includes('am') || text.includes('pm') || /\d/.test(text))) {
      const parsedTime = IntentEngine.extractTime(text);
      if (parsedTime) {
        return {
          intent: 'correction',
          slots: {
            ...existingContext?.accumulatedSlots,
            time: parsedTime.time,
            displayTime: parsedTime.displayTime,
          },
          confidence: 0.9
        };
      }
    }

    // 3. Check for Confirmation ONLY if not part of a larger creation sentence
    const isCreationSentence =
      text.includes('dawa') ||
      text.includes('medicine') ||
      text.includes('reminder') ||
      text.includes('appointment') ||
      text.includes('yaad dilana') ||
      text.includes('baje') ||
      text.includes('pm') ||
      text.includes('am');

    if (
      !isCreationSentence &&
      (text === 'haan' ||
        text === 'haanji' ||
        text === 'yes' ||
        text === 'confirm' ||
        text === 'theek hai' ||
        text === 'save kar do' ||
        text === 'save karo' ||
        text === 'हाँ' ||
        text === 'हाँजी' ||
        text === 'बिलकुल' ||
        text === 'bilkul' ||
        text === 'kar dijiye')
    ) {
      return {
        intent: 'confirm',
        slots: existingContext?.accumulatedSlots || {},
        confidence: 0.95
      };
    }

    // 4. Clarification continuation
    if (existingContext?.pendingIntent === 'create_reminder') {
      const slots = { ...(existingContext.accumulatedSlots || {}) };

      const parsedTime = IntentEngine.extractTime(text);
      if (parsedTime && !slots.time) {
        slots.time = parsedTime.time;
        slots.displayTime = parsedTime.displayTime;
      }

      if (!slots.medicineName && !parsedTime) {
        slots.medicineName = original.replace(/(ke liye|ka reminder|dawa|medicine)/gi, '').trim() || 'दवा (Medicine)';
      }

      return IntentEngine.buildReminderAnalysis(slots);
    }

    if (existingContext?.pendingIntent === 'create_appointment') {
      const slots = { ...(existingContext.accumulatedSlots || {}) };
      const parsedTime = IntentEngine.extractTime(text);
      if (parsedTime && !slots.appointmentTime) {
        slots.appointmentTime = parsedTime.time;
      }

      if (!slots.doctorName && (text.includes('dr') || text.includes('doctor') || text.includes('डॉ'))) {
        slots.doctorName = original;
      }

      return IntentEngine.buildAppointmentAnalysis(slots);
    }

    // 5. Greeting
    if (
      text === 'namaste' ||
      text === 'नमस्ते' ||
      text === 'hello' ||
      text === 'hi' ||
      text === 'pranam' ||
      text.startsWith('namaste sunosathi')
    ) {
      return {
        intent: 'greeting',
        slots: {},
        confidence: 0.95,
        directResponse: {
          textHi: 'नमस्ते! मैं सुनो साथी हूँ। आज मैं आपकी क्या मदद कर सकता हूँ?',
          textHinglish: 'Namaste! Main SunoSathi hoon. Aaj main aapki kya madad kar sakta hoon?',
          textEn: 'Hello! I am SunoSathi. How can I assist you today?'
        }
      };
    }

    // 6. Time & Date Query
    if (
      text.includes('samay') ||
      text.includes('time kya') ||
      text.includes('kitne baje') ||
      text.includes('समय क्या') ||
      text.includes('aaj kaunsa din') ||
      text.includes('tarikh') ||
      text.includes('तारीख')
    ) {
      const now = new Date();
      const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const dateStr = now.toLocaleDateString('hi-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
      const dateStrEn = now.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

      return {
        intent: 'get_time',
        slots: {},
        confidence: 0.9,
        directResponse: {
          textHi: `अभी समय है ${timeStr}, और आज ${dateStr} है।`,
          textHinglish: `Abhi time ${timeStr} hai, aur aaj ${dateStrEn} hai.`,
          textEn: `The current time is ${timeStr}, and today is ${dateStrEn}.`
        }
      };
    }

    // 7. Weather Query
    if (
      text.includes('mausam') ||
      text.includes('weather') ||
      text.includes('मौसम') ||
      text.includes('barish') ||
      text.includes('dhup')
    ) {
      return {
        intent: 'get_weather',
        slots: {},
        confidence: 0.9,
        directResponse: {
          textHi: 'आज का मौसम सुहावना है, तापमान 26 डिग्री सेल्सियस और धूप खिली हुई है। सुबह टहलने के लिए अच्छा समय है।',
          textHinglish: 'Aaj ka mausam suhavana hai, 26°C temperature hai aur halki dhoop hai. Walk ke liye accha samay hai.',
          textEn: 'Today\'s weather is pleasant at 26°C with mild sunshine. Great conditions for a gentle morning walk.'
        }
      };
    }

    // 8. Emergency Call
    if (
      text.includes('emergency') ||
      text.includes('madad') ||
      text.includes('मदद') ||
      text.includes('bachao') ||
      text.includes('help') ||
      text.includes('sos') ||
      text.includes('call lagao') ||
      text.includes('call priya') ||
      text.includes('call rahul') ||
      (text.includes('call') && !text.includes('appointment'))
    ) {
      let contact = 'Priya';
      if (text.includes('rahul')) contact = 'Rahul';
      if (text.includes('doctor') || text.includes('sharma')) contact = 'Dr. Sharma';

      return {
        intent: 'emergency_call',
        slots: { contactName: contact },
        confidence: 0.95,
        confirmationReady: {
          type: 'emergency_call',
          title: 'आपातकालीन कॉल (Emergency Call)',
          summaryHi: `क्या आप ${contact} को तुरंत कॉल लगाना चाहते हैं?`,
          summaryHinglish: `Kya aap ${contact} ko turant call lagana chahte hain?`,
          summaryEn: `Do you want to immediately call ${contact}?`,
          payload: { contactName: contact }
        }
      };
    }

    // 9. Mark Taken
    if (
      text.includes('dawa le li') ||
      text.includes('medicine le li') ||
      text.includes('dawa kha li') ||
      text.includes('दवा ले ली') ||
      text.includes('taken medicine') ||
      text.includes('maine dawa pi li')
    ) {
      return {
        intent: 'mark_taken',
        slots: {},
        confidence: 0.95,
        directResponse: {
          textHi: 'बहुत बढ़िया! आपकी दवा ले ली गई दर्ज कर ली गई है। अपना ध्यान रखें!',
          textHinglish: 'Bahut badhiya! Aapki dawa "Taken" mark kar di gayi hai. Swasth rahein!',
          textEn: 'Great job! Your medicine has been marked as taken. Stay healthy!'
        }
      };
    }

    // 10. Message Reader
    if (
      text.includes('message') ||
      text.includes('sandesh') ||
      text.includes('संदेश') ||
      text.includes('padh kar') ||
      text.includes('padho') ||
      text.includes('read')
    ) {
      let sender = 'बेटी प्रिया';
      if (text.includes('mummy') || text.includes('माताजी')) sender = 'Mummy';
      if (text.includes('doctor') || text.includes('sharma')) sender = 'Dr. Sharma Clinic';
      if (text.includes('bank') || text.includes('pension')) sender = 'SBI Bank';

      return {
        intent: 'read_message',
        slots: { messageSender: sender },
        confidence: 0.92,
        confirmationReady: {
          type: 'read_message',
          title: 'संदेश पढ़ना (Read Message)',
          summaryHi: `आपकी इनबॉक्स में ${sender} का संदेश है। क्या मैं इसे पढ़कर सुनाऊं?`,
          summaryHinglish: `Aapki inbox mein ${sender} ka message hai. Kya main ise padh kar sunaun?`,
          summaryEn: `There is a message from ${sender} in your inbox. Shall I read it aloud?`,
          payload: { sender }
        }
      };
    }

    // 11. Appointment
    if (
      text.includes('appointment') ||
      text.includes('अपॉइंटमेंट') ||
      (text.includes('doctor') && !text.includes('dawa')) ||
      text.includes('डॉक्टर') ||
      text.includes('clinic') ||
      text.includes('hospital')
    ) {
      const slots: ExtractedSlots = {};

      if (text.includes('sharma')) slots.doctorName = 'Dr. R. K. Sharma';
      else if (text.includes('mehta')) slots.doctorName = 'Dr. Anita Mehta';
      else slots.doctorName = 'Dr. Sharma';

      if (text.includes('friday') || text.includes('shukrawar') || text.includes('शुक्रवार')) {
        slots.appointmentDate = 'Friday (शुक्रवार)';
      } else if (text.includes('kal') || text.includes('tomorrow') || text.includes('कल')) {
        slots.appointmentDate = 'Tomorrow (कल)';
      } else if (text.includes('parson') || text.includes('परसों')) {
        slots.appointmentDate = 'Day after tomorrow (परसों)';
      }

      const parsedTime = IntentEngine.extractTime(text);
      if (parsedTime) {
        slots.appointmentTime = parsedTime.time;
      }

      return IntentEngine.buildAppointmentAnalysis(slots);
    }

    // 12. Medicine Reminder
    if (
      text.includes('dawa') ||
      text.includes('medicine') ||
      text.includes('दवा') ||
      text.includes('goli') ||
      text.includes('गोली') ||
      text.includes('reminder') ||
      text.includes('याद दिलाना') ||
      text.includes('yaad dilana') ||
      text.includes('yaad dilao') ||
      text.includes('remind me')
    ) {
      const slots: ExtractedSlots = {};

      if (text.includes('bp') || text.includes('blood pressure')) {
        slots.medicineName = 'BP की दवा (Telmisartan)';
      } else if (text.includes('sugar') || text.includes('metformin') || text.includes('शुगर')) {
        slots.medicineName = 'शुगर की दवा (Metformin)';
      } else if (text.includes('calcium') || text.includes('कैल्शियम')) {
        slots.medicineName = 'कैल्शियम (Calcium D3)';
      } else if (text.includes('paracetamol') || text.includes('crocin')) {
        slots.medicineName = 'Paracetamol';
      } else {
        const cleanName = original
          .replace(/(mujhe|meri|roz|subah|shaam|baje|dawa|medicine|yaad|dilana|set|kar|do|karo|remind|me|to|take|my|every|evening|at)/gi, '')
          .trim();
        slots.medicineName = cleanName.length > 2 ? cleanName : 'दवा (Medicine)';
      }

      if (text.includes('roz') || text.includes('daily') || text.includes('har din') || text.includes('रोज़') || text.includes('every')) {
        slots.recurrence = 'daily';
      }

      const parsedTime = IntentEngine.extractTime(text);
      if (parsedTime) {
        slots.time = parsedTime.time;
        slots.displayTime = parsedTime.displayTime;
      }

      return IntentEngine.buildReminderAnalysis(slots);
    }

    // Fallback: Unknown
    return {
      intent: 'unknown',
      slots: {},
      confidence: 0.2,
      directResponse: {
        textHi: 'माफ़ कीजिए, मैं इसे ठीक से समझ नहीं पाया। आप कह सकते हैं: "मेरी BP की दवा रोज़ सुबह 9 बजे याद दिलाना" या "डॉक्टर का अपॉइंटमेंट"।',
        textHinglish: 'Maaf kijiye, main theek se samajh nahi paya. Aap keh sakte hain: "Meri BP ki dawa roz subah 9 baje yaad dilana" ya "Doctor appointment".',
        textEn: 'I could not quite understand that. You can say: "Remind me to take BP medicine daily at 9 AM" or "Doctor appointment".'
      }
    };
  }

  private static buildReminderAnalysis(slots: ExtractedSlots): IntentAnalysisResult {
    // If medicine is missing, clarify medicine
    if (!slots.medicineName) {
      return {
        intent: 'create_reminder',
        slots,
        confidence: 0.7,
        clarificationNeeded: {
          field: 'medicine_name',
          questionHi: 'ज़रूर। कौनसी दवा के लिए रिमाइंडर चाहिए?',
          questionHinglish: 'Zaroor. Kaunsi dawa ke liye reminder chahiye?',
          questionEn: 'Certainly. Which medicine would you like a reminder for?'
        }
      };
    }

    // If time is missing, clarify time
    if (!slots.time) {
      return {
        intent: 'create_reminder',
        slots,
        confidence: 0.8,
        clarificationNeeded: {
          field: 'time',
          questionHi: `ज़रूर। ${slots.medicineName} आपको किस समय याद दिलानी है?`,
          questionHinglish: `Zaroor. ${slots.medicineName} aapko kis samay yaad dilani hai?`,
          questionEn: `Certainly. At what time should I remind you for ${slots.medicineName}?`
        }
      };
    }

    // Both are present -> Ready for confirmation
    const recurrenceTextHi = slots.recurrence === 'daily' ? 'रोज़' : 'निर्धारित';
    const recurrenceTextHinglish = slots.recurrence === 'daily' ? 'roz' : '';
    const recurrenceTextEn = slots.recurrence === 'daily' ? 'daily' : '';

    return {
      intent: 'create_reminder',
      slots,
      confidence: 0.95,
      confirmationReady: {
        type: 'create_reminder',
        title: 'दवा का रिमाइंडर (Medicine Reminder)',
        summaryHi: `ज़रूर। क्या मैं आपकी ${slots.medicineName} के लिए ${recurrenceTextHi} ${slots.displayTime || slots.time} का रिमाइंडर सेट कर दूँ?`,
        summaryHinglish: `Zaroor. Kya main aapki ${slots.medicineName} ke liye ${recurrenceTextHinglish} ${slots.displayTime || slots.time} reminder set kar doon?`,
        summaryEn: `Certainly. Should I set a ${recurrenceTextEn} reminder for your ${slots.medicineName} at ${slots.displayTime || slots.time}?`,
        payload: {
          label: slots.medicineName,
          time: slots.time,
          displayTime: slots.displayTime,
          recurrence: slots.recurrence || 'daily',
          dosageNote: '1 गोली पानी के साथ'
        }
      }
    };
  }

  private static buildAppointmentAnalysis(slots: ExtractedSlots): IntentAnalysisResult {
    if (!slots.doctorName || !slots.appointmentTime) {
      return {
        intent: 'create_appointment',
        slots,
        confidence: 0.75,
        clarificationNeeded: {
          field: 'appointment_time',
          questionHi: 'किस समय और डॉक्टर का नाम क्या है?',
          questionHinglish: 'Kis samay aur doctor ka naam kya hai?',
          questionEn: 'What time and what is the doctor\'s name?'
        }
      };
    }

    const dateStr = slots.appointmentDate || 'शुक्रवार (Friday)';
    return {
      intent: 'create_appointment',
      slots,
      confidence: 0.95,
      confirmationReady: {
        type: 'create_appointment',
        title: 'अपॉइंटमेंट रिमाइंडर (Appointment Reminder)',
        summaryHi: `क्या मैं ${slots.doctorName} के साथ ${dateStr} को ${slots.appointmentTime} बजे का अपॉइंटमेंट रिमाइंडर सेव कर दूँ?`,
        summaryHinglish: `Kya main ${slots.doctorName} ke saath ${dateStr} ko ${slots.appointmentTime} baje appointment reminder save kar doon?`,
        summaryEn: `Should I save an appointment reminder for ${slots.doctorName} on ${dateStr} at ${slots.appointmentTime}?`,
        payload: {
          doctorName: slots.doctorName,
          date: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0],
          time: slots.appointmentTime,
          purpose: 'नियमित स्वास्थ्य परामर्श',
          notes: 'पिछली रिपोर्ट्स साथ रखें'
        }
      }
    };
  }
}
