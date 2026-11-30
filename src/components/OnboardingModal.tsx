import React, { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { SupportedLanguage } from '../types';
import { Mic, Heart, ShieldCheck, Check, ArrowRight, Volume2 } from 'lucide-react';

interface OnboardingModalProps {
  isOpen: boolean;
  onComplete: () => void;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({ isOpen, onComplete }) => {
  const { language, setLanguage, t } = useLanguage();
  const [step, setStep] = useState(1);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-md animate-fadeIn"
    >
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden border border-slate-200">
        {/* Step Indicator */}
        <div className="px-6 pt-6 pb-2 flex items-center justify-between">
          <div className="flex gap-1.5">
            {[1, 2, 3].map((s) => (
              <span
                key={s}
                className={`h-2 rounded-full transition-all duration-300 ${
                  s === step
                    ? 'w-8 bg-sathiblue-700'
                    : s < step
                    ? 'w-4 bg-emerald-500'
                    : 'w-2 bg-slate-300'
                }`}
              />
            ))}
          </div>
          <button
            onClick={onComplete}
            className="text-xs font-bold text-slate-500 hover:text-slate-800 p-2 min-h-[36px]"
          >
            स्किप करें (Skip)
          </button>
        </div>

        {/* Content based on step */}
        <div className="p-6 pt-2">
          {step === 1 && (
            <div className="space-y-4 text-center">
              <div className="w-20 h-20 mx-auto rounded-3xl bg-blue-100 flex items-center justify-center text-sathiblue-700 shadow-inner">
                <Heart className="w-10 h-10 text-sathiblue-700 fill-sathiblue-200" />
              </div>
              <div>
                <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                  नमस्ते! सुनो साथी में स्वागत है
                </h2>
                <p className="text-sm font-semibold text-sathiblue-700 mt-1">
                  "तकनीक को आपके अनुसार ढलना चाहिए"
                </p>
              </div>
              <p className="text-base text-slate-600 leading-relaxed">
                यह विशेष रूप से आपके लिए बनाया गया एक सरल आवाज़ साथी है। आप अपनी रोज़मर्रा की दवाइयां, डॉक्टर अपॉइंटमेंट और संदेश बिना किसी जटिल मेनू के सिर्फ बोलकर संभाल सकते हैं।
              </p>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="text-center">
                <h2 className="text-2xl font-black text-slate-900">
                  अपनी पसंदीदा भाषा चुनें
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Choose your preferred language for speaking and reading
                </p>
              </div>

              <div className="space-y-2.5 pt-2">
                {[
                  { id: 'hi' as SupportedLanguage, title: 'हिन्दी (Hindi)', desc: 'स्वाभाविक हिन्दी में बात करें' },
                  { id: 'hinglish' as SupportedLanguage, title: 'Hinglish', desc: 'Hindi + English natural mix' },
                  { id: 'en' as SupportedLanguage, title: 'English', desc: 'Simple English voice assistance' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setLanguage(opt.id)}
                    className={`w-full p-4 rounded-2xl border-2 text-left flex items-center justify-between transition-all min-h-[60px] ${
                      language === opt.id
                        ? 'border-sathiblue-600 bg-blue-50/70 shadow-sm'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div>
                      <p className="font-extrabold text-base text-slate-900">{opt.title}</p>
                      <p className="text-xs text-slate-500">{opt.desc}</p>
                    </div>
                    {language === opt.id && (
                      <div className="w-6 h-6 rounded-full bg-sathiblue-600 text-white flex items-center justify-center">
                        <Check className="w-4 h-4" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4 text-center">
              <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <div>
                <h2 className="text-2xl font-black text-slate-900">
                  माइक्रोफ़ोन और आपकी सुरक्षा
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Microphone Permission & Privacy Guarantee
                </p>
              </div>
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-left space-y-2 text-sm text-slate-700">
                <p className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold">✓</span>
                  <span><strong>केवल दबाने पर सुनता है:</strong> यह कभी भी बैकग्राउंड में आपकी बातें रिकॉर्ड नहीं करता।</span>
                </p>
                <p className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold">✓</span>
                  <span><strong>पुष्टि के बाद ही सेव:</strong> कोई भी दवा या अपॉइंटमेंट आपकी मंजूरी के बिना सेव नहीं होगा।</span>
                </p>
                <p className="flex items-start gap-2">
                  <span className="text-emerald-600 font-bold">✓</span>
                  <span><strong>पूर्ण गोपनीयता:</strong> आपका डेटा केवल आपके डिवाइस पर सुरक्षित रहता है।</span>
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer Navigation */}
        <div className="p-6 pt-0 flex gap-3">
          {step > 1 && (
            <button
              onClick={() => setStep(step - 1)}
              className="py-3 px-4 rounded-2xl border border-slate-300 text-slate-700 font-bold text-sm min-h-[48px] hover:bg-slate-100"
            >
              पीछे
            </button>
          )}
          <button
            onClick={() => {
              if (step < 3) {
                setStep(step + 1);
              } else {
                onComplete();
              }
            }}
            className="flex-1 py-3 px-5 rounded-2xl bg-sathiblue-700 hover:bg-sathiblue-800 text-white font-extrabold text-base min-h-[50px] shadow-lg flex items-center justify-center gap-2"
          >
            <span>{step === 3 ? 'शुरू करें (Get Started)' : 'आगे बढ़ें (Next)'}</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
