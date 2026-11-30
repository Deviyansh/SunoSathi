import React, { useState, useEffect } from 'react';
import { Sun, CloudRain, Wind, Droplets, HeartHandshake, RefreshCw } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';

export const WeatherWidget: React.FC = () => {
  const { t } = useLanguage();
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [weatherData, setWeatherData] = useState<{
    temp: number;
    description: string;
    humidity: number;
    wind: number;
    wellnessTip: string;
    city: string;
  }>({
    temp: 26,
    description: 'धूप खिली हुई (Sunny & Pleasant)',
    humidity: 52,
    wind: 11,
    wellnessTip: 'हल्की धूप में 15 मिनट बैठें। पर्याप्त मात्रा में गुनगुना पानी पीते रहें।',
    city: 'नई दिल्ली (New Delhi)',
  });

  const [isLoading, setIsLoading] = useState(false);

  const fetchLiveWeather = async () => {
    setIsLoading(true);
    try {
      // Free open API for New Delhi coordinates
      const res = await fetch(
        'https://api.open-meteo.com/v1/forecast?latitude=28.6139&longitude=77.2090&current=temperature_2m,relative_humidity_2m,wind_speed_10m&timezone=auto'
      );
      if (!res.ok) throw new Error('Live weather unavailable');
      const data = await res.json();
      const temp = Math.round(data.current?.temperature_2m ?? 26);
      const humidity = Math.round(data.current?.relative_humidity_2m ?? 50);
      const wind = Math.round(data.current?.wind_speed_10m ?? 10);

      let tip = 'मौसम सुहावना है। सुबह की सैर स्वास्थ्य के लिए उत्तम है।';
      if (temp > 32) tip = 'गर्मी अधिक है। घर के अंदर रहें और नींबू पानी या ओआरएस लें।';
      else if (temp < 15) tip = 'हल्की ठंड है। गर्म कपड़े पहनें और सुबह की गुनगुनी धूप का आनंद लें।';

      setWeatherData({
        temp,
        description: temp > 30 ? 'हल्की गर्मी (Warm)' : 'सुहावना मौसम (Pleasant)',
        humidity,
        wind,
        wellnessTip: tip,
        city: 'लाइव वेदर (Open-Meteo)',
      });
      setIsDemoMode(false);
    } catch {
      // Fallback to honest demo mode
      setIsDemoMode(true);
      setWeatherData({
        temp: 26,
        description: 'नमूना मौसम — डेमो मोड (Sample Weather)',
        humidity: 52,
        wind: 10,
        wellnessTip: 'पर्याप्त पानी पिएं और समय पर दवाइयां लें।',
        city: 'डेमो स्थान (Sample City)',
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchLiveWeather();
  }, []);

  return (
    <div className="bg-gradient-to-br from-blue-500 via-sathiblue-600 to-sathiblue-800 text-white rounded-3xl p-5 shadow-lg relative overflow-hidden">
      {/* Decorative Sun background shape */}
      <div className="absolute -top-6 -right-6 w-32 h-32 bg-amber-300/30 rounded-full blur-xl pointer-events-none" />

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span
            className={`text-[11px] font-black px-2.5 py-0.5 rounded-full border ${
              isDemoMode
                ? 'bg-amber-400 text-slate-950 border-amber-500'
                : 'bg-emerald-400 text-slate-950 border-emerald-500'
            }`}
          >
            {isDemoMode ? 'Sample weather — demo mode' : 'Live Open-Meteo Weather'}
          </span>
          <span className="text-xs text-blue-100 font-medium">{weatherData.city}</span>
        </div>

        <button
          onClick={fetchLiveWeather}
          disabled={isLoading}
          title="मौसम रिफ्रेश करें"
          className="p-1.5 rounded-xl bg-white/20 hover:bg-white/30 text-white min-h-[36px] min-w-[36px] flex items-center justify-center transition-all"
        >
          <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div>
          <div className="text-4xl sm:text-5xl font-black tracking-tight flex items-baseline">
            <span>{weatherData.temp}</span>
            <span className="text-2xl font-bold ml-1">°C</span>
          </div>
          <p className="text-base font-semibold text-blue-100 mt-1">
            {weatherData.description}
          </p>
        </div>

        <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center">
          <Sun className="w-10 h-10 text-amber-300 animate-spin duration-1000" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mt-4 pt-3 border-t border-white/20 text-xs sm:text-sm">
        <div className="flex items-center gap-2 text-blue-100">
          <Droplets className="w-4 h-4 text-blue-200" />
          <span>नमी (Humidity): {weatherData.humidity}%</span>
        </div>
        <div className="flex items-center gap-2 text-blue-100">
          <Wind className="w-4 h-4 text-blue-200" />
          <span>हवा (Wind): {weatherData.wind} km/h</span>
        </div>
      </div>

      {/* Senior Wellness Tip */}
      <div className="mt-4 p-3 rounded-2xl bg-white/15 backdrop-blur-sm border border-white/20 flex items-start gap-2.5 text-xs sm:text-sm">
        <HeartHandshake className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold text-amber-200 block text-xs">
            {t('weatherTip')}:
          </span>
          <p className="text-white/95 mt-0.5">{weatherData.wellnessTip}</p>
        </div>
      </div>
    </div>
  );
};
