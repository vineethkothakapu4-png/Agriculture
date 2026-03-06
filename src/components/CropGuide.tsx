import React from 'react';
import { Book, Droplets, Sun, Wind, Thermometer, Sprout } from 'lucide-react';
import { motion } from 'motion/react';
import { GeneratedImage } from './GeneratedImage';

export const CropGuide = () => {
  const crops = [
    {
      name: "Wheat",
      season: "Rabi",
      water: "Moderate",
      temp: "10-25°C",
      soil: "Loamy",
      harvest: "110-150 days",
      tips: "Requires 4-6 irrigations at critical stages like crown root initiation.",
      image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&q=80&w=400"
    },
    {
      name: "Rice",
      season: "Kharif",
      water: "High",
      temp: "20-35°C",
      soil: "Clayey",
      harvest: "120-150 days",
      tips: "Maintain standing water in the field during the early growth stages.",
      image: "https://images.unsplash.com/photo-1536633101707-680589308361?auto=format&fit=crop&q=80&w=400"
    },
    {
      name: "Tomato",
      season: "Year-round",
      water: "Moderate",
      temp: "15-30°C",
      soil: "Well-drained sandy loam",
      harvest: "60-80 days",
      tips: "Prune side shoots and provide support for better fruit quality.",
      image: "https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&q=80&w=400"
    },
    {
      name: "Cotton",
      season: "Kharif",
      water: "Moderate",
      temp: "21-30°C",
      soil: "Black soil (Regur)",
      harvest: "160-180 days",
      tips: "Requires high temperature and bright sunshine for better fiber quality.",
      image: "https://images.unsplash.com/photo-1594904351111-a072f80b1a71?auto=format&fit=crop&q=80&w=400"
    },
    {
      name: "Maize",
      season: "Kharif/Rabi",
      water: "Moderate",
      temp: "18-27°C",
      soil: "Old Alluvial",
      harvest: "90-110 days",
      tips: "Avoid waterlogging as it is highly sensitive to excess moisture.",
      image: "https://images.unsplash.com/photo-1551730459-92db2a308d6a?auto=format&fit=crop&q=80&w=400"
    },
    {
      name: "Sugarcane",
      season: "Annual",
      water: "High",
      temp: "21-27°C",
      soil: "Deep rich loamy",
      harvest: "10-12 months",
      tips: "Requires long duration of sunshine and high humidity for sugar accumulation.",
      image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&q=80&w=400"
    }
  ];

  return (
    <section id="guide" className="py-20 px-6 max-w-7xl mx-auto">
      <div className="mb-12">
        <h2 className="text-4xl font-bold text-slate-900 mb-4">Crop Management Guide</h2>
        <p className="text-slate-600 max-w-xl">Expert advice on growing and maintaining healthy crops throughout the season.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {crops.map((crop, i) => (
          <motion.div 
            key={i}
            whileHover={{ y: -10 }}
            className="bg-white rounded-[2.5rem] overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all"
          >
            <div className="h-48 overflow-hidden">
              <GeneratedImage 
                prompt={crop.name + " crop in a field"} 
                alt={crop.name} 
                className="w-full h-full object-cover"
                fallbackUrl={crop.image}
              />
            </div>
            <div className="p-8">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-2xl font-bold text-slate-900">{crop.name}</h3>
                <span className="text-xs font-bold uppercase tracking-wider text-agri-green bg-agri-light px-3 py-1 rounded-full">
                  {crop.season}
                </span>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="flex items-center gap-2 text-slate-500 text-sm">
                  <Droplets size={16} className="text-blue-500" />
                  <span>{crop.water} Water</span>
                </div>
                <div className="flex items-center gap-2 text-slate-500 text-sm">
                  <Thermometer size={16} className="text-orange-500" />
                  <span>{crop.temp}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-500 text-sm">
                  <Wind size={16} className="text-slate-400" />
                  <span>{crop.soil}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-500 text-sm">
                  <Sprout size={16} className="text-agri-green" />
                  <span>{crop.harvest}</span>
                </div>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl">
                <p className="text-xs text-slate-600 leading-relaxed italic">
                  " {crop.tips} "
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
