import React, { useState } from 'react';
import { Search, Cloud, Droplets, Thermometer, Wind, AlertCircle, Loader2, Sparkles, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { analyzeWeatherImpact, WeatherImpactAnalysis } from '../services/geminiService';

interface WeatherData {
  name: string;
  main: {
    temp: number;
    humidity: number;
    feels_like: number;
  };
  weather: Array<{
    description: string;
    icon: string;
    main: string;
  }>;
  wind: {
    speed: number;
  };
}

export const WeatherForecast = () => {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [analysis, setAnalysis] = useState<WeatherImpactAnalysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchWeather = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!city.trim()) return;

    const cacheKey = `weather_${city.toLowerCase().trim()}`;
    const cachedData = localStorage.getItem(cacheKey);
    
    if (cachedData) {
      const { data, timestamp } = JSON.parse(cachedData);
      // Cache valid for 30 minutes
      if (Date.now() - timestamp < 30 * 60 * 1000) {
        setWeather(data);
        // Also check for cached analysis
        const analysisKey = `analysis_${city.toLowerCase().trim()}`;
        const cachedAnalysis = localStorage.getItem(analysisKey);
        if (cachedAnalysis) {
          const { data: aData, timestamp: aTimestamp } = JSON.parse(cachedAnalysis);
          if (Date.now() - aTimestamp < 60 * 60 * 1000) { // Analysis valid for 1 hour
            setAnalysis(aData);
          }
        }
        return;
      }
    }

    setLoading(true);
    setError(null);
    setWeather(null);
    setAnalysis(null);

    const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY || 'YOUR_API_KEY_HERE';
    
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${apiKey}`
      );

      if (!response.ok) {
        if (response.status === 404) throw new Error('City not found.');
        throw new Error('Failed to fetch weather data.');
      }

      const data = await response.json();
      setWeather(data);
      
      // Cache the result
      localStorage.setItem(cacheKey, JSON.stringify({
        data,
        timestamp: Date.now()
      }));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  const getAIAnalysis = async () => {
    if (!weather) return;
    
    const analysisKey = `analysis_${weather.name.toLowerCase().trim()}`;
    const cachedAnalysis = localStorage.getItem(analysisKey);
    if (cachedAnalysis) {
      const { data, timestamp } = JSON.parse(cachedAnalysis);
      if (Date.now() - timestamp < 60 * 60 * 1000) {
        setAnalysis(data);
        return;
      }
    }

    setAnalyzing(true);
    const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY || 'YOUR_API_KEY_HERE';

    try {
      // Fetch 5-day forecast for AI analysis
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(weather.name)}&units=metric&appid=${apiKey}`
      );
      const data = await response.json();
      
      // Filter data to get one entry per day
      const dailyData = data.list.filter((_: any, index: number) => index % 8 === 0);
      
      const aiResult = await analyzeWeatherImpact(weather.name, dailyData);
      setAnalysis(aiResult);

      // Cache the analysis
      localStorage.setItem(analysisKey, JSON.stringify({
        data: aiResult,
        timestamp: Date.now()
      }));
    } catch (err: any) {
      console.error(err);
      if (err.message === 'QUOTA_EXCEEDED') {
        setError("The AI analysis service is currently busy. Please try again in a few minutes.");
      } else {
        setError("Failed to generate AI analysis.");
      }
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <section id="weather" className="py-20 px-6 max-w-7xl mx-auto">
      <div className="glass-card rounded-[3rem] p-8 md:p-12 bg-gradient-to-br from-agri-green to-emerald-900 text-white overflow-hidden relative">
        <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="text-4xl font-bold mb-6">Smart Weather Insights</h2>
            <p className="text-white/80 max-w-xl mb-8 text-lg">
              Get real-time weather updates and AI-powered agricultural risk analysis for your farm.
            </p>
            
            <form onSubmit={fetchWeather} className="relative max-w-md">
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Enter your city"
                className="w-full bg-white/10 border border-white/20 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-white/30 transition-all"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={20} />
              <button
                type="submit"
                disabled={loading || !city.trim()}
                className="mt-4 w-full bg-white text-agri-green py-4 rounded-2xl font-bold hover:scale-[1.02] transition-all disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? <Loader2 className="animate-spin" size={20} /> : <Cloud size={20} />}
                {loading ? 'Fetching...' : 'Check Local Weather'}
              </button>
            </form>
          </div>

          <div className="min-h-[300px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              {loading && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
                  <Loader2 className="animate-spin text-white/60 mb-4 mx-auto" size={48} />
                  <p className="text-white/60">Retrieving atmospheric data...</p>
                </motion.div>
              )}

              {weather && !loading && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-[2.5rem] p-8 shadow-2xl"
                >
                  <div className="flex justify-between items-start mb-8">
                    <div>
                      <h3 className="text-3xl font-bold text-white">{weather.name}</h3>
                      <p className="text-white/60 capitalize">{weather.weather[0].description}</p>
                    </div>
                    <div className="bg-white/20 p-3 rounded-2xl">
                      <img src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`} alt="icon" className="w-12 h-12" />
                    </div>
                  </div>

                  <div className="flex items-end gap-4 mb-8">
                    <span className="text-6xl font-bold text-white">{Math.round(weather.main.temp)}°</span>
                    <div className="mb-2">
                      <p className="text-sm text-white/60">Feels like {Math.round(weather.main.feels_like)}°</p>
                      <p className="text-sm text-white/60">Humidity: {weather.main.humidity}%</p>
                    </div>
                  </div>

                  <button 
                    onClick={getAIAnalysis}
                    disabled={analyzing}
                    className="w-full py-4 bg-agri-accent text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-opacity-90 transition-all shadow-lg"
                  >
                    {analyzing ? <Loader2 className="animate-spin" size={20} /> : <Sparkles size={20} />}
                    {analyzing ? 'Analyzing Risks...' : 'Get AI Disease Risk Analysis'}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* AI Analysis Results */}
        <AnimatePresence>
          {analysis && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-12 pt-12 border-t border-white/10 relative z-10"
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="p-3 bg-agri-accent rounded-2xl">
                  <Sparkles className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Agricultural Risk Forecast</h3>
                  <p className="text-white/60">AI-driven disease predictions based on upcoming weather patterns</p>
                </div>
              </div>

              {analysis.climateSummary && (
                <div className="mb-8 p-6 bg-white/5 border border-white/10 rounded-3xl">
                  <h4 className="text-sm font-bold uppercase tracking-widest text-agri-accent mb-2">Climate Trend Analysis</h4>
                  <p className="text-white/80 leading-relaxed">{analysis.climateSummary}</p>
                </div>
              )}

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {analysis.dailyForecasts.map((day, i) => (
                  <div key={i} className="bg-white/5 border border-white/10 rounded-3xl p-6 hover:bg-white/10 transition-all">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-2 text-agri-accent">
                        <Calendar size={16} />
                        <span className="text-sm font-bold">{day.date}</span>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold">{day.temp}°C</p>
                        <p className="text-xs text-white/40 capitalize">{day.condition}</p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <p className="text-xs font-bold uppercase tracking-widest text-white/40">Possible Diseases</p>
                      {day.diseases.map((d, j) => (
                        <div key={j} className="space-y-2 p-3 bg-white/5 rounded-xl border border-white/5">
                          <p className="font-bold text-agri-accent text-sm">• {d.name}</p>
                          <p className="text-xs text-white/70 leading-relaxed"><span className="text-white/40">Reason:</span> {d.reason}</p>
                          <p className="text-xs text-white/70 leading-relaxed"><span className="text-white/40">Prevention:</span> {d.prevention}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
