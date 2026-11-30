import React, { useState } from 'react';
import { MessageDemo } from '../../types';
import { useLanguage } from '../../i18n/LanguageContext';
import { useVoice } from '../../voice/VoiceContext';
import { speechService } from '../../voice/SpeechService';
import {
  MessageSquare,
  Volume2,
  Square,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Mic,
} from 'lucide-react';

interface MessageReaderProps {
  messages: MessageDemo[];
  onMarkAsRead: (id: string) => void;
}

export const MessageReader: React.FC<MessageReaderProps> = ({ messages, onMarkAsRead }) => {
  const { t, language } = useLanguage();
  const { openVoiceModal } = useVoice();
  const [selectedMessage, setSelectedMessage] = useState<MessageDemo | null>(messages[0] || null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showSummary, setShowSummary] = useState(false);

  const handleReadAloud = (msg: MessageDemo) => {
    setSelectedMessage(msg);
    onMarkAsRead(msg.id);
    setIsPlaying(true);

    const intro =
      language === 'hi'
        ? `${msg.sender} का संदेश: `
        : language === 'hinglish'
        ? `${msg.sender} ka message: `
        : `Message from ${msg.sender}: `;

    const contentToRead = showSummary ? `${intro} संक्षेप में: ${msg.summary}` : `${intro} ${msg.body}`;

    speechService.speak(contentToRead, language, 0.9, () => {
      setIsPlaying(false);
    });
  };

  const handleStopAudio = () => {
    speechService.stopSpeaking();
    setIsPlaying(false);
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-5 rounded-3xl border border-slate-200 shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <MessageSquare className="w-7 h-7 text-sathiblue-700" />
            <h2 className="text-2xl font-black text-slate-900">
              स्मार्ट संदेश पाठक (Message Reader)
            </h2>
          </div>
          <p className="text-sm text-slate-600 mt-0.5">
            पारिवारिक संदेश और जरूरी सूचनाएं बोलकर सुनें
          </p>
        </div>

        <button
          onClick={() => openVoiceModal('Mummy ka message padh kar sunao')}
          className="py-2.5 px-4 rounded-xl bg-sathiblue-700 hover:bg-sathiblue-800 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm min-h-[46px]"
        >
          <Mic className="w-4 h-4" />
          <span>बोलें: "मैसेज पढ़कर सुनाओ"</span>
        </button>
      </div>

      {/* Honest Prototype Label */}
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3 text-amber-950">
        <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        <div className="text-xs sm:text-sm">
          <p className="font-bold">नमूना इनबॉक्स — डेमो मोड (Sample Inbox Demo)</p>
          <p className="text-amber-900/90 mt-0.5">
            गोपनीयता सुरक्षा के लिए यह सुरक्षित कृत्रिम (Synthetic) संदेश दिखाता है। आपकी निजी चैट या बैंक विवरण कभी सार्वजनिक नहीं होते।
          </p>
        </div>
      </div>

      {/* Main message viewer */}
      {selectedMessage && (
        <div className="p-6 rounded-3xl border-2 border-sathiblue-300 bg-white shadow-md space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="text-4xl p-2 bg-slate-100 rounded-2xl">
                {selectedMessage.senderAvatar || '💬'}
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-black text-slate-900">
                    {selectedMessage.sender}
                  </h3>
                  <span className="text-xs bg-slate-100 text-slate-600 font-bold px-2 py-0.5 rounded-full border border-slate-300">
                    {selectedMessage.senderRelation}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  {selectedMessage.timestamp}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {isPlaying ? (
                <button
                  onClick={handleStopAudio}
                  className="py-2.5 px-4 bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-bold text-xs sm:text-sm flex items-center gap-1.5 shadow-md min-h-[44px]"
                >
                  <Square className="w-4 h-4 fill-current" />
                  <span>{t('stopSpeech')}</span>
                </button>
              ) : (
                <button
                  onClick={() => handleReadAloud(selectedMessage)}
                  className="py-2.5 px-4 bg-sathiblue-700 hover:bg-sathiblue-800 text-white rounded-xl font-bold text-xs sm:text-sm flex items-center gap-1.5 shadow-md min-h-[44px]"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>{t('readAloud')}</span>
                </button>
              )}
            </div>
          </div>

          {/* Toggle between Full Text and AI Summary */}
          <div className="flex items-center gap-2 pt-2">
            <button
              onClick={() => setShowSummary(false)}
              className={`py-1.5 px-3 rounded-lg text-xs font-bold transition-all ${
                !showSummary
                  ? 'bg-sathiblue-100 text-sathiblue-800 border border-sathiblue-300'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              मूल संदेश (Full Text)
            </button>
            <button
              onClick={() => setShowSummary(true)}
              className={`py-1.5 px-3 rounded-lg text-xs font-bold transition-all flex items-center gap-1 ${
                showSummary
                  ? 'bg-amber-100 text-amber-900 border border-amber-300'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>सरल सारांश (AI Summary)</span>
            </button>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-slate-800 leading-relaxed text-base sm:text-lg">
            {showSummary ? (
              <div className="space-y-1">
                <span className="text-xs font-bold text-amber-800 uppercase tracking-wider block">
                  बुजुर्गों के लिए आसान सारांश:
                </span>
                <p className="font-semibold text-slate-900">{selectedMessage.summary}</p>
              </div>
            ) : (
              <p>{selectedMessage.body}</p>
            )}
          </div>
        </div>
      )}

      {/* List of sample messages */}
      <div className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-slate-800">
          सभी संदेश ({messages.length})
        </h3>
        <div className="space-y-2.5">
          {messages.map((msg) => {
            const isSelected = selectedMessage?.id === msg.id;
            return (
              <div
                key={msg.id}
                onClick={() => {
                  setSelectedMessage(msg);
                  onMarkAsRead(msg.id);
                }}
                className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex items-center justify-between gap-3 ${
                  isSelected
                    ? 'border-sathiblue-600 bg-blue-50/60 shadow-sm'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl p-2 bg-slate-100 rounded-xl">
                    {msg.senderAvatar || '💬'}
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-bold text-base text-slate-900">{msg.sender}</p>
                      {msg.readStatus === 'unread' && (
                        <span className="w-2 h-2 rounded-full bg-blue-600" />
                      )}
                    </div>
                    <p className="text-xs text-slate-500 line-clamp-1">{msg.preview}</p>
                  </div>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleReadAloud(msg);
                  }}
                  className="p-2 text-sathiblue-700 hover:bg-blue-100 rounded-xl min-h-[44px] min-w-[44px] flex items-center justify-center shrink-0"
                  title="बोलकर सुनें"
                >
                  <Volume2 className="w-5 h-5" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
