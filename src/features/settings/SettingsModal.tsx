import React from 'react';
import { UserPreferences, TextScale, SupportedLanguage, ActivityEvent } from '../../types';
import { useLanguage } from '../../i18n/LanguageContext';
import { ActivityHistory } from './ActivityHistory';
import {
  X,
  Settings,
  Languages,
  Type,
  Eye,
  Volume2,
  RotateCcw,
  Download,
  ShieldCheck,
  Trash2,
} from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  preferences: UserPreferences;
  onUpdatePreferences: (updates: Partial<UserPreferences>) => void;
  activityEvents: ActivityEvent[];
  onClearHistory: () => void;
  onResetData: () => void;
  onExportData: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  preferences,
  onUpdatePreferences,
  activityEvents,
  onClearHistory,
  onResetData,
  onExportData,
}) => {
  const { language, setLanguage, t } = useLanguage();

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn"
    >
      <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden border border-slate-200 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-5 py-4 bg-sathiblue-800 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-blue-200" />
            <h2 className="text-lg font-bold">{t('settings')}</h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close settings"
            className="p-1 rounded-full text-white/80 hover:text-white min-h-[44px] min-w-[44px] flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 overflow-y-auto space-y-6">
          {/* 1. Language Preference */}
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-800 flex items-center gap-2">
              <Languages className="w-4 h-4 text-sathiblue-700" />
              <span>{t('languageChoice')}</span>
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'hi' as SupportedLanguage, label: 'हिन्दी' },
                { id: 'hinglish' as SupportedLanguage, label: 'Hinglish' },
                { id: 'en' as SupportedLanguage, label: 'English' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setLanguage(item.id);
                    onUpdatePreferences({ preferredLanguage: item.id });
                  }}
                  className={`py-2.5 px-3 rounded-xl border-2 text-sm font-bold transition-all min-h-[46px] ${
                    language === item.id
                      ? 'border-sathiblue-600 bg-blue-50 text-sathiblue-900 shadow-sm'
                      : 'border-slate-200 hover:border-slate-300 text-slate-700'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* 2. Text Scaling */}
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-800 flex items-center gap-2">
              <Type className="w-4 h-4 text-sathiblue-700" />
              <span>{t('textSize')}</span>
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'normal' as TextScale, label: t('textNormal') },
                { id: 'large' as TextScale, label: t('textLarge') },
                { id: 'extra-large' as TextScale, label: t('textExtraLarge') },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => onUpdatePreferences({ textScale: item.id })}
                  className={`py-2.5 px-3 rounded-xl border-2 text-sm font-bold transition-all min-h-[46px] ${
                    preferences.textScale === item.id
                      ? 'border-sathiblue-600 bg-blue-50 text-sathiblue-900 shadow-sm'
                      : 'border-slate-200 hover:border-slate-300 text-slate-700'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* 3. High Contrast Mode */}
          <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
            <div className="flex items-center gap-3">
              <Eye className="w-5 h-5 text-sathiblue-700" />
              <div>
                <p className="font-bold text-sm text-slate-900">{t('highContrast')}</p>
                <p className="text-xs text-slate-500">WCAG AAA स्पष्टता</p>
              </div>
            </div>
            <input
              type="checkbox"
              checked={preferences.highContrast}
              onChange={(e) => onUpdatePreferences({ highContrast: e.target.checked })}
              className="w-6 h-6 rounded text-sathiblue-600 cursor-pointer"
            />
          </div>

          {/* 4. Speech Feedback & Speed Rate */}
          <div className="space-y-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Volume2 className="w-5 h-5 text-sathiblue-700" />
                <div>
                  <p className="font-bold text-sm text-slate-900">आवाज़ प्रतिक्रिया (Spoken Feedback)</p>
                  <p className="text-xs text-slate-500">हर जवाब बोलकर सुनाएं</p>
                </div>
              </div>
              <input
                type="checkbox"
                checked={preferences.speechEnabled}
                onChange={(e) => onUpdatePreferences({ speechEnabled: e.target.checked })}
                className="w-6 h-6 rounded text-sathiblue-600 cursor-pointer"
              />
            </div>

            {preferences.speechEnabled && (
              <div className="pt-2 border-t border-slate-200">
                <div className="flex justify-between text-xs font-bold text-slate-700 mb-1">
                  <span>{t('speechSpeed')}:</span>
                  <span>{preferences.speechRate < 0.9 ? t('speedSlow') : t('speedNormal')}</span>
                </div>
                <input
                  type="range"
                  min="0.75"
                  max="1.1"
                  step="0.05"
                  value={preferences.speechRate}
                  onChange={(e) => onUpdatePreferences({ speechRate: parseFloat(e.target.value) })}
                  className="w-full accent-sathiblue-600 cursor-pointer"
                />
              </div>
            )}
          </div>

          {/* 5. Activity History */}
          <ActivityHistory events={activityEvents} onClearHistory={onClearHistory} />

          {/* 6. Data Management & Reset */}
          <div className="pt-3 border-t border-slate-200 space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              डेटा प्रबंधन और गोपनीयता (Privacy & Data)
            </h4>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={onExportData}
                className="py-2.5 px-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs flex items-center justify-center gap-1.5 min-h-[44px]"
              >
                <Download className="w-4 h-4" />
                <span>{t('exportData')}</span>
              </button>
              <button
                onClick={onResetData}
                className="py-2.5 px-3 rounded-xl border border-rose-300 bg-rose-50 hover:bg-rose-100 text-rose-800 font-bold text-xs flex items-center justify-center gap-1.5 min-h-[44px]"
              >
                <RotateCcw className="w-4 h-4 text-rose-600" />
                <span>{t('resetData')}</span>
              </button>
            </div>
            <p className="text-[11px] text-slate-500 mt-1">
              आपका समस्त डेटा केवल आपके इस ब्राउज़र में स्थानीय रूप से सुरक्षित है।
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-100 border-t border-slate-200 text-center">
          <button
            onClick={onClose}
            className="w-full py-2.5 rounded-xl bg-sathiblue-700 hover:bg-sathiblue-800 text-white font-extrabold text-sm min-h-[44px]"
          >
            पूर्ण (Done)
          </button>
        </div>
      </div>
    </div>
  );
};
