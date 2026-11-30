import React, { useState } from 'react';
import { useVoice } from '../voice/VoiceContext';
import { useLanguage } from '../i18n/LanguageContext';
import { VoiceVisualizer } from '../voice/VoiceVisualizer';
import {
  Mic,
  MicOff,
  X,
  Volume2,
  Square,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  Edit2,
  Send,
  HelpCircle,
} from 'lucide-react';

export const VoiceModal: React.FC = () => {
  const {
    state,
    transcript,
    setTranscript,
    assistantResponse,
    clarificationSlot,
    confirmationData,
    isModalOpen,
    isSpeaking,
    isSimulatedMode,
    errorMessage,
    closeVoiceModal,
    startListening,
    stopListening,
    confirmAction,
    cancelAction,
    replayAudio,
    stopAudio,
    submitManualText,
  } = useVoice();

  const { t, language } = useLanguage();

  const [isEditingTranscript, setIsEditingTranscript] = useState(false);
  const [editedText, setEditedText] = useState('');
  const [manualInput, setManualInput] = useState('');

  if (!isModalOpen) return null;

  const handleStartEdit = () => {
    setEditedText(transcript);
    setIsEditingTranscript(true);
  };

  const handleSaveEdit = () => {
    setIsEditingTranscript(false);
    if (editedText.trim()) {
      setTranscript(editedText);
      submitManualText(editedText);
    }
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (manualInput.trim()) {
      submitManualText(manualInput);
      setManualInput('');
    }
  };

  const stateLabels: Record<string, { label: string; color: string; bg: string }> = {
    idle: { label: t('tapToSpeak'), color: 'text-slate-700', bg: 'bg-slate-100' },
    listening: { label: t('listening'), color: 'text-blue-800 font-bold', bg: 'bg-blue-100' },
    transcribing: { label: t('transcribing'), color: 'text-indigo-800 font-bold', bg: 'bg-indigo-100' },
    understanding: { label: t('processing'), color: 'text-purple-800 font-bold', bg: 'bg-purple-100' },
    clarifying: { label: 'जानकारी चाहिए (Needs Clarification)', color: 'text-amber-800 font-bold', bg: 'bg-amber-100' },
    awaiting_confirmation: { label: 'कृपया पुष्टि करें (Please Confirm)', color: 'text-sathiblue-900 font-bold', bg: 'bg-blue-100' },
    executing: { label: 'सेव किया जा रहा है...', color: 'text-emerald-800 font-bold', bg: 'bg-emerald-100' },
    success: { label: 'सफल (Completed)', color: 'text-emerald-800 font-bold', bg: 'bg-emerald-100' },
    cancelled: { label: 'रद्द किया गया (Cancelled)', color: 'text-slate-700 font-bold', bg: 'bg-slate-200' },
    error: { label: 'त्रुटि (Error / Recovery)', color: 'text-rose-800 font-bold', bg: 'bg-rose-100' },
  };

  const currentStateMeta = stateLabels[state] || stateLabels.idle;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="voice-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/70 backdrop-blur-sm animate-fadeIn"
    >
      <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden border border-slate-200 flex flex-col max-h-[92vh]">
        {/* Top bar with Title & Close button */}
        <div className="px-5 py-4 bg-gradient-to-r from-sathiblue-800 to-sathiblue-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
              <Mic className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 id="voice-modal-title" className="text-lg font-bold">
                सुनो साथी वॉइस असिस्टेंट
              </h2>
              <p className="text-xs text-blue-200">Voice Conversation Shell</p>
            </div>
          </div>
          <button
            onClick={closeVoiceModal}
            aria-label="बंद करें (Close)"
            className="p-2 min-w-[44px] min-h-[44px] rounded-full hover:bg-white/20 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content body */}
        <div className="p-5 overflow-y-auto flex-1 space-y-4">
          {/* Status Badge */}
          <div className="flex items-center justify-center">
            <span
              className={`px-4 py-1.5 rounded-full text-sm flex items-center gap-2 border border-slate-200 shadow-sm ${currentStateMeta.bg} ${currentStateMeta.color}`}
            >
              <span className="w-2.5 h-2.5 rounded-full bg-current animate-ping" />
              {currentStateMeta.label}
            </span>
          </div>

          {/* Voice Visualizer */}
          <VoiceVisualizer state={state} isSimulated={isSimulatedMode} />

          {/* User's spoken transcript */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 relative">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                आपने कहा (What you said):
              </span>
              {transcript && !isEditingTranscript && (
                <button
                  onClick={handleStartEdit}
                  className="text-xs text-sathiblue-700 hover:text-sathiblue-900 font-bold flex items-center gap-1 min-h-[32px] px-2 rounded-lg hover:bg-slate-200"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                  {t('editTranscript')}
                </button>
              )}
            </div>

            {isEditingTranscript ? (
              <div className="space-y-2">
                <input
                  type="text"
                  value={editedText}
                  onChange={(e) => setEditedText(e.target.value)}
                  className="w-full text-base p-2.5 border-2 border-sathiblue-500 rounded-xl bg-white focus:outline-none"
                  autoFocus
                />
                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => setIsEditingTranscript(false)}
                    className="px-3 py-1.5 text-xs font-semibold rounded-lg text-slate-600 bg-slate-200 hover:bg-slate-300"
                  >
                    रद्द
                  </button>
                  <button
                    onClick={handleSaveEdit}
                    className="px-3 py-1.5 text-xs font-bold rounded-lg text-white bg-sathiblue-700 hover:bg-sathiblue-800"
                  >
                    लागू करें
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-base sm:text-lg font-medium text-slate-800 italic min-h-[28px]">
                {transcript || (
                  <span className="text-slate-400 not-italic">
                    {state === 'listening' ? 'कृपया अपनी आवाज़ में बोलें...' : 'कोई आवाज़ दर्ज नहीं हुई'}
                  </span>
                )}
              </p>
            )}
          </div>

          {/* Assistant's Response & Spoken Voice Feedback */}
          {assistantResponse && (
            <div className="bg-blue-50/90 border border-blue-200 rounded-2xl p-4 shadow-sm space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-sathiblue-800 uppercase tracking-wider flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-sathiblue-600" />
                  सुनो साथी का उत्तर (SunoSathi Response):
                </span>
                <div className="flex items-center gap-1">
                  {isSpeaking ? (
                    <button
                      onClick={stopAudio}
                      className="text-xs font-bold text-rose-700 hover:bg-rose-100 p-1.5 rounded-lg flex items-center gap-1 min-h-[36px]"
                    >
                      <Square className="w-3.5 h-3.5 fill-current" />
                      {t('stopSpeech')}
                    </button>
                  ) : (
                    <button
                      onClick={replayAudio}
                      className="text-xs font-bold text-sathiblue-700 hover:bg-blue-100 p-1.5 rounded-lg flex items-center gap-1 min-h-[36px]"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      {t('replay')}
                    </button>
                  )}
                </div>
              </div>
              <p className="text-base sm:text-lg font-bold text-sathiblue-950 leading-relaxed">
                {assistantResponse}
              </p>
            </div>
          )}

          {/* Error Message */}
          {errorMessage && (
            <div className="bg-rose-50 border border-rose-200 rounded-2xl p-4 text-rose-800 flex items-start gap-3">
              <AlertCircle className="w-6 h-6 text-rose-600 shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="font-bold">{errorMessage}</p>
                <p className="text-xs mt-1 text-rose-700">
                  नीचे दिए गए माइक्रोफोन बटन से पुनः प्रयास करें, या लिखकर दर्ज करें।
                </p>
              </div>
            </div>
          )}

          {/* Awaiting Confirmation Card */}
          {confirmationData && (
            <div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-4 space-y-3 shadow-md animate-fadeIn">
              <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
                <HelpCircle className="w-5 h-5 text-amber-700 shrink-0" />
                <span>{confirmationData.title}</span>
              </div>
              <p className="text-base text-slate-800 font-semibold">
                {language === 'hi'
                  ? confirmationData.summaryHi
                  : language === 'hinglish'
                  ? confirmationData.summaryHinglish
                  : confirmationData.summaryEn}
              </p>
              <div className="grid grid-cols-2 gap-3 pt-1">
                <button
                  onClick={cancelAction}
                  className="py-3 px-4 rounded-xl border-2 border-slate-300 bg-white hover:bg-slate-100 text-slate-700 font-bold text-base min-h-[50px] shadow-sm transition-all"
                >
                  {t('cancel')}
                </button>
                <button
                  onClick={confirmAction}
                  className="py-3 px-4 rounded-xl bg-sathigreen-600 hover:bg-sathigreen-700 text-white font-extrabold text-base min-h-[50px] shadow-md flex items-center justify-center gap-2 transition-all"
                >
                  <CheckCircle2 className="w-5 h-5" />
                  {t('confirm')}
                </button>
              </div>
            </div>
          )}

          {/* Manual Input Fallback */}
          <form onSubmit={handleManualSubmit} className="pt-2">
            <label htmlFor="manual-voice-input" className="block text-xs font-bold text-slate-600 mb-1">
              माइक काम न करने पर लिखकर भेजें (Type alternative):
            </label>
            <div className="flex items-center gap-2">
              <input
                id="manual-voice-input"
                type="text"
                value={manualInput}
                onChange={(e) => setManualInput(e.target.value)}
                placeholder='उदा. "मेरी BP की दवा सुबह 9 बजे याद दिलाना"'
                className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-sathiblue-500"
              />
              <button
                type="submit"
                aria-label="Send text"
                className="p-2.5 bg-sathiblue-700 hover:bg-sathiblue-800 text-white rounded-xl min-h-[44px] min-w-[44px] flex items-center justify-center shadow-sm"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>

        {/* Footer Microphone Controls */}
        <div className="px-5 py-4 bg-slate-100 border-t border-slate-200 flex items-center justify-between gap-3">
          <button
            onClick={cancelAction}
            className="px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-200 text-slate-700 text-sm font-bold min-h-[48px]"
          >
            {t('cancel')}
          </button>

          {/* Big central Mic button */}
          <button
            onClick={state === 'listening' ? stopListening : startListening}
            aria-label={state === 'listening' ? 'सुनना रोकें' : 'बोलना शुरू करें'}
            className={`flex-1 flex items-center justify-center gap-2.5 py-3 px-5 rounded-2xl text-base font-extrabold text-white shadow-lg transition-all min-h-[56px] ${
              state === 'listening'
                ? 'bg-rose-600 hover:bg-rose-700 ring-4 ring-rose-200 animate-pulse'
                : 'bg-sathiblue-700 hover:bg-sathiblue-800 ring-4 ring-blue-100'
            }`}
          >
            {state === 'listening' ? (
              <>
                <Square className="w-5 h-5 fill-current" />
                <span>सुनना रोकें (Tap when done)</span>
              </>
            ) : (
              <>
                <Mic className="w-6 h-6" />
                <span>{t('tapToSpeak')}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
