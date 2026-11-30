# SunoSathi (सुनो साथी)
> **"Everyday digital assistance, made as simple as speaking."**  
> *Theme: Everyday access for all | Target: Senior citizens aged 60+ in India*

---

## 1. Project Name, One-Line Value Proposition & Problem Statement

**SunoSathi (सुनो साथी)** is an intelligent, multilingual, voice-first companion designed specifically for senior citizens (aged 60+) across urban and rural India.

### The Problem
Millions of older adults struggle with routine digital smartphone tasks because of:
- Cramped interfaces with small, low-contrast controls
- Confusing multi-level menus and unfamiliar English tech jargon
- Language barriers and lack of digital confidence
- Age-related visual limitations, hand tremors, or motor challenges

Essential daily tasks—such as keeping track of critical medicine times, remembering doctor appointments, reading messages from family, and accessing daily weather or assistance—leave seniors dependent on family members or caregivers.

### The Value Proposition
**"Technology should adapt to people, not require people to adapt to technology."**  
SunoSathi empowers older adults to speak naturally in **Hindi, English, or Hinglish**, understand what the assistant heard, inspect and confirm details before any action is taken, and receive both warm spoken voice and large visual feedback.

---

## 2. Target Users & Why Voice-First Matters

### Primary Users
- **Senior citizens aged 60+ in urban and rural India**, including those with limited digital literacy, low vision, or slight motor tremors.
- **Family members and caregivers**, who gain peace of mind knowing their parents can independently track medications and reach them in an emergency.

### Why Voice-First?
1. **Natural & Familiar**: Speaking is an innate human interaction requiring zero knowledge of keyboards or app navigation.
2. **Audio-Visual Redundancy**: Seniors with low vision hear spoken confirmations; seniors in noisy rooms read large text and high-contrast badges.
3. **Multilingual Code-Switching**: Seniors speak naturally in Hindi, English, and conversational Hinglish (e.g., *"Meri BP ki dawa roz subah 9 baje yaad dilana"*).
4. **Step-by-Step Guidance with Explicit Confirmation**: SunoSathi asks one question at a time when details are missing and never executes consequential actions without clear confirmation.
5. **Always-Available Manual Alternatives**: Voice is primary, but every screen features clear manual buttons and forms for noisy environments or microphone-restricted devices.

---

## 3. Features & Supported Languages

### Supported Languages
- **हिन्दी (Hindi)**: Fully native Devanagari prompts, confirmations, and screen-reader semantics.
- **Hinglish**: Everyday conversational blend of Hindi and English.
- **English**: Clear, straightforward English with an Indian vocal cadence.
- Extensible language dictionary design (`src/i18n/translations.ts`).

### The 5 Core Functional Modules
1. **Medicine Management (P0 Core)**:
   - Voice or form-based reminder creation with label, optional dosage notes, time, and recurrence.
   - Grouping by **Today's Schedule**, **Taken Today**, and **Upcoming / Paused**.
   - Mark as Taken (with celebratory visual feedback), Mark as Missed, Pause/Resume, Edit, and Delete.
   - **Interactive In-App Alarm Banner**: Loud senior-friendly chime with vocal prompt (*"Aapki BP ki dawa ka samay ho gaya hai..."*) and 1-tap "दवा ले ली (Taken)" or "10 मिनट बाद (Snooze)" actions.
   - Strict medical safety boundary: Reminders only; does not diagnose or alter prescriptions.
2. **Healthcare Appointments (P1 Core)**:
   - Organizes doctor name, clinic, appointment date, time, and clinical notes (e.g., *"Bring previous blood reports"*).
   - Multi-turn voice slot filling: Clarifies missing dates or times before confirmation.
   - Voice retrieval: Ask *"Mera agla doctor appointment kab hai?"* to hear details spoken aloud.
   - Honest labeling: Organizer & reminder only; not a fake hospital ticket booking system.
3. **Smart Message Reader (P1 Core)**:
   - Clearly labeled synthetic sample inbox (Daughter Priya, Dr. Sharma Clinic, Pension Bank Alert).
   - 1-tap TTS playback with word display and pause/stop controls.
   - **AI Summary Mode (सरल सारांश)**: Condenses complex messages into 1-2 key points for older adults.
   - Safety boundary: No messages are ever sent or forwarded without explicit confirmation.
4. **Daily Personal Assistant (P1 Core)**:
   - Real-time clock and date display in Hindi / Indian calendar format.
   - **Live Open-Meteo Weather Integration** with honest fallback to *"Sample weather — demo mode"*.
   - Senior wellness tips (e.g., hydration, gentle sunshine walk guidance).
   - "आज का सुविचार" (Daily positive inspirational quote) with voice narration.
5. **Family & Emergency Assistance (P1 Core)**:
   - Manage trusted family and emergency contacts (with photos/avatars and direct calling).
   - **Emergency SOS Shield**: Triggers an alert sequence with a 5-second countdown to prevent accidental triggers, connects to primary contact via device dialler (`tel:` URI), and logs the event.
   - Honest boundary: Transparently discloses that demo mode does not dial real 112 emergency services without native operator routing.

---

## 4. Screenshots & Demo Video

| Home Dashboard (Senior Voice First) | Medicine Reminders & In-App Alarm |
| :---: | :---: |
| Large mic button, next medicine card, appointment summary, one-click test bar | Status grouping, audio playback, dosage notes, celebratory confetti |

| Voice Conversation Shell | Smart Message Reader |
| :---: | :---: |
| Animated waveform, live transcript correction, multi-turn clarification | Full message playback, senior summary toggle, demo badges |

### Video Demo Walkthrough
- **Full Video Plan**: See [DEMO_SCRIPT.md](file:///c:/SunoSathi/DEMO_SCRIPT.md) for the exact 2-minute 45-second script and scene-by-scene demonstration.
- **Pitch Deck**: See [PITCH_DECK.md](file:///c:/SunoSathi/PITCH_DECK.md) for the complete 7-slide evaluation presentation.

---

## 5. Architecture & Technology Stack

```
sunosathi/
├── src/
│   ├── types/               # Clean TypeScript data entities & state models
│   ├── i18n/                # Hindi, Hinglish, English dictionary & language context
│   ├── voice/               # Speech-to-Text, Text-to-Speech, & Intent Recognition
│   │   ├── SpeechService.ts # Web Speech API wrapper with Indian voice preference
│   │   ├── IntentEngine.ts  # NLP slot extraction & clarification state machine
│   │   ├── VoiceContext.tsx # Central conversation loop (idle -> listening -> clarifying -> confirm)
│   │   └── VoiceVisualizer  # Accessible, calming audio pulse animation
│   ├── data/                # LocalStorage persistence, sample data & audit logger
│   ├── features/
│   │   ├── reminders/       # Medicine reminders, cards, modals & alarm banner
│   │   ├── appointments/    # Doctor appointment tracker & voice query
│   │   ├── messages/        # Smart message reader with AI summary
│   │   ├── assistant/       # Clock, Open-Meteo weather & daily wellness tips
│   │   ├── emergency/       # Trusted contacts, quick call & 5s SOS countdown
│   │   └── settings/        # Text scaling, high-contrast, speech rate, privacy reset
│   └── components/          # Header, BottomNav, VoiceModal, DemoScenariosBar
├── tests/                   # Vitest unit & integration test suite (15/15 passing)
├── Dockerfile               # Multi-stage production container (Node 20 + Nginx)
├── docker-compose.yml       # 1-command startup (port 3000)
├── .env.example             # Safe environment configuration template
└── README.md
```

### Technology Stack
- **Frontend**: React 18, TypeScript, Vite
- **Styling & Accessibility**: Tailwind CSS, Lucide React icons, WCAG AAA High Contrast mode, Font Scaler (Normal, Large, Extra Large)
- **Voice Technologies**: Web Speech Recognition API (`webkitSpeechRecognition`), Web Speech Synthesis API (`SpeechSynthesis`), Intent & Slot Extraction Engine
- **Testing**: Vitest, React Testing Library, JSDOM
- **Containerization & Deployment**: Docker (multi-stage alpine), Nginx with gzip & security headers

---

## 6. Prerequisites & Local Setup

### Prerequisites
- **Node.js**: v18.0.0 or higher (v20+ recommended)
- **npm**: v9.0.0 or higher

### Local Development Setup
1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/sunosathi.git
   cd sunosathi
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to:
   ```
   http://localhost:3000
   ```

---

## 7. Docker Setup & Exact One-Command Startup

SunoSathi is fully containerized using a multi-stage Docker build that compiles the TypeScript assets and serves them via high-performance, secure Nginx.

### Start with Docker Compose
Run the following single command from the project root:
```bash
docker compose up --build
```

### Accessing the App
Once started, the application is accessible immediately at:
```
http://localhost:3000
```

To stop the container:
```bash
docker compose down
```

---

## 8. Environment Variables & Configuration

A template configuration is provided in `.env.example`. To customize:
```bash
cp .env.example .env
```

| Variable | Default Value | Description |
| :--- | :--- | :--- |
| `NODE_ENV` | `production` | Runtime mode |
| `PORT` | `3000` | Exposed application port |
| `VITE_ENABLE_DEMO_DATA` | `true` | Pre-populates senior demo reminders & messages |

*Note: In accordance with Section 7 and 14 of the blueprint, zero private keys or secrets are stored in client-side code.*

---

## 9. Testing Instructions

SunoSathi includes a full test suite verifying:
- Multilingual intent and slot extraction (Hindi, Hinglish, English)
- Clarification and missing slot detection
- Correction handling (*"Nahi, 9 baje nahi, 10 baje"*)
- Cancellation flows (*"Rehne do, cancel karo"*)
- Translation dictionary key parity
- Local storage persistence and activity logging
- Senior-friendly UI components and accessibility buttons

### Running the Tests
Execute the test command:
```bash
npm test
```

### Build Verification
To ensure TypeScript types and bundle optimization:
```bash
npm run build
```

---

## 10. Privacy, Safety, Simulated Integrations & Current Limitations

In adherence to Section 7 and 18 of the Product Blueprint:
1. **Health-Related Boundaries**: SunoSathi strictly organizes user-entered medicine reminders. It does **not** diagnose ailments, suggest dosages, prescribe drugs, or alter clinical instructions. Marking a dose as "taken" is an organizational record, not verified clinical consumption.
2. **Microphone Privacy**: The microphone is activated **only** when the user taps the mic or starts a voice flow. Continuous background recording is prohibited.
3. **Data Storage & Privacy**: All personal data (reminders, appointments, contacts, activity events) is stored locally on the user's device via `localStorage`. A complete **"डेटा रीसेट करें (Reset All Data)"** and **"शेड्यूल डाउनलोड करें (Export JSON)"** option is provided in Settings.
4. **Emergency Services Boundary**: The SOS feature opens the device's native dialer (`tel:`) to call user-configured trusted contacts. It clearly states that demo mode does not silently contact 112 emergency services.
5. **Weather Data**: Weather is queried from open meteorological data (Open-Meteo) and carries an honest toggle indicator for *"Sample weather — demo mode"*.
6. **Sample Messages**: All messages displayed in the Message Reader are synthetic demo data created for testing and evaluation.
