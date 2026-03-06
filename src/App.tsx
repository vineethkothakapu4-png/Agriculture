import React, { useState, Suspense, lazy } from 'react';
import { Navbar, Hero, Features, Footer } from './components/Layout';
import { Loader2 } from 'lucide-react';

const DiseaseDetector = lazy(() => import('./components/DiseaseDetector').then(m => ({ default: m.DiseaseDetector })));
const WeatherForecast = lazy(() => import('./components/WeatherForecast').then(m => ({ default: m.WeatherForecast })));
const MarketPrices = lazy(() => import('./components/MarketPrices').then(m => ({ default: m.MarketPrices })));
const CropGuide = lazy(() => import('./components/CropGuide').then(m => ({ default: m.CropGuide })));
const GovernmentSchemes = lazy(() => import('./components/GovernmentSchemes').then(m => ({ default: m.GovernmentSchemes })));

const LoadingFallback = () => (
  <div className="py-20 flex flex-col items-center justify-center text-slate-400">
    <Loader2 className="animate-spin mb-4" size={32} />
    <p className="text-sm font-medium">Loading component...</p>
  </div>
);

type View = 'home' | 'dashboard';

export default function App() {
  const [view, setView] = useState<View>('home');

  const handleLogout = () => {
    setView('home');
  };

  if (view === 'dashboard') {
    return (
      <div className="min-h-screen bg-agri-light">
        <Navbar 
          onLoginClick={() => setView('home')} 
          onHomeClick={() => setView('home')} 
          onDashboardClick={() => setView('dashboard')}
          onLogout={handleLogout}
          user={null}
        />
        <main className="pt-32 pb-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="bg-white rounded-[2rem] p-12 shadow-xl border border-slate-100">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                <div>
                  <h1 className="text-4xl font-bold text-slate-900 mb-2">Farm Dashboard</h1>
                  <p className="text-slate-500">Real-time monitoring and analytics</p>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-agri-green/5 p-8 rounded-3xl border border-agri-green/10">
                  <h3 className="font-bold text-agri-green mb-2">Farm Status</h3>
                  <p className="text-3xl font-bold text-slate-900">Healthy</p>
                  <p className="text-sm text-slate-500 mt-2">Last check: 2 hours ago</p>
                </div>
                <div className="bg-blue-50 p-8 rounded-3xl border border-blue-100">
                  <h3 className="font-bold text-blue-600 mb-2">Next Irrigation</h3>
                  <p className="text-3xl font-bold text-slate-900">Tomorrow</p>
                  <p className="text-sm text-slate-500 mt-2">Scheduled for 6:00 AM</p>
                </div>
                <div className="bg-amber-50 p-8 rounded-3xl border border-amber-100">
                  <h3 className="font-bold text-amber-600 mb-2">Market Price</h3>
                  <p className="text-3xl font-bold text-slate-900">+12%</p>
                  <p className="text-sm text-slate-500 mt-2">Wheat prices rising</p>
                </div>
              </div>

              <div className="mt-12">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">Recent Activity</h2>
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-center justify-between p-4 border-b border-slate-50">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center">
                          <span className="text-sm">📝</span>
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">Crop Health Check</p>
                          <p className="text-xs text-slate-500">Tomato plants scanned successfully</p>
                        </div>
                      </div>
                      <span className="text-xs text-slate-400">Mar {5-i}, 2024</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar 
        onLoginClick={() => setView('home')} 
        onHomeClick={() => setView('home')} 
        onDashboardClick={() => setView('dashboard')}
        onLogout={handleLogout}
        user={null}
      />
      <main>
        <Hero />
        <Features />
        <Suspense fallback={<LoadingFallback />}>
          <DiseaseDetector />
        </Suspense>
        <Suspense fallback={<LoadingFallback />}>
          <WeatherForecast />
        </Suspense>
        <Suspense fallback={<LoadingFallback />}>
          <MarketPrices />
        </Suspense>
        <Suspense fallback={<LoadingFallback />}>
          <CropGuide />
        </Suspense>
        <Suspense fallback={<LoadingFallback />}>
          <GovernmentSchemes />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
