import React, { useState, useEffect } from 'react';
import { AlertTriangle, PhoneCall, X, ShieldAlert } from 'lucide-react';
import { TrustedContact } from '../../types';
import { useLanguage } from '../../i18n/LanguageContext';
import { speechService } from '../../voice/SpeechService';

interface SOSModalProps {
  isOpen: boolean;
  onClose: () => void;
  primaryContact?: TrustedContact;
}

export const SOSModal: React.FC<SOSModalProps> = ({ isOpen, onClose, primaryContact }) => {
  const { language } = useLanguage();
  const [countdown, setCountdown] = useState(5);
  const [isCalling, setIsCalling] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isOpen && countdown > 0 && !isCalling) {
      timer = setTimeout(() => {
        setCountdown((c) => c - 1);
      }, 1000);
    } else if (isOpen && countdown === 0 && !isCalling) {
      handleInitiateCall();
    }
    return () => clearTimeout(timer);
  }, [isOpen, countdown, isCalling]);

  useEffect(() => {
    if (isOpen) {
      setCountdown(5);
      setIsCalling(false);
      // Voice alert
      speechService.speak(
        language === 'hi'
          ? 'आपातकालीन सहायता सक्रिय की जा रही है। रद्द करने के लिए लाल बटन दबाएं।'
          : 'Emergency alert initiating. Tap cancel to abort.',
        language,
        0.9
      );
    }
  }, [isOpen, language]);

  if (!isOpen) return null;

  const handleInitiateCall = () => {
    setIsCalling(true);
    speechService.speak(
      language === 'hi'
        ? `${primaryContact?.name || 'परिवार'} को कॉल लगाया जा रहा है।`
        : `Calling ${primaryContact?.name || 'Emergency contact'}.`,
      language,
      0.9
    );

    // If device supports tel: URI, trigger it safely
    if (primaryContact?.phone) {
      window.location.href = `tel:${primaryContact.phone.replace(/\s+/g, '')}`;
    }
  };

  return (
    <div
      role="alertdialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-red-950/80 backdrop-blur-md animate-fadeIn"
    >
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 border-4 border-rose-600 text-center space-y-5">
        <div className="w-24 h-24 mx-auto rounded-full bg-rose-100 flex items-center justify-center text-rose-600 animate-pulse">
          <AlertTriangle className="w-12 h-12" />
        </div>

        <div>
          <span className="text-xs font-black tracking-wider uppercase px-3 py-1 bg-rose-100 text-rose-800 rounded-full border border-rose-300">
            आपातकालीन सहायता (Emergency SOS)
          </span>
          <h2 className="text-2xl font-black text-slate-900 mt-2">
            {isCalling ? 'कॉल मिलाया जा रहा है...' : 'तुरंत कॉल कनेक्ट हो रहा है'}
          </h2>
          <p className="text-base text-slate-600 mt-1">
            {primaryContact
              ? `${primaryContact.name} (${primaryContact.phone})`
              : 'परिवार के विश्वसनीय संपर्क को सूचना'}
          </p>
        </div>

        {!isCalling ? (
          <div className="space-y-3">
            <div className="text-5xl font-black text-rose-600 font-mono">
              {countdown}s
            </div>
            <p className="text-xs text-slate-500">
              गलती से दबने पर नीचे दिए गए बटन से तुरंत रद्द करें
            </p>
            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                onClick={onClose}
                className="py-3 px-4 rounded-2xl border-2 border-slate-300 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-base min-h-[52px]"
              >
                रद्द करें (Cancel)
              </button>
              <button
                onClick={handleInitiateCall}
                className="py-3 px-4 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-base min-h-[52px] shadow-lg flex items-center justify-center gap-2"
              >
                <PhoneCall className="w-5 h-5" />
                <span>अभी कॉल करें</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="p-4 bg-emerald-50 border border-emerald-300 rounded-2xl text-emerald-800 text-sm font-semibold">
              ✓ फोन डायलर खोला गया है। डेमो मोड में संपर्क विवरण सुरक्षित हैं।
            </div>
            <button
              onClick={onClose}
              className="w-full py-3 px-4 rounded-2xl bg-slate-800 hover:bg-slate-900 text-white font-bold text-base min-h-[50px]"
            >
              वापस जाएं (Done)
            </button>
          </div>
        )}

        {/* Honest Emergency Boundary Label */}
        <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-[11px] text-slate-500 leading-tight">
          <strong>डेमो सीमा (Demo Mode):</strong> यह केवल आपके द्वारा जोड़े गए विश्वसनीय संपर्कों को कॉल लगाता है। 112 या पुलिस को सीधे कॉल नहीं करता।
        </div>
      </div>
    </div>
  );
};
