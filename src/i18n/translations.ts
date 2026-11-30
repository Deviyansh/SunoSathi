export const translations = {
  hi: {
    appTitle: 'सुनो साथी',
    appSubtitle: 'वरिष्ठ नागरिकों के लिए आसान आवाज़ साथी',
    tagline: 'तकनीक को इंसान के अनुसार ढलना चाहिए',
    home: 'होम',
    reminders: 'दवाइयां',
    appointments: 'अपॉइंटमेंट',
    messages: 'संदेश',
    assistant: 'दैनिक साथी',
    contacts: 'परिवार व मदद',
    settings: 'सेटिंग्स',
    more: 'अधिक',

    // Voice states
    tapToSpeak: 'बोलने के लिए दबाएं',
    listening: 'सुन रहे हैं...',
    transcribing: 'बात समझ रहे हैं...',
    processing: 'प्रोसेस हो रहा है...',
    speaking: 'बोल रहे हैं...',
    replay: 'दोबारा सुनें',
    stopSpeech: 'आवाज़ रोकें',
    cancel: 'रद्द करें',
    confirm: 'हाँ, ठीक है',
    save: 'सेव करें',
    delete: 'हटाएं',
    edit: 'बदलें',
    pause: 'रोकें',
    resume: 'शुरू करें',
    markTaken: 'दवा ले ली',
    markMissed: 'छूट गई',
    takenStatus: 'ले ली गई',
    missedStatus: 'छूट गई',
    activeStatus: 'सक्रिय',
    pausedStatus: 'रुकी हुई',

    // Greetings
    greeting: 'नमस्ते! मैं सुनो साथी हूँ।',
    greetingSub: 'आज मैं आपकी क्या मदद कर सकता हूँ?',
    greetingPrompt: 'आप बोल सकते हैं: "मेरी BP की दवा रोज़ सुबह 9 बजे याद दिलाना"',

    // Clarifications
    askTime: 'ज़रूर। आपको किस समय याद दिलाना है?',
    askMedicine: 'कौनसी दवा के लिए रिमाइंडर चाहिए?',
    askDoctorTime: 'डॉक्टर का नाम और किस समय का अपॉइंटमेंट है?',
    askDoctorDate: 'अपॉइंटमेंट किस तारीख या दिन है?',
    
    // Confirmations
    confirmMedicine: 'क्या मैं आपकी {medicine} के लिए {recurrence} {time} का रिमाइंडर सेट कर दूँ?',
    confirmAppointment: 'क्या मैं {doctor} के साथ {date} को {time} बजे अपॉइंटमेंट सेव कर दूँ?',
    confirmDelete: 'क्या आप सचमुच इसे हटाना चाहते हैं?',
    confirmEmergencyCall: 'क्या आप {name} ({phone}) को तुरंत कॉल करना चाहते हैं?',

    // Success & honest statements
    savedMedicineSuccess: 'बिल्कुल! आपकी दवा का रिमाइंडर सेव हो गया है।',
    savedAppointmentSuccess: 'अपॉइंटमेंट का रिमाइंडर सुरक्षित कर लिया गया है। (यह अस्पताल की लाइव बुकिंग नहीं है)',
    emergencySimulated: 'इमरजेंसी चेतावनी भेजी जा रही है। (डेमो मोड: फोन डायलर खोला जा रहा है)',

    // Sections
    todaySchedule: 'आज का समय-सारणी',
    nextReminder: 'अगली दवा',
    nextAppointment: 'अगला अपॉइंटमेंट',
    noRemindersToday: 'आज कोई दवा बाकी नहीं है — नया रिमाइंडर जोड़ने के लिए माइक दबाएं।',
    noAppointmentsUpcoming: 'कोई आगामी अपॉइंटमेंट नहीं है।',
    quickActions: 'त्वरित सहायता',
    
    // Safety & Honest Boundaries
    medicalDisclaimerTitle: 'स्वास्थ्य सूचना व सुरक्षा',
    medicalDisclaimer: 'सुनो साथी केवल आपके द्वारा दर्ज रिमाइंडर को याद दिलाता है। यह कोई चिकित्सीय निदान, सलाह या खुराक तय नहीं करता।',
    demoDisclaimer: 'यह डेमो मोड है। वास्तविक आपातकालीन सेवाओं (112) पर सीधे कॉल नहीं किया जाता।',

    // Settings
    languageChoice: 'भाषा चुनें',
    textSize: 'अक्षर का आकार',
    textNormal: 'सामान्य',
    textLarge: 'बड़ा',
    textExtraLarge: 'बहुत बड़ा',
    highContrast: 'उच्च कंट्रास्ट (साफ दिखने के लिए)',
    speechSpeed: 'बोलने की गति',
    speedNormal: 'सामान्य गति',
    speedSlow: 'धीमी व स्पष्ट',
    resetData: 'डेटा रीसेट करें',
    exportData: 'शेड्यूल डाउनलोड करें',
    activityLog: 'गतिविधि इतिहास',
    clearHistory: 'इतिहास साफ़ करें',

    // Weather & Daily
    todayWeather: 'आज का मौसम',
    weatherTip: 'बुजुर्गों के लिए सलाह',
    todayQuote: 'आज का सुविचार',
    dailyNews: 'आज की मुख्य बातें',

    // Messages
    sampleInbox: 'इनबॉक्स (नमूना संदेश)',
    readAloud: 'पढ़कर सुनाएं',
    summarize: 'संक्षेप में बताएं',
    demoMessageBadge: 'नमूना संदेश (डेमो)',

    // Error recovery
    micDenied: 'माइक्रोफ़ोन की अनुमति नहीं मिली। आप नीचे दिए गए फॉर्म से भी दर्ज कर सकते हैं।',
    speechError: 'माफ़ कीजिए, आवाज़ साफ़ नहीं आई। क्या आप दोबारा बोल सकते हैं?',
    retryVoice: 'फिर से बोलें',
    useManualInput: 'लिखकर दर्ज करें',
    editTranscript: 'बोले गए शब्द बदलें'
  },

  hinglish: {
    appTitle: 'SunoSathi',
    appSubtitle: 'Senior citizens ke liye smart voice companion',
    tagline: 'Technology should adapt to people, not people to technology',
    home: 'Home',
    reminders: 'Dawaiyan',
    appointments: 'Appointments',
    messages: 'Messages',
    assistant: 'Daily Sathi',
    contacts: 'Family & Help',
    settings: 'Settings',
    more: 'More',

    // Voice states
    tapToSpeak: 'Bolne ke liye tap karein',
    listening: 'Sun rahe hain...',
    transcribing: 'Awaaz samajh rahe hain...',
    processing: 'Process ho raha hai...',
    speaking: 'Bol rahe hain...',
    replay: 'Dobara sunein',
    stopSpeech: 'Awaaz rokein',
    cancel: 'Cancel karein',
    confirm: 'Haan, confirm',
    save: 'Save karein',
    delete: 'Delete',
    edit: 'Edit karein',
    pause: 'Pause karein',
    resume: 'Resume karein',
    markTaken: 'Dawa le li',
    markMissed: 'Miss ho gayi',
    takenStatus: 'Le li',
    missedStatus: 'Missed',
    activeStatus: 'Active',
    pausedStatus: 'Paused',

    // Greetings
    greeting: 'Namaste! Main SunoSathi hoon.',
    greetingSub: 'Aaj main aapki kya madad kar sakta hoon?',
    greetingPrompt: 'Aap bol sakte hain: "Meri BP ki dawa roz subah 9 baje yaad dilana"',

    // Clarifications
    askTime: 'Zaroor. Aapko kis samay yaad dilana hai?',
    askMedicine: 'Kaunsi dawa ke liye reminder chahiye?',
    askDoctorTime: 'Doctor ka naam aur appointment ka samay kya hai?',
    askDoctorDate: 'Appointment kis din ya date ko hai?',

    // Confirmations
    confirmMedicine: 'Kya main aapki {medicine} ke liye {recurrence} {time} reminder set kar doon?',
    confirmAppointment: 'Kya main {doctor} ke saath {date} ko {time} baje appointment save kar doon?',
    confirmDelete: 'Kya aap ise sach mein delete karna chahte hain?',
    confirmEmergencyCall: 'Kya aap {name} ({phone}) ko call lagana chahte hain?',

    // Success & honest statements
    savedMedicineSuccess: 'Bilkul! Aapki dawa ka reminder save ho gaya hai.',
    savedAppointmentSuccess: 'Doctor appointment reminder save ho gaya hai. (Yeh live clinic booking nahi hai)',
    emergencySimulated: 'Emergency alert trigger kiya ja raha hai. (Demo mode: phone dialler open ho raha hai)',

    // Sections
    todaySchedule: 'Aaj Ka Schedule',
    nextReminder: 'Next Medicine',
    nextAppointment: 'Next Appointment',
    noRemindersToday: 'Aaj ke liye koi dawa baki nahi hai — naya reminder banane ke liye mic dabayein.',
    noAppointmentsUpcoming: 'Koi upcoming appointment scheduled nahi hai.',
    quickActions: 'Quick Help',

    // Safety & Honest Boundaries
    medicalDisclaimerTitle: 'Health Safety & Boundaries',
    medicalDisclaimer: 'SunoSathi user ke reminders organize karta hai. Yeh koi medical diagnosis ya prescription nahi deta.',
    demoDisclaimer: 'Yeh demo mode hai. Emergency services (112) par bina confirmation call nahi jaati.',

    // Settings
    languageChoice: 'Language Chunein',
    textSize: 'Text Size',
    textNormal: 'Normal',
    textLarge: 'Large',
    textExtraLarge: 'Extra Large',
    highContrast: 'High Contrast Mode',
    speechSpeed: 'Speech Speed',
    speedNormal: 'Normal Speed',
    speedSlow: 'Slow & Clear',
    resetData: 'Data Reset Karein',
    exportData: 'Schedule Download Karein',
    activityLog: 'Activity History',
    clearHistory: 'History Clear Karein',

    // Weather & Daily
    todayWeather: 'Aaj Ka Mausam',
    weatherTip: 'Senior Wellness Tip',
    todayQuote: 'Aaj Ka Vichar',
    dailyNews: 'Daily Highlights',

    // Messages
    sampleInbox: 'Sample Inbox',
    readAloud: 'Padh kar sunao',
    summarize: 'Short summary',
    demoMessageBadge: 'Sample Message (Demo)',

    // Error recovery
    micDenied: 'Microphone permission allow nahi hui. Aap manual form bhi use kar sakte hain.',
    speechError: 'Maaf kijiye, awaaz saaf nahi aayi. Kya aap dobara bol sakte hain?',
    retryVoice: 'Dobara bolein',
    useManualInput: 'Type karke likhein',
    editTranscript: 'Transcript edit karein'
  },

  en: {
    appTitle: 'SunoSathi',
    appSubtitle: 'Intelligent Voice Companion for Senior Citizens',
    tagline: 'Technology should adapt to people, not people to technology',
    home: 'Home',
    reminders: 'Medicines',
    appointments: 'Appointments',
    messages: 'Messages',
    assistant: 'Daily Companion',
    contacts: 'Family & Help',
    settings: 'Settings',
    more: 'More',

    // Voice states
    tapToSpeak: 'Tap to Speak',
    listening: 'Listening...',
    transcribing: 'Recognizing speech...',
    processing: 'Processing request...',
    speaking: 'Speaking...',
    replay: 'Replay audio',
    stopSpeech: 'Stop speech',
    cancel: 'Cancel',
    confirm: 'Yes, Confirm',
    save: 'Save',
    delete: 'Delete',
    edit: 'Edit',
    pause: 'Pause',
    resume: 'Resume',
    markTaken: 'Mark as Taken',
    markMissed: 'Mark as Missed',
    takenStatus: 'Taken',
    missedStatus: 'Missed',
    activeStatus: 'Active',
    pausedStatus: 'Paused',

    // Greetings
    greeting: 'Hello! I am SunoSathi.',
    greetingSub: 'How may I assist you today?',
    greetingPrompt: 'You can say: "Remind me to take my BP medicine every morning at 9"',

    // Clarifications
    askTime: 'Certainly. At what time should I remind you?',
    askMedicine: 'Which medicine would you like a reminder for?',
    askDoctorTime: 'What is the doctor\'s name and appointment time?',
    askDoctorDate: 'Which day or date is the appointment on?',

    // Confirmations
    confirmMedicine: 'Should I set a reminder for your {medicine} {recurrence} at {time}?',
    confirmAppointment: 'Should I save an appointment with {doctor} on {date} at {time}?',
    confirmDelete: 'Are you sure you want to delete this reminder?',
    confirmEmergencyCall: 'Do you want to place a quick call to {name} ({phone})?',

    // Success & honest statements
    savedMedicineSuccess: 'Understood! Your medicine reminder has been saved.',
    savedAppointmentSuccess: 'Appointment reminder saved. (Note: This is an organizer, not an automated hospital booking)',
    emergencySimulated: 'Emergency alert initiated. (Demo mode: Opening device dialer)',

    // Sections
    todaySchedule: 'Today\'s Schedule',
    nextReminder: 'Next Medicine',
    nextAppointment: 'Next Appointment',
    noRemindersToday: 'No remaining medicines scheduled for today. Tap the microphone to add one.',
    noAppointmentsUpcoming: 'No upcoming appointments scheduled.',
    quickActions: 'Quick Assistance',

    // Safety & Honest Boundaries
    medicalDisclaimerTitle: 'Health Boundaries & Privacy',
    medicalDisclaimer: 'SunoSathi organizes user-entered reminders. It does not diagnose, prescribe, or provide clinical advice.',
    demoDisclaimer: 'Demo mode active. Emergency contacts are user-managed and verified with explicit consent.',

    // Settings
    languageChoice: 'Choose Language',
    textSize: 'Text Size',
    textNormal: 'Normal',
    textLarge: 'Large',
    textExtraLarge: 'Extra Large',
    highContrast: 'High Contrast Mode',
    speechSpeed: 'Speech Rate',
    speedNormal: 'Normal',
    speedSlow: 'Slow & Gentle',
    resetData: 'Reset to Sample Data',
    exportData: 'Export Schedule',
    activityLog: 'Activity History',
    clearHistory: 'Clear Activity Log',

    // Weather & Daily
    todayWeather: 'Today\'s Weather',
    weatherTip: 'Senior Wellness Tip',
    todayQuote: 'Thought for the Day',
    dailyNews: 'Daily Highlights',

    // Messages
    sampleInbox: 'Sample Messages',
    readAloud: 'Read aloud',
    summarize: 'Simple summary',
    demoMessageBadge: 'Sample Message (Demo)',

    // Error recovery
    micDenied: 'Microphone permission not granted. You can also use the manual entry button.',
    speechError: 'I could not hear you clearly. Would you like to try speaking again?',
    retryVoice: 'Speak Again',
    useManualInput: 'Type Instead',
    editTranscript: 'Edit Transcript'
  }
};
