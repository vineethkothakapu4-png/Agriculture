import React, { useState, useRef } from 'react';
import { Upload, Camera, Image as ImageIcon, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { detectDisease, queryDiseaseByText, DetectionResult } from '../services/geminiService';
import { treatmentData } from './data/treatmentGuide';
import { Beaker, ShieldCheck, Info, Search as SearchIcon, MessageSquareText } from 'lucide-react';

export const DiseaseDetector = () => {
  const [image, setImage] = useState<string | null>(null);
  const [textQuery, setTextQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DetectionResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const allTreatments = Object.values(treatmentData);
  const filteredTreatments = searchQuery.trim() === '' 
    ? allTreatments.slice(0, 3) 
    : allTreatments.filter(t => 
        t.disease.toLowerCase().includes(searchQuery.toLowerCase())
      );

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setResult(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeImage = async () => {
    if (!image) return;
    setLoading(true);
    setError(null);
    try {
      const data = await detectDisease(image);
      setResult(data);
    } catch (err: any) {
      if (err.message === 'QUOTA_EXCEEDED') {
        setError("The AI service is currently busy due to high demand. Please try again in a few minutes.");
      } else {
        setError("Failed to analyze image. Please try again.");
      }
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const analyzeText = async () => {
    if (!textQuery.trim()) return;
    setLoading(true);
    setError(null);
    setImage(null); // Clear image when doing text query
    try {
      const data = await queryDiseaseByText(textQuery);
      setResult(data);
    } catch (err: any) {
      if (err.message === 'QUOTA_EXCEEDED') {
        setError("The AI service is currently busy due to high demand. Please try again in a few minutes.");
      } else {
        setError("Failed to analyze text. Please try again.");
      }
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="detect" className="py-20 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-agri-green mb-4">Detect Crop Disease</h2>
        <p className="text-slate-600 max-w-2xl mx-auto">
          Upload a clear photo of your crop's leaves or affected areas. Our AI will analyze it instantly to identify diseases and suggest treatments.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12 items-start">
        {/* Upload Area */}
        <div className="space-y-6">
          <div 
            onClick={() => fileInputRef.current?.click()}
            className={`relative aspect-video rounded-3xl border-2 border-dashed transition-all cursor-pointer overflow-hidden flex flex-col items-center justify-center
              ${image ? 'border-agri-green bg-white' : 'border-slate-300 hover:border-agri-green bg-slate-50'}`}
          >
            {image ? (
              <img src={image} alt="Crop" className="w-full h-full object-cover" />
            ) : (
              <div className="text-center p-8">
                <div className="w-16 h-16 bg-agri-light rounded-full flex items-center justify-center mx-auto mb-4">
                  <Upload className="text-agri-green" />
                </div>
                <p className="font-semibold text-slate-700">Click to upload or drag and drop</p>
                <p className="text-sm text-slate-500 mt-1">PNG, JPG or JPEG (max. 10MB)</p>
              </div>
            )}
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleImageUpload} 
              className="hidden" 
              accept="image/*"
            />
          </div>

          <div className="flex gap-4">
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="flex-1 py-4 px-6 rounded-2xl bg-white border border-slate-200 font-semibold flex items-center justify-center gap-2 hover:bg-slate-50 transition-all"
            >
              <ImageIcon size={20} />
              Change Image
            </button>
            <button 
              onClick={analyzeImage}
              disabled={!image || loading}
              className="flex-1 py-4 px-6 rounded-2xl bg-agri-green text-white font-semibold flex items-center justify-center gap-2 hover:bg-opacity-90 transition-all disabled:opacity-50"
            >
              {loading && image ? <Loader2 className="animate-spin" size={20} /> : <CheckCircle2 size={20} />}
              {loading && image ? 'Analyzing...' : 'Analyze Crop'}
            </button>
          </div>

          <div className="relative mt-8">
            <div className="absolute inset-0 flex items-center" aria-hidden="true">
              <div className="w-full border-t border-slate-200"></div>
            </div>
            <div className="relative flex justify-center">
              <span className="bg-white px-4 text-sm font-bold text-slate-400 uppercase tracking-widest">Or Describe Symptoms</span>
            </div>
          </div>

          <div className="space-y-4">
            <textarea 
              value={textQuery}
              onChange={(e) => setTextQuery(e.target.value)}
              placeholder="Describe the symptoms (e.g., 'Yellow spots on tomato leaves with black centers...')"
              className="w-full h-32 p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-agri-green/20 focus:border-agri-green transition-all resize-none"
            ></textarea>
            <button 
              onClick={analyzeText}
              disabled={!textQuery.trim() || loading}
              className="w-full py-4 px-6 rounded-2xl bg-slate-900 text-white font-semibold flex items-center justify-center gap-2 hover:bg-slate-800 transition-all disabled:opacity-50"
            >
              {loading && !image ? <Loader2 className="animate-spin" size={20} /> : <MessageSquareText size={20} />}
              {loading && !image ? 'AI is Thinking...' : 'Ask AI About Symptoms'}
            </button>
          </div>
        </div>

        {/* Results Area */}
        <div className="min-h-[400px]">
          <AnimatePresence mode="wait">
            {!result && !loading && !error && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-full flex flex-col items-center justify-center text-center p-12 glass-card rounded-3xl"
              >
                <div className="w-20 h-20 bg-agri-light rounded-full flex items-center justify-center mb-6">
                  <Camera className="text-agri-green/40" size={40} />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Awaiting Analysis</h3>
                <p className="text-slate-500">Your results will appear here after processing the image.</p>
              </motion.div>
            )}

            {loading && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-full flex flex-col items-center justify-center text-center p-12 glass-card rounded-3xl"
              >
                <Loader2 className="animate-spin text-agri-green mb-6" size={48} />
                <h3 className="text-xl font-bold text-slate-800 mb-2">Processing Image</h3>
                <p className="text-slate-500">Our AI is identifying patterns and symptoms...</p>
              </motion.div>
            )}

            {error && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-full flex flex-col items-center justify-center text-center p-12 glass-card rounded-3xl border-red-100"
              >
                <AlertCircle className="text-red-500 mb-6" size={48} />
                <h3 className="text-xl font-bold text-slate-800 mb-2">Analysis Failed</h3>
                <p className="text-slate-500 mb-6">{error}</p>
                <button onClick={analyzeImage} className="text-agri-green font-bold underline">Try Again</button>
              </motion.div>
            )}

            {result && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card rounded-3xl p-8 space-y-8"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-agri-green bg-agri-light px-3 py-1 rounded-full">Detection Result</span>
                    <h3 className="text-3xl font-bold text-slate-900 mt-2">{result.disease}</h3>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-slate-500">Confidence</p>
                    <p className="text-2xl font-bold text-agri-green">{result.confidence}</p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <h4 className="font-bold text-slate-800 flex items-center gap-2">
                      <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
                      Symptoms
                    </h4>
                    <ul className="text-sm text-slate-600 space-y-1 list-disc pl-4">
                      {result.symptoms.map((s, i) => <li key={i}>{s}</li>)}
                    </ul>
                  </div>
                  <div className="space-y-3">
                    <h4 className="font-bold text-slate-800 flex items-center gap-2">
                      <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                      Treatment
                    </h4>
                    <ul className="text-sm text-slate-600 space-y-1 list-disc pl-4">
                      {result.treatment.map((t, i) => <li key={i}>{t}</li>)}
                    </ul>
                  </div>
                </div>

                {result.products && result.products.length > 0 && (
                  <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100">
                    <h4 className="font-bold text-blue-700 mb-2 flex items-center gap-2">
                      <Beaker size={18} />
                      Recommended Pesticides / Fungicides
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {result.products.map((p, i) => (
                        <span key={i} className="bg-white px-3 py-1 rounded-lg text-xs font-semibold text-blue-600 border border-blue-100 shadow-sm">
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="p-4 bg-agri-light rounded-2xl border border-agri-green/10">
                  <h4 className="font-bold text-agri-green mb-2">Detailed AI Analysis</h4>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {result.detailedAnalysis}
                  </p>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                  <h4 className="font-bold text-slate-800 mb-2">Prevention Strategy</h4>
                  <ul className="text-sm text-slate-700 space-y-1">
                    {result.prevention.map((p, i) => <li key={i} className="flex items-start gap-2">
                      <span className="mt-1.5 w-1 h-1 bg-agri-green rounded-full shrink-0"></span>
                      {p}
                    </li>)}
                  </ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Treatment Guide Browser */}
      <div className="mt-24 pt-20 border-t border-slate-100">
        <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Treatment Guide Library</h2>
            <p className="text-slate-600 max-w-xl">Browse our expert-verified database of crop diseases and recommended treatments.</p>
          </div>
          <div className="relative w-full md:w-80">
            <input 
              type="text" 
              placeholder="Search diseases..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full py-3 pl-12 pr-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-agri-green/20 transition-all"
            />
            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTreatments.length > 0 ? (
            filteredTreatments.map((t, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 bg-agri-light rounded-2xl flex items-center justify-center">
                    <ShieldCheck className="text-agri-green" size={24} />
                  </div>
                  <span className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full 
                    ${t.category === 'Fungal' ? 'bg-orange-100 text-orange-600' : 
                      t.category === 'Bacterial' ? 'bg-blue-100 text-blue-600' : 
                      t.category === 'Viral' ? 'bg-purple-100 text-purple-600' : 
                      'bg-red-100 text-red-600'}`}>
                    {t.category}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{t.disease}</h3>
                <p className="text-slate-600 text-sm mb-6 leading-relaxed">{t.recommendation}</p>
                
                <div className="space-y-4">
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Recommended Products</p>
                    <div className="flex flex-wrap gap-2">
                      {t.products.map((p, j) => (
                        <span key={j} className="text-[11px] font-semibold text-agri-green bg-agri-light px-2 py-1 rounded-lg">
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="pt-4 border-t border-slate-50">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Prevention</p>
                    <ul className="text-xs text-slate-500 space-y-1">
                      {t.prevention.map((p, j) => <li key={j} className="flex items-center gap-2">
                        <div className="w-1 h-1 bg-slate-300 rounded-full"></div>
                        {p}
                      </li>)}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="col-span-full py-16 text-center glass-card rounded-[2.5rem] border-dashed border-2 border-slate-200">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <SearchIcon className="text-slate-400" size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">No disease found</h3>
              <p className="text-slate-500">Try another search term to find what you're looking for.</p>
              <button 
                onClick={() => setSearchQuery('')}
                className="mt-6 text-agri-green font-bold hover:underline"
              >
                Clear Search
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
