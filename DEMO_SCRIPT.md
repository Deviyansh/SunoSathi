# SunoSathi: YouTube Demo Video Script & Walkthrough
> **Target Video Duration**: 2 minutes 45 seconds (Buffer under 3:00 max)  
> **Format**: Screencast with real live audio narration & browser interactions

---

### Suggested Opening Narration (Section 15 Specification)
> *"Many older adults find everyday digital services difficult to navigate. SunoSathi makes those interactions simpler through natural conversations in familiar Indian languages. Let me show you how a user can set and manage a medicine reminder using voice."*

---

### Scene-by-Scene Timeline & Demonstration Script

| Time | Scene / Feature | On-Screen Action | Spoken Narration (English / Hindi) | Evaluator Evidence |
| :--- | :--- | :--- | :--- | :--- |
| **0:00 – 0:20** | **Introduction & Home Dashboard** | Show the SunoSathi home screen with calm blue/white aesthetics, large central microphone, today's schedule cards, and senior typography. | *"Hello everyone. This is SunoSathi, an intelligent multilingual voice companion built for senior citizens across India. Older adults often struggle with tiny icons and complex smartphone menus. SunoSathi ensures technology adapts to them through natural speech."* | Clear purpose, senior-first UI, high contrast, prominent microphone. |
| **0:20 – 1:20** | **Core Voice Flow: Medicine Reminder (P0)** | Tap the central microphone button (or select Scenario 1 from the top Evaluator bar). Speak: *"Meri BP ki dawa roz subah 9 baje yaad dilana"*. Observe real-time listening ripple, transcript recognition, assistant confirmation: *"Zaroor, kya main aapki BP ki dawa ke liye roz subah 9 baje reminder set kar doon?"*. Tap "हाँ, ठीक है" (Confirm). Hear spoken confirmation. Demonstrate clarification by speaking *"Mujhe dawa yaad dilana"* to show SunoSathi asking for missing time. | *"Notice the clear visual states: Listening, transcribing, and awaiting confirmation. SunoSathi never assumes or executes consequential actions without asking first. When the user confirms, the reminder is saved and read aloud."* | End-to-end voice loop, speech recognition, intent extraction, multi-turn clarification, confirmation safety. |
| **1:20 – 1:50** | **Reminder Management & Doctor Appointment** | Navigate to the "Dawaiyan (Medicines)" tab. Show the newly added reminder grouped under Today. Click "दवा ले ली (Mark Taken)" and witness celebratory confetti and status update. Next, switch to "Appointments" and show upcoming appointment with Dr. Sharma, with audio playback and notes. | *"Here in the medicine manager, seniors have large, unambiguous buttons to mark doses as taken. We can also organize doctor visits with date, time, and clinical preparation notes, with zero fake claims of live hospital booking."* | Functional feature logic, honest status indicators, accessibility touch targets >= 48px. |
| **1:50 – 2:20** | **Smart Message Reader & Recovery Handling** | Switch to the "More" tab -> "Message Reader". Select the message from daughter Priya. Tap "बोलकर सुनाएं" (Read Aloud) to hear TTS narration. Tap "सरल सारांश" (AI Summary) to see a simplified bullet point. Demonstrate error recovery by typing in the transcript edit box to fix a misheard word. | *"Family messages can be overwhelming for older eyes. SunoSathi reads them aloud and provides a one-sentence simple summary. If a voice transcription is ever misheard in noisy settings, the user can easily tap to correct or use the manual form."* | Breadth of functionality, AI text simplification, error recovery & manual fallbacks. |
| **2:20 – 2:45** | **Accessibility, Privacy & Closing Impact** | Toggle the "High Contrast Mode" (yellow-on-black WCAG AAA). Switch font scale to "Extra Large". Open Settings to show the local activity history log and "डेटा रीसेट" (Reset Data) button. Conclude with value proposition. | *"With high contrast mode, dynamic font scaling, and 100% on-device privacy, SunoSathi gives our elders the independence, dignity, and care they deserve. Technology made as simple as speaking. Thank you!"* | Inclusive design, social impact, honest data boundaries. |

---

### Recording Checklist
- [x] Verified microphone permissions and Web Speech Synthesis audio output.
- [x] Screen size tested at both mobile viewport (390px) and desktop resolution.
- [x] Evaluator Demo Scenarios bar pinned at top for reliable instant triggering of all test phrases.
- [x] Zero real user phone numbers or secrets displayed (synthetic sample data only).
- [x] Clear captions and voice volume balanced.
