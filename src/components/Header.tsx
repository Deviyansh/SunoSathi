import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { SupportedLanguage, TextScale } from '../types';
import { Volume2, VolumeX, Eye, Type, Settings } from 'lucide-react';

interface HeaderProps {
  textScale: TextScale;
  setTextScale: (scale: TextScale) => void;
  highContrast: boolean;
  setHighContrast: (val: boolean) => void;
  speechEnabled: boolean;
  setSpeechEnabled: (val: boolean) => void;
  onOpenSettings: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  textScale,
  setTextScale,
  highContrast,
  setHighContrast,
  speechEnabled,
  setSpeechEnabled,
  onOpenSettings,
}) => {
  const { language, setLanguage, t } = useLanguage();

  const cycleTextScale = () => {
    if (textScale === 'normal') setTextScale('large');
    else if (textScale === 'large') setTextScale('extra-large');
    else setTextScale('normal');
  };

  return (
    <header className="bg-white/90 backdrop-blur border-b border-slate-200 sticky top-0 z-30 px-4 py-3 shadow-sm transition-colors">
      <div className="max-w-4xl mx-auto flex items-center justify-between gap-2">
        {/* Logo and Brand */}
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-sathiblue-700 flex items-center justify-center text-white shadow-md">
            <svg className="w-7 h-7" viewBox="0 0 100 100" fill="none">
              <circle cx="50" cy="50" r="45" fill="#0358A0" />
              <rect x="42" y="26" width="16" height="30" rx="8" fill="#FFFFFF"/>
              <path d="M33 44 C33 58, 67 58, 67 44" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round"/>
              <line x1="50" y1="58" x2="50" y2="74" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round"/>
              <line x1="36" y1="74" x2="64" y2="74" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round"/>
            </svg>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-extrabold text-sathiblue-900 tracking-tight">
                {t('appTitle')}
              </h1>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
                Senior First
              </span>
            </div>
            <p className="text-xs text-slate-500 hidden sm:block">
              {t('tagline')}
            </p>
          </div>
        </div>

        {/* Accessibility & Language Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Language Switcher */}
          <div className="bg-slate-100 p-0.5 rounded-xl border border-slate-300 flex items-center">
            <button
              onClick={() => setLanguage('hi')}
              aria-label="Hindi language"
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all min-h-[36px] ${
                language === 'hi'
                  ? 'bg-sathiblue-700 text-white shadow-sm'
                  : 'text-slate-700 hover:bg-slate-200'
              }`}
            >
              हिन्दी
            </button>
            <button
              onClick={() => setLanguage('hinglish')}
              aria-label="Hinglish language"
              className={`px-2 py-1.5 rounded-lg text-xs font-bold transition-all min-h-[36px] ${
                language === 'hinglish'
                  ? 'bg-sathiblue-700 text-white shadow-sm'
                  : 'text-slate-700 hover:bg-slate-200'
              }`}
            >
              Hinglish
            </button>
            <button
              onClick={() => setLanguage('en')}
              aria-label="English language"
              className={`px-2 py-1.5 rounded-lg text-xs font-bold transition-all min-h-[36px] ${
                language === 'en'
                  ? 'bg-sathiblue-700 text-white shadow-sm'
                  : 'text-slate-700 hover:bg-slate-200'
              }`}
            >
              EN
            </button>
          </div>

          {/* Quick Font Size Switcher */}
          <button
            onClick={cycleTextScale}
            title="अक्षर का आकार बदलें (Adjust Text Size)"
            aria-label="Change text size"
            className="p-2 min-w-[40px] min-h-[40px] rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 flex items-center justify-center gap-0.5 text-xs font-bold shadow-sm"
          >
            <Type className="w-4 h-4 text-sathiblue-700" />
            <span className="text-[11px]">
              {textScale === 'normal' ? '1x' : textScale === 'large' ? '1.2x' : '1.4x'}
            </span>
          </button>

          {/* High Contrast Toggle */}
          <button
            onClick={() => setHighContrast(!highContrast)}
            title="हाई कंट्रास्ट (High Contrast)"
            aria-label="Toggle high contrast"
            className={`p-2 min-w-[40px] min-h-[40px] rounded-xl border flex items-center justify-center shadow-sm ${
              highContrast
                ? 'bg-slate-900 border-yellow-400 text-yellow-300 ring-2 ring-yellow-400'
                : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Eye className="w-4 h-4" />
          </button>

          {/* Voice Sound Toggle */}
          <button
            onClick={() => setSpeechEnabled(!speechEnabled)}
            title={speechEnabled ? 'आवाज़ चालू है' : 'आवाज़ बंद है'}
            aria-label="Toggle speech audio"
            className={`p-2 min-w-[40px] min-h-[40px] rounded-xl border flex items-center justify-center shadow-sm ${
              speechEnabled
                ? 'bg-emerald-50 border-emerald-400 text-emerald-700'
                : 'bg-rose-50 border-rose-300 text-rose-700'
            }`}
          >
            {speechEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* Settings Button */}
          <button
            onClick={onOpenSettings}
            title={t('settings')}
            aria-label="Open settings"
            className="p-2 min-w-[40px] min-h-[40px] rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 flex items-center justify-center shadow-sm"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
