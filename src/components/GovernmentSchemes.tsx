import React from 'react';
import { motion } from 'motion/react';
import { Landmark, ShieldCheck, CreditCard, Sprout, Droplets, FileText, ArrowRight } from 'lucide-react';

interface Scheme {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  benefits: string;
  color: string;
  url: string;
}

const schemes: Scheme[] = [
  {
    id: '1',
    title: 'PM-Kisan Samman Nidhi',
    description: 'Direct income support of ₹6,000 per year to all landholding farmer families.',
    icon: <Landmark className="text-emerald-600" />,
    benefits: '₹2,000 every 4 months directly to bank account.',
    color: 'bg-emerald-50 border-emerald-100',
    url: 'https://pmkisan.gov.in/'
  },
  {
    id: '2',
    title: 'PM Fasal Bima Yojana',
    description: 'Crop insurance scheme to provide financial support to farmers suffering crop loss.',
    icon: <ShieldCheck className="text-blue-600" />,
    benefits: 'Low premium rates and full sum insured for crop damage.',
    color: 'bg-blue-50 border-blue-100',
    url: 'https://pmfby.gov.in/'
  },
  {
    id: '3',
    title: 'Kisan Credit Card (KCC)',
    description: 'Provides farmers with timely access to credit for their cultivation and other needs.',
    icon: <CreditCard className="text-amber-600" />,
    benefits: 'Loans at low interest rates (4%) for agricultural needs.',
    color: 'bg-amber-50 border-amber-100',
    url: 'https://www.myscheme.gov.in/schemes/kcc'
  },
  {
    id: '4',
    title: 'Soil Health Card Scheme',
    description: 'Helps farmers to know the nutrient status of their soil and use fertilizers accordingly.',
    icon: <Sprout className="text-green-600" />,
    benefits: 'Detailed report on soil health and fertilizer recommendations.',
    color: 'bg-green-50 border-green-100',
    url: 'https://www.soilhealth.dac.gov.in/'
  },
  {
    id: '5',
    title: 'PM Krishi Sinchai Yojana',
    description: 'Focuses on creating protective irrigation and improving water use efficiency.',
    icon: <Droplets className="text-cyan-600" />,
    benefits: 'Subsidies for micro-irrigation systems like drip and sprinkler.',
    color: 'bg-cyan-50 border-cyan-100',
    url: 'https://pmksy.gov.in/'
  },
  {
    id: '6',
    title: 'e-NAM (National Agriculture Market)',
    description: 'Online trading platform for agricultural commodities in India.',
    icon: <FileText className="text-purple-600" />,
    benefits: 'Better price discovery and smooth marketing of produce.',
    color: 'bg-purple-50 border-purple-100',
    url: 'https://www.enam.gov.in/'
  }
];

export const GovernmentSchemes = () => {
  return (
    <section id="schemes" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-agri-green font-bold uppercase tracking-widest text-sm mb-4 block">Financial Support</span>
              <h2 className="text-5xl font-bold text-slate-900 mb-6 leading-tight">Government Schemes & Subsidies</h2>
              <p className="text-slate-600 text-lg leading-relaxed">
                Stay updated with the latest financial aid, insurance programs, and technical support provided by the government to empower your farming journey.
              </p>
            </motion.div>
          </div>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-3 shadow-xl hover:bg-slate-800 transition-all"
          >
            Explore All Programs <ArrowRight size={20} />
          </motion.button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {schemes.map((scheme, index) => (
            <motion.div
              key={scheme.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className={`p-8 rounded-[2.5rem] border ${scheme.color} transition-all group cursor-pointer h-full flex flex-col`}
            >
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-8 shadow-sm group-hover:shadow-md transition-all">
                {scheme.icon}
              </div>
              
              <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-agri-green transition-colors">
                {scheme.title}
              </h3>
              
              <p className="text-slate-600 mb-6 flex-grow">
                {scheme.description}
              </p>
              
              <div className="pt-6 border-t border-slate-200/50">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Key Benefit</p>
                <p className="text-sm font-semibold text-slate-800">{scheme.benefits}</p>
              </div>
              
              <a 
                href={scheme.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 w-full py-4 rounded-xl bg-white border border-slate-200 text-slate-900 font-bold text-sm hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all text-center block"
              >
                Apply Now
              </a>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 p-12 rounded-[3rem] bg-agri-light border border-agri-green/10 flex flex-col md:flex-row items-center justify-between gap-8"
        >
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-agri-green rounded-2xl flex items-center justify-center text-white shadow-lg">
              <FileText size={32} />
            </div>
            <div>
              <h4 className="text-2xl font-bold text-slate-900">Need help with documentation?</h4>
              <p className="text-slate-600">Our AI assistant can help you prepare the required documents for any scheme.</p>
            </div>
          </div>
          <button className="bg-agri-green text-white px-10 py-5 rounded-2xl font-bold shadow-xl shadow-agri-green/20 hover:scale-105 transition-all whitespace-nowrap">
            Get AI Assistance
          </button>
        </motion.div>
      </div>
    </section>
  );
};
