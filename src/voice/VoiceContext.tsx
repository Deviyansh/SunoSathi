import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import {
  VoiceState,
  ClarificationSlot,
  ConfirmationData,
  VoiceConversationTurn,
} from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { speechService } from './SpeechService';
import { IntentEngine, IntentAnalysisResult } from './IntentEngine';
import { logActivityEvent } from '../data/storage';

interface VoiceContextType {
  state: VoiceState;
  transcript: string;
  setTranscript: (text: string) => void;
  assistantResponse: string;
  clarificationSlot: ClarificationSlot | null;
  confirmationData: ConfirmationData | null;
  isModalOpen: boolean;
  history: VoiceConversationTurn[];
  isSpeaking: boolean;
  isSimulatedMode: boolean;
  errorMessage: string | null;

  openVoiceModal: (presetPhrase?: string) => void;
  closeVoiceModal: () => void;
  startListening: () => void;
  stopListening: () => void;
  confirmAction: () => void;
  cancelAction: () => void;
  replayAudio: () => void;
  stopAudio: () => void;
  submitManualText: (text: string) => void;

  // callbacks to connect with app features
  onReminderSaved?: (reminder: any) => void;
  onAppointmentSaved?: (appointment: any) => void;
  onEmergencyTriggered?: (contact: string) => void;
  onMessageReadRequested?: (sender: string) => void;
  onMedicineMarkedTaken?: () => void;
}

const VoiceContext = createContext<VoiceContextType | undefined>(undefined);

export const VoiceProvider: React.FC<{
  children: React.ReactNode;
  onReminderSaved?: (reminder: any) => void;
  onAppointmentSaved?: (appointment: any) => void;
  onEmergencyTriggered?: (contact: string) => void;
  onMessageReadRequested?: (sender: string) => void;
  onMedicineMarkedTaken?: () => void;
}> = ({
  children,
  onReminderSaved,
  onAppointmentSaved,
  onEmergencyTriggered,
  onMessageReadRequested,
  onMedicineMarkedTaken,
}) => {
  const { language, t } = useLanguage();
  const [state, setState] = useState<VoiceState>('idle');
  const [transcript, setTranscript] = useState<string>('');
  const [assistantResponse, setAssistantResponse] = useState<string>('');
  const [clarificationSlot, setClarificationSlot] = useState<ClarificationSlot | null>(null);
  const [confirmationData, setConfirmationData] = useState<ConfirmationData | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [history, setHistory] = useState<VoiceConversationTurn[]>([]);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [isSimulatedMode, setIsSimulatedMode] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Maintain conversation context for multi-turn clarifications
  const contextRef = useRef<{
    pendingIntent?: any;
    accumulatedSlots?: any;
  }>({});

  const speakText = (text: string, onEnd?: () => void) => {
    setIsSpeaking(true);
    speechService.speak(text, language, 0.9, () => {
      setIsSpeaking(false);
      onEnd?.();
    });
  };

  const stopAudio = () => {
    speechService.stopSpeaking();
    setIsSpeaking(false);
  };

  const replayAudio = () => {
    if (assistantResponse) {
      speakText(assistantResponse);
    }
  };

  const openVoiceModal = (presetPhrase?: string) => {
    setIsModalOpen(true);
    setErrorMessage(null);
    contextRef.current = {};

    if (presetPhrase) {
      // Simulate speech for demo / fast testing without microphone dependency
      setIsSimulatedMode(true);
      setTranscript(presetPhrase);
      setState('transcribing');

      setTimeout(() => {
        processRecognizedText(presetPhrase);
      }, 700);
    } else {
      setIsSimulatedMode(false);
      startListening();
    }
  };

  const closeVoiceModal = () => {
    speechService.stopListening();
    speechService.stopSpeaking();
    setIsModalOpen(false);
    setState('idle');
    setTranscript('');
    setAssistantResponse('');
    setClarificationSlot(null);
    setConfirmationData(null);
    contextRef.current = {};
  };

  const startListening = () => {
    setErrorMessage(null);
    setState('listening');
    setTranscript('');

    const supported = speechService.startListening(language, {
      onStart: () => {
        setState('listening');
      },
      onResult: (currentText, isFinal) => {
        setTranscript(currentText);
        if (isFinal) {
          setState('transcribing');
          processRecognizedText(currentText);
        }
      },
      onError: (err) => {
        console.warn('Voice error:', err);
        if (err === 'not-allowed' || err === 'permission-denied') {
          setErrorMessage(t('micDenied'));
        } else if (err === 'no-speech') {
          setErrorMessage(t('speechError'));
        } else {
          setErrorMessage(t('speechError'));
        }
        setState('error');
      },
      onEnd: () => {
        // if still in listening state and no transcript, show gentle prompt
        setState((prev) => (prev === 'listening' ? 'idle' : prev));
      },
    });

    if (!supported) {
      // Fallback: Browser does not support SpeechRecognition or denied
      setIsSimulatedMode(true);
      setState('idle');
      setErrorMessage(t('micDenied'));
    }
  };

  const stopListening = () => {
    speechService.stopListening();
    if (transcript.trim()) {
      processRecognizedText(transcript);
    } else {
      setState('idle');
    }
  };

  const processRecognizedText = (rawText: string) => {
    setState('understanding');
    logActivityEvent('voice_request', `आवाज़ द्वारा बोला गया: "${rawText}"`);

    const turn: VoiceConversationTurn = {
      id: 'turn-' + Date.now(),
      speaker: 'user',
      text: rawText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setHistory((prev) => [...prev, turn]);

    const result: IntentAnalysisResult = IntentEngine.analyze(rawText, contextRef.current);

    // Save intent and slots in context
    if (result.intent !== 'cancel' && result.intent !== 'confirm') {
      contextRef.current.pendingIntent = result.intent;
      contextRef.current.accumulatedSlots = {
        ...(contextRef.current.accumulatedSlots || {}),
        ...result.slots,
      };
    }

    // 1. Clarification needed
    if (result.clarificationNeeded) {
      setState('clarifying');
      setClarificationSlot(result.clarificationNeeded);
      const question =
        language === 'hi'
          ? result.clarificationNeeded.questionHi
          : language === 'hinglish'
          ? result.clarificationNeeded.questionHinglish
          : result.clarificationNeeded.questionEn;

      setAssistantResponse(question);
      speakText(question);
      return;
    }

    // 2. Confirmation ready
    if (result.confirmationReady) {
      setState('awaiting_confirmation');
      setConfirmationData(result.confirmationReady);
      const summary =
        language === 'hi'
          ? result.confirmationReady.summaryHi
          : language === 'hinglish'
          ? result.confirmationReady.summaryHinglish
          : result.confirmationReady.summaryEn;

      setAssistantResponse(summary);
      speakText(summary);
      return;
    }

    // 3. Direct response or action
    if (result.directResponse) {
      setState('success');
      const response =
        language === 'hi'
          ? result.directResponse.textHi
          : language === 'hinglish'
          ? result.directResponse.textHinglish
          : result.directResponse.textEn;

      setAssistantResponse(response);
      speakText(response);

      if (result.intent === 'mark_taken') {
        onMedicineMarkedTaken?.();
      }
      return;
    }

    // 4. Cancel
    if (result.intent === 'cancel') {
      cancelAction();
      return;
    }

    // 5. Confirm
    if (result.intent === 'confirm') {
      confirmAction();
      return;
    }
  };

  const confirmAction = () => {
    if (!confirmationData) {
      const resp = t('confirm');
      setAssistantResponse(resp);
      speakText(resp);
      return;
    }

    setState('executing');

    setTimeout(() => {
      if (confirmationData.type === 'create_reminder') {
        const payload = confirmationData.payload;
        onReminderSaved?.(payload);
        const successMsg = t('savedMedicineSuccess');
        setAssistantResponse(successMsg);
        speakText(successMsg);
        logActivityEvent('reminder_created', `दवा रिमाइंडर सुरक्षित: ${payload.label} (${payload.time})`);
      } else if (confirmationData.type === 'create_appointment') {
        const payload = confirmationData.payload;
        onAppointmentSaved?.(payload);
        const successMsg = t('savedAppointmentSuccess');
        setAssistantResponse(successMsg);
        speakText(successMsg);
        logActivityEvent('appointment_created', `अपॉइंटमेंट सुरक्षित: ${payload.doctorName} (${payload.date})`);
      } else if (confirmationData.type === 'emergency_call') {
        const contact = confirmationData.payload.contactName;
        onEmergencyTriggered?.(contact);
        const alertMsg = t('emergencySimulated');
        setAssistantResponse(alertMsg);
        speakText(alertMsg);
        logActivityEvent('emergency_call_initiated', `कॉल इनिशिएट की गई: ${contact}`);
      } else if (confirmationData.type === 'read_message') {
        const sender = confirmationData.payload.sender;
        onMessageReadRequested?.(sender);
        setState('success');
        return;
      }

      setState('success');
      setConfirmationData(null);
      contextRef.current = {};
    }, 600);
  };

  const cancelAction = () => {
    speechService.stopSpeaking();
    setState('cancelled');
    setConfirmationData(null);
    setClarificationSlot(null);
    contextRef.current = {};
    const cancelMsg =
      language === 'hi'
        ? 'रद्द कर दिया गया है। कोई बदलाव नहीं किया गया।'
        : language === 'hinglish'
        ? 'Cancel kar diya gaya hai. Koi change nahi hua.'
        : 'Action cancelled. No changes were made.';
    setAssistantResponse(cancelMsg);
    speakText(cancelMsg);
  };

  const submitManualText = (manualText: string) => {
    if (!manualText.trim()) return;
    setTranscript(manualText);
    processRecognizedText(manualText);
  };

  return (
    <VoiceContext.Provider
      value={{
        state,
        transcript,
        setTranscript,
        assistantResponse,
        clarificationSlot,
        confirmationData,
        isModalOpen,
        history,
        isSpeaking,
        isSimulatedMode,
        errorMessage,
        openVoiceModal,
        closeVoiceModal,
        startListening,
        stopListening,
        confirmAction,
        cancelAction,
        replayAudio,
        stopAudio,
        submitManualText,
        onReminderSaved,
        onAppointmentSaved,
        onEmergencyTriggered,
        onMessageReadRequested,
        onMedicineMarkedTaken,
      }}
    >
      {children}
    </VoiceContext.Provider>
  );
};

export const useVoice = () => {
  const context = useContext(VoiceContext);
  if (!context) {
    throw new Error('useVoice must be used within a VoiceProvider');
  }
  return context;
};
