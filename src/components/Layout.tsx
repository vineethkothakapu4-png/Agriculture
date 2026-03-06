import React from 'react';
import { Leaf, CloudSun, BookOpen, ShieldCheck, Sprout, BarChart3, Menu, X, Globe, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const LANGUAGES = [
  { code: 'en', name: 'English', native: 'English' },
  { code: 'hi', name: 'Hindi', native: 'हिन्दी' },
  { code: 'te', name: 'Telugu', native: 'తెలుగు' },
  { code: 'ta', name: 'Tamil', native: 'தமிழ்' },
  { code: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ' },
];

interface NavbarProps {
  onLoginClick: () => void;
  onHomeClick: () => void;
  onDashboardClick?: () => void;
  onLogout?: () => void;
  user?: string | null;
}

export const Navbar = ({ onLoginClick, onHomeClick, onDashboardClick, onLogout, user }: NavbarProps) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [isLangOpen, setIsLangOpen] = React.useState(false);
  const [currentLang, setCurrentLang] = React.useState('en');

  const handleLanguageChange = (langCode: string) => {
    setCurrentLang(langCode);
    setIsLangOpen(false);
    
    // Set the Google Translate cookie to force translation on the entire site
    // Format: /pageLanguage/targetLanguage
    const cookieValue = `/en/${langCode}`;
    document.cookie = `googtrans=${cookieValue}; path=/`;
    // Also set for the current domain to be sure
    document.cookie = `googtrans=${cookieValue}; path=/; domain=${window.location.hostname}`;
    
    // Trigger the Google Translate dropdown if it exists
    const select = document.querySelector('.goog-te-combo') as HTMLSelectElement;
    if (select) {
      select.value = langCode;
      select.dispatchEvent(new Event('change'));
    } else {
      // If the Google Translate widget isn't ready yet, we reload the page
      // The cookie we set above will be picked up by Google Translate on load
      window.location.reload();
    }
  };

  React.useEffect(() => {
    const initTranslate = () => {
      // @ts-ignore
      if (window.google && window.google.translate) {
        // @ts-ignore
        new window.google.translate.TranslateElement({
          pageLanguage: 'en',
          includedLanguages: 'hi,te,ta,kn,en',
          layout: 1, // SIMPLE
          autoDisplay: false
        }, 'google_translate_element');
        
        // Also try to init mobile if it exists
        if (document.getElementById('google_translate_element_mobile')) {
          // @ts-ignore
          new window.google.translate.TranslateElement({
            pageLanguage: 'en',
            includedLanguages: 'hi,te,ta,kn,en',
            layout: 1,
            autoDisplay: false
          }, 'google_translate_element_mobile');
        }
      }
    };

    if (!document.querySelector('script[src*="translate_a/element.js"]')) {
      const script = document.createElement('script');
      script.src = '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
      script.async = true;
      // @ts-ignore
      window.googleTranslateElementInit = initTranslate;
      document.body.appendChild(script);
    } else {
      initTranslate();
    }
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-bottom border-slate-100">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={onHomeClick}>
          <div className="w-10 h-10 bg-agri-green rounded-xl flex items-center justify-center">
            <Leaf className="text-white" size={24} />
          </div>
          <span className="text-xl font-bold text-agri-green tracking-tight">AgroGuard AI</span>
        </div>
        
        <div className="hidden lg:flex items-center gap-4">
          <a href="#" className="nav-link">Home</a>
          <span className="text-slate-300">|</span>
          <a href="#detect" className="nav-link">Detect</a>
          <span className="text-slate-300">|</span>
          <a href="#weather" className="nav-link">Weather</a>
          <span className="text-slate-300">|</span>
          <a href="#prices" className="nav-link">Prices</a>
          <span className="text-slate-300">|</span>
          <a href="#guide" className="nav-link">Guide</a>
          <span className="text-slate-300">|</span>
          <a href="#schemes" className="nav-link">Schemes</a>
          <span className="text-slate-300">|</span>
          
          {/* Custom Language Selector */}
          <div className="relative">
            <button 
              onClick={() => setIsLangOpen(!isLangOpen)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl hover:bg-slate-50 transition-all text-sm font-semibold text-slate-700 border border-transparent hover:border-slate-200"
            >
              <Globe size={18} className="text-agri-green" />
              <span>{LANGUAGES.find(l => l.code === currentLang)?.native}</span>
              <ChevronDown size={14} className={`transition-transform ${isLangOpen ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
              {isLangOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden py-2"
                >
                  {LANGUAGES.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => handleLanguageChange(lang.code)}
                      className={`w-full px-4 py-2.5 text-left text-sm transition-colors flex flex-col
                        ${currentLang === lang.code ? 'bg-agri-light text-agri-green' : 'hover:bg-slate-50 text-slate-700'}`}
                    >
                      <span className="font-bold">{lang.native}</span>
                      <span className="text-[10px] opacity-60 uppercase tracking-wider">{lang.name}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Hidden Google Translate Element */}
          <div id="google_translate_element" className="hidden"></div>
          
          <span className="text-slate-300">|</span>
          <button 
            onClick={onDashboardClick}
            className="text-sm font-semibold text-black hover:text-agri-green"
          >
            Dashboard
          </button>
          <span className="text-slate-300">|</span>
          <button 
            onClick={onHomeClick}
            className="bg-agri-green text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-opacity-90 transition-all shadow-lg shadow-agri-green/20"
          >
            Get Started
          </button>
        </div>

        <button 
          className="lg:hidden p-2 text-slate-600"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-slate-100 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              <a href="#" className="nav-link text-lg" onClick={() => setIsMenuOpen(false)}>Home</a>
              <a href="#detect" className="nav-link text-lg" onClick={() => setIsMenuOpen(false)}>Detect</a>
              <a href="#weather" className="nav-link text-lg" onClick={() => setIsMenuOpen(false)}>Weather</a>
              <a href="#prices" className="nav-link text-lg" onClick={() => setIsMenuOpen(false)}>Prices</a>
              <a href="#guide" className="nav-link text-lg" onClick={() => setIsMenuOpen(false)}>Guide</a>
              <a href="#schemes" className="nav-link text-lg" onClick={() => setIsMenuOpen(false)}>Schemes</a>
              
              <div className="py-4 border-y border-slate-50">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Select Language</p>
                <div className="grid grid-cols-2 gap-2">
                  {LANGUAGES.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        handleLanguageChange(lang.code);
                        setIsMenuOpen(false);
                      }}
                      className={`px-4 py-3 rounded-xl text-left transition-all border
                        ${currentLang === lang.code 
                          ? 'bg-agri-green text-white border-agri-green' 
                          : 'bg-slate-50 text-slate-700 border-slate-100 hover:border-agri-green/30'}`}
                    >
                      <p className="font-bold text-sm">{lang.native}</p>
                      <p className="text-[10px] opacity-70 uppercase tracking-wider">{lang.name}</p>
                    </button>
                  ))}
                </div>
              </div>

              <button 
                onClick={() => { onDashboardClick?.(); setIsMenuOpen(false); }}
                className="text-left text-lg font-semibold text-black hover:text-agri-green"
              >
                Dashboard
              </button>
              <button 
                onClick={() => { onHomeClick(); setIsMenuOpen(false); }}
                className="bg-agri-green text-white px-6 py-3 rounded-2xl font-bold text-center shadow-lg shadow-agri-green/20"
              >
                Get Started
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export const Hero = () => {
  return (
    <section className="pt-32 pb-20 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block py-1 px-3 rounded-full bg-agri-light text-agri-green text-xs font-bold uppercase tracking-wider mb-6">
            Future of Farming
          </span>
          <h1 className="text-5xl md:text-7xl font-bold text-slate-900 leading-[1.1] mb-6">
            AI Based <span className="text-agri-green italic font-serif">Crop Disease</span> Detection for Farmers
          </h1>
          <p className="text-lg text-slate-600 mb-10 max-w-xl">
            Empower your farm with instant AI diagnosis. Protect your harvest, optimize yields, and access expert agricultural guidance at your fingertips.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#detect" className="bg-agri-green text-white px-8 py-4 rounded-2xl font-bold hover:scale-105 transition-transform shadow-xl shadow-agri-green/20">
              Start Detection
            </a>
            <button className="bg-white text-slate-900 border border-slate-200 px-8 py-4 rounded-2xl font-bold hover:bg-slate-50 transition-all">
              View Crop Guide
            </button>
          </div>
          
          <div className="mt-12 flex items-center gap-8">
            <div>
              <p className="text-2xl font-bold text-slate-900">98%</p>
              <p className="text-sm text-slate-500">Accuracy Rate</p>
            </div>
            <div className="w-px h-10 bg-slate-200"></div>
            <div>
              <p className="text-2xl font-bold text-slate-900">50k+</p>
              <p className="text-sm text-slate-500">Farmers Helped</p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&q=80&w=1000" 
              alt="Healthy Crops" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-10 -left-10 glass-card p-6 rounded-3xl max-w-[240px] animate-bounce-slow">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <ShieldCheck className="text-green-600" size={20} />
              </div>
              <p className="font-bold text-slate-800">Healthy Leaf</p>
            </div>
            <p className="text-xs text-slate-500">No diseases detected in your Tomato crop. Keep up the good work!</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export const Features = () => {
  const tools = [
    {
      icon: <Sprout className="text-agri-green" />,
      title: "Disease Identification",
      desc: "Upload photos and get instant diagnosis for over 100+ crop varieties."
    },
    {
      icon: <CloudSun className="text-agri-green" />,
      title: "Smart Weather",
      desc: "Hyper-local weather forecasts tailored for your specific farm location."
    },
    {
      icon: <BookOpen className="text-agri-green" />,
      title: "Crop Library",
      desc: "Comprehensive guides on planting, irrigation, and harvesting best practices."
    },
    {
      icon: <BarChart3 className="text-agri-green" />,
      title: "Market Prices",
      desc: "Real-time mandi prices and AI predictions to help you sell at the right time."
    }
  ];

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">AI Agriculture Tools</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">Everything you need to manage your farm more efficiently and sustainably.</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {tools.map((tool, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="p-8 rounded-3xl bg-agri-light border border-agri-green/5 hover:border-agri-green/20 transition-all"
            >
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm">
                {tool.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{tool.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{tool.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const Footer = () => {
  return (
    <footer className="bg-agri-green text-white py-16 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
        <div className="col-span-2">
          <div className="flex items-center gap-2 mb-6">
            <Leaf className="text-white" size={32} />
            <span className="text-2xl font-bold tracking-tight">AgroGuard AI</span>
          </div>
          <p className="text-white/70 max-w-sm mb-8">
            Revolutionizing agriculture through accessible AI technology. Helping farmers protect their crops and secure their livelihoods.
          </p>
          <div className="flex gap-4">
            {/* Social icons placeholder */}
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 cursor-pointer transition-all">
              <span className="text-xs font-bold">FB</span>
            </div>
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 cursor-pointer transition-all">
              <span className="text-xs font-bold">TW</span>
            </div>
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 cursor-pointer transition-all">
              <span className="text-xs font-bold">IG</span>
            </div>
          </div>
        </div>
        
        <div>
          <h4 className="font-bold mb-6">Quick Links</h4>
          <ul className="space-y-4 text-white/70 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
            <li><a href="#detect" className="hover:text-white transition-colors">Disease Detection</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Weather Forecast</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Crop Library</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6">Support</h4>
          <ul className="space-y-4 text-white/70 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/10 text-center text-white/40 text-xs">
        © 2026 AgroGuard AI. All rights reserved. Built for farmers, by farmers.
      </div>
    </footer>
  );
};
