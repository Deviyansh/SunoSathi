// Speech Service for Speech-to-Text (STT) and Text-to-Speech (TTS)

export interface SpeechRecognitionHandlers {
  onStart?: () => void;
  onResult?: (transcript: string, isFinal: boolean) => void;
  onError?: (error: string) => void;
  onEnd?: () => void;
}

export class SpeechService {
  private static instance: SpeechService;
  private recognition: any = null;
  private isListening: boolean = false;
  private currentUtterance: SpeechSynthesisUtterance | null = null;
  private voices: SpeechSynthesisVoice[] = [];

  private constructor() {
    if (typeof window !== 'undefined') {
      const SpeechRecognition =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        this.recognition = new SpeechRecognition();
        this.recognition.continuous = false;
        this.recognition.interimResults = true;
        this.recognition.maxAlternatives = 1;
      }

      if ('speechSynthesis' in window) {
        this.loadVoices();
        window.speechSynthesis.onvoiceschanged = () => {
          this.loadVoices();
        };
      }
    }
  }

  public static getInstance(): SpeechService {
    if (!SpeechService.instance) {
      SpeechService.instance = new SpeechService();
    }
    return SpeechService.instance;
  }

  private loadVoices() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.voices = window.speechSynthesis.getVoices();
    }
  }

  public isSpeechRecognitionSupported(): boolean {
    return !!this.recognition;
  }

  public isSpeechSynthesisSupported(): boolean {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  }

  public startListening(lang: 'hi' | 'en' | 'hinglish', handlers: SpeechRecognitionHandlers): boolean {
    if (!this.recognition) {
      handlers.onError?.('speech_not_supported');
      return false;
    }

    if (this.isListening) {
      try {
        this.recognition.stop();
      } catch {}
    }

    // hi-IN for Hindi/Hinglish, en-IN for English
    this.recognition.lang = lang === 'en' ? 'en-IN' : 'hi-IN';

    this.recognition.onstart = () => {
      this.isListening = true;
      handlers.onStart?.();
    };

    this.recognition.onresult = (event: any) => {
      let interimTranscript = '';
      let finalTranscript = '';

      for (let i = event.resultIndex; i < event.results.length; ++i) {
        if (event.results[i].isFinal) {
          finalTranscript += event.results[i][0].transcript;
        } else {
          interimTranscript += event.results[i][0].transcript;
        }
      }

      const transcript = finalTranscript || interimTranscript;
      handlers.onResult?.(transcript, !!finalTranscript);
    };

    this.recognition.onerror = (event: any) => {
      this.isListening = false;
      const errorMsg = event.error || 'speech_error';
      handlers.onError?.(errorMsg);
    };

    this.recognition.onend = () => {
      this.isListening = false;
      handlers.onEnd?.();
    };

    try {
      this.recognition.start();
      return true;
    } catch (err: any) {
      console.warn('Recognition start exception:', err);
      handlers.onError?.(err?.message || 'cannot_start_microphone');
      return false;
    }
  }

  public stopListening() {
    if (this.recognition && this.isListening) {
      try {
        this.recognition.stop();
      } catch (e) {
        console.warn('Error stopping recognition', e);
      }
      this.isListening = false;
    }
  }

  public speak(
    text: string,
    lang: 'hi' | 'en' | 'hinglish',
    rate: number = 0.9,
    onEnd?: () => void
  ): void {
    if (!this.isSpeechSynthesisSupported()) {
      onEnd?.();
      return;
    }

    this.stopSpeaking();

    const utterance = new SpeechSynthesisUtterance(text);
    this.currentUtterance = utterance;

    // Select the best voice for Indian languages
    const targetLangCode = lang === 'en' ? 'en' : 'hi';
    const preferredVoice = this.voices.find(
      (v) =>
        (v.lang.toLowerCase().startsWith(targetLangCode) ||
          v.lang.toLowerCase().includes('in')) &&
        (v.name.includes('India') || v.name.includes('Google') || v.name.includes('Natural'))
    ) || this.voices.find((v) => v.lang.toLowerCase().startsWith(targetLangCode)) || this.voices[0];

    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    utterance.lang = lang === 'en' ? 'en-IN' : 'hi-IN';
    utterance.rate = Math.max(0.7, Math.min(1.2, rate)); // comfortable for seniors
    utterance.pitch = 1.0;

    utterance.onend = () => {
      this.currentUtterance = null;
      onEnd?.();
    };

    utterance.onerror = (e) => {
      console.warn('SpeechSynthesis error:', e);
      this.currentUtterance = null;
      onEnd?.();
    };

    try {
      window.speechSynthesis.speak(utterance);
    } catch (err) {
      console.warn('SpeechSynthesis speak failed', err);
      onEnd?.();
    }
  }

  public stopSpeaking() {
    if (this.isSpeechSynthesisSupported()) {
      try {
        window.speechSynthesis.cancel();
      } catch {}
      this.currentUtterance = null;
    }
  }

  public isSpeaking(): boolean {
    if (!this.isSpeechSynthesisSupported()) return false;
    return window.speechSynthesis.speaking;
  }
}

export const speechService = SpeechService.getInstance();
