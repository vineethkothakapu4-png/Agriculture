import React, { useState, useEffect } from 'react';
import { Search, TrendingUp, TrendingDown, Minus, RefreshCw, MapPin, Clock, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { marketData, MarketPrice } from './data/marketPrices';

export const MarketPrices = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [prices, setPrices] = useState<MarketPrice[]>(marketData);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState("06 March 2026 | 05:30 PM");

  // Filter prices based on search query
  const filteredPrices = prices.filter(p => 
    p.crop.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.market.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Simulate auto-refresh
  const refreshPrices = () => {
    setIsRefreshing(true);
    // Simulate API call delay
    setTimeout(() => {
      // In a real app, we'd fetch fresh data here
      // For now, we'll just update the timestamp to the "current" time
      const now = new Date();
      const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
      setLastUpdated(`06 March 2026 | ${timeStr}`);
      setIsRefreshing(false);
    }, 1500);
  };

  // Auto-refresh every 5 minutes (simulated)
  useEffect(() => {
    const interval = setInterval(refreshPrices, 300000);
    return () => clearInterval(interval);
  }, []);

  const getPrediction = (trend: "up" | "down" | "stable") => {
    switch (trend) {
      case "up":
        return { text: "Hold for Better Price", color: "text-blue-600 bg-blue-50", icon: <TrendingUp size={14} /> };
      case "down":
        return { text: "Sell Now", color: "text-red-600 bg-red-50", icon: <TrendingDown size={14} /> };
      case "stable":
        return { text: "Monitor Market", color: "text-slate-600 bg-slate-50", icon: <Minus size={14} /> };
      default:
        return { text: "No Data", color: "text-slate-400 bg-slate-50", icon: <Minus size={14} /> };
    }
  };

  return (
    <section id="prices" className="py-20 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Market Price Prediction</h2>
          <p className="text-slate-600 max-w-xl">Real-time agricultural market prices and AI-driven selling recommendations based on current trends.</p>
          <div className="flex items-center gap-4 mt-4 text-sm font-medium text-slate-500">
            <div className="flex items-center gap-1.5">
              <Clock size={16} className="text-agri-green" />
              <span>Last Updated: {lastUpdated}</span>
            </div>
            <button 
              onClick={refreshPrices}
              className={`flex items-center gap-1.5 text-agri-green hover:underline ${isRefreshing ? 'animate-pulse' : ''}`}
            >
              <RefreshCw size={16} className={isRefreshing ? 'animate-spin' : ''} />
              <span>{isRefreshing ? 'Refreshing...' : 'Refresh Now'}</span>
            </button>
          </div>
        </div>
        
        <div className="relative w-full md:w-80">
          <input 
            type="text" 
            placeholder="Search crop or market..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full py-3 pl-12 pr-4 bg-white border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-agri-green/20 transition-all shadow-sm"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-8 py-5 text-xs font-bold uppercase tracking-wider text-slate-500">Crop Name</th>
                <th className="px-6 py-5 text-xs font-bold uppercase tracking-wider text-slate-500">Market (Mandi)</th>
                <th className="px-6 py-5 text-xs font-bold uppercase tracking-wider text-slate-500">Price (Min - Max)</th>
                <th className="px-6 py-5 text-xs font-bold uppercase tracking-wider text-slate-500 text-center">Avg Price</th>
                <th className="px-6 py-5 text-xs font-bold uppercase tracking-wider text-slate-500">Prediction</th>
                <th className="px-8 py-5 text-xs font-bold uppercase tracking-wider text-slate-500 text-right">Update Info</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              <AnimatePresence mode="popLayout">
                {filteredPrices.length > 0 ? (
                  filteredPrices.map((p, i) => {
                    const prediction = getPrediction(p.trend);
                    return (
                      <motion.tr 
                        key={p.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ delay: i * 0.05 }}
                        className="hover:bg-slate-50/50 transition-colors"
                      >
                        <td className="px-8 py-6">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-agri-light rounded-xl flex items-center justify-center text-agri-green font-bold">
                              {p.crop.charAt(0)}
                            </div>
                            <span className="font-bold text-slate-900">{p.crop}</span>
                          </div>
                        </td>
                        <td className="px-6 py-6">
                          <div className="flex items-center gap-2 text-slate-600">
                            <MapPin size={14} className="text-slate-400" />
                            <span className="text-sm">{p.market}</span>
                          </div>
                        </td>
                        <td className="px-6 py-6">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium text-slate-500">₹{p.minPrice}</span>
                            <span className="text-slate-300">-</span>
                            <span className="text-sm font-medium text-slate-900">₹{p.maxPrice}</span>
                          </div>
                        </td>
                        <td className="px-6 py-6 text-center">
                          <span className="inline-block px-3 py-1 bg-agri-light text-agri-green rounded-lg font-bold text-sm">
                            ₹{p.avgPrice}
                          </span>
                        </td>
                        <td className="px-6 py-6">
                          <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold ${prediction.color}`}>
                            {prediction.icon}
                            {prediction.text}
                          </div>
                        </td>
                        <td className="px-8 py-6 text-right">
                          <div className="flex flex-col items-end gap-1">
                            <div className="flex items-center gap-1 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                              <Calendar size={10} />
                              {p.lastUpdatedDate}
                            </div>
                            <div className="flex items-center gap-1 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                              <Clock size={10} />
                              {p.lastUpdatedTime}
                            </div>
                          </div>
                        </td>
                      </motion.tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={6} className="px-8 py-20 text-center">
                      <div className="flex flex-col items-center gap-4">
                        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center">
                          <Search size={32} className="text-slate-300" />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-slate-800">No market data found</h3>
                          <p className="text-slate-500 text-sm">Try searching for a different crop or market.</p>
                        </div>
                        <button 
                          onClick={() => setSearchQuery('')}
                          className="text-agri-green font-bold hover:underline"
                        >
                          Clear Search
                        </button>
                      </div>
                    </td>
                  </tr>
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-8 grid md:grid-cols-3 gap-6">
        <div className="p-6 bg-blue-50 rounded-3xl border border-blue-100">
          <h4 className="font-bold text-blue-900 mb-2 flex items-center gap-2">
            <TrendingUp size={18} />
            Market Insight
          </h4>
          <p className="text-sm text-blue-700 leading-relaxed">
            Prices for <strong>Wheat</strong> and <strong>Cotton</strong> are trending upwards due to increased demand in neighboring states. Consider holding your stock for 1-2 weeks.
          </p>
        </div>
        <div className="p-6 bg-orange-50 rounded-3xl border border-orange-100">
          <h4 className="font-bold text-orange-900 mb-2 flex items-center gap-2">
            <TrendingDown size={18} />
            Selling Alert
          </h4>
          <p className="text-sm text-orange-700 leading-relaxed">
            <strong>Tomato</strong> prices are expected to drop further as new harvests arrive at Bowenpally market. Selling now might be beneficial.
          </p>
        </div>
        <div className="p-6 bg-agri-light rounded-3xl border border-agri-green/10">
          <h4 className="font-bold text-agri-green mb-2 flex items-center gap-2">
            <MapPin size={18} />
            Nearby Mandis
          </h4>
          <p className="text-sm text-agri-green/80 leading-relaxed">
            Showing results for markets within <strong>50km</strong> of your location. You can change your location settings in the profile section.
          </p>
        </div>
      </div>
    </section>
  );
};
