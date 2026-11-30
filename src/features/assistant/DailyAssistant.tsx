import React, { useState, useEffect } from 'react';
import { WeatherWidget } from './WeatherWidget';
import { useLanguage } from '../../i18n/LanguageContext';
import { useVoice } from '../../voice/VoiceContext';
import { speechService } from '../../voice/SpeechService';
import {
  Sun,
  Clock,
  Calendar,
  Sparkles,
  HelpCircle,
  Volume2,
  Mic,
  ChevronRight,
  BookOpen,
} from 'lucide-react';

export const DailyAssistant: React.FC = () => {
  const { t, language } = useLanguage();
  const { openVoiceModal } = useVoice();

  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const timeString = currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const dateString = currentTime.toLocaleDateString(language === 'hi' ? 'hi-IN' : 'en-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const dailyQuote = {
    quoteHi: '“सकारात्मक सोच और शांतिपूर्ण मन हर दवा से अधिक प्रभावशाली होते हैं।”',
    quoteEn: '“A positive thought and a peaceful mind heal better than any medicine.”',
    author: 'कबीर दास जी / Sant Kabir',
  };

  const handleSpeakQuote = () => {
    const text = language === 'hi' ? dailyQuote.quoteHi : dailyQuote.quoteEn;
    speechService.speak(text, language, 0.9);
  };

  const commonQuestions = [
    {
      q: 'आज कौन सा दिन और समय है?',
      phrase: 'Aaj kaunsa din hai aur time kya hua hai?',
      ans: `आज ${dateString} है और समय ${timeString} है।`,
    },
    {
      q: 'आज का मौसम कैसा रहेगा?',
      phrase: 'Aaj ka mausam kaisa hai?',
      ans: 'आज का मौसम सुहावना है और हल्की धूप खिली है। सुबह 15 मिनट टहलना स्वास्थ्य के लिए उत्तम है।',
    },
    {
      q: 'मेरी अगली दवा कब है?',
      phrase: 'Meri agli dawa kab hai?',
      ans: 'आपकी अगली दवा दोपहर 1:30 बजे है।',
    },
    {
      q: 'डॉक्टर का नंबर क्या है?',
      phrase: 'Dr Sharma ko call lagao',
      ans: 'डॉ. शर्मा का नंबर संपर्क सूची में उपलब्ध है। क्या मैं कॉल लगाऊं?',
    },
  ];

  return (
    <div className="space-y-6 pb-20">
      {/* Date & Time Header Card */}
      <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sathiblue-700 font-bold text-xs sm:text-sm">
            <Calendar className="w-4 h-4" />
            <span>{dateString}</span>
          </div>
          <div className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mt-1 flex items-center gap-2">
            <Clock className="w-7 h-7 text-sathiblue-600" />
            <span>{timeString}</span>
          </div>
        </div>

        <button
          onClick={() => openVoiceModal('Aaj kaunsa din hai aur samay kya hua hai?')}
          className="py-2.5 px-4 rounded-xl bg-sathiblue-700 hover:bg-sathiblue-800 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm min-h-[46px]"
        >
          <Mic className="w-4 h-4" />
          <span>समय पूछें</span>
        </button>
      </div>

      {/* Weather Widget */}
      <WeatherWidget />

      {/* Daily Quote / Aaj Ka Suvichar */}
      <div className="bg-amber-50/90 border border-amber-200 rounded-3xl p-5 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
            <Sparkles className="w-5 h-5 text-amber-600" />
            <span>{t('todayQuote')}</span>
          </div>
          <button
            onClick={handleSpeakQuote}
            title="सुविचार सुनें"
            className="p-1.5 rounded-xl hover:bg-amber-100 text-amber-800 min-h-[40px] min-w-[40px] flex items-center justify-center"
          >
            <Volume2 className="w-5 h-5" />
          </button>
        </div>

        <p className="text-base sm:text-lg font-serif italic text-amber-950 leading-relaxed font-semibold">
          {language === 'hi' ? dailyQuote.quoteHi : dailyQuote.quoteEn}
        </p>
        <p className="text-xs text-amber-800/80 font-bold text-right">— {dailyQuote.author}</p>
      </div>

      {/* Common Everyday Senior Questions */}
      <div className="space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-slate-800 flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-sathiblue-600" />
          <span>अक्सर पूछे जाने वाले सवाल (Ask Questions)</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {commonQuestions.map((item, idx) => (
            <button
              key={idx}
              onClick={() => openVoiceModal(item.phrase)}
              className="text-left p-4 rounded-2xl bg-white border-2 border-slate-200 hover:border-sathiblue-400 hover:bg-blue-50/40 transition-all flex items-center justify-between gap-2 shadow-sm min-h-[64px]"
            >
              <div>
                <p className="font-bold text-slate-900 text-sm sm:text-base">{item.q}</p>
                <p className="text-xs text-sathiblue-700 mt-0.5">"{item.phrase}"</p>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
