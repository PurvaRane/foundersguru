import React, { useState, useEffect } from 'react';
import { generateStrategyFramework } from '../services/geminiService';
import LoadingSpinner from './LoadingSpinner';

interface StrategicOutlookProps {
  organizationProfile: any;
}

const StrategicOutlook: React.FC<StrategicOutlookProps> = ({ organizationProfile }) => {
  const [activeTab, setActiveTab] = useState<'swot' | 'pulse' | 'roadmap'>('swot');
  const [data, setData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  const fetchData = async (type: 'swot' | 'pulse' | 'roadmap') => {
    setIsLoading(true);
    try {
      const result = await generateStrategyFramework(type, organizationProfile);
      setData(result);
    } catch (error) {
      console.error('Failed to fetch strategy:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (organizationProfile) {
      fetchData(activeTab);
    }
  }, [activeTab, organizationProfile]);

  if (!organizationProfile) return null;

  return (
    <div className="bg-white dark:bg-dark-card-bg rounded-[2.5rem] p-8 shadow-xl border border-gray-100 dark:border-dark-gray-800 animate-slideUp">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
        <div>
          <h3 className="text-2xl font-black text-text-primary dark:text-dark-text-primary tracking-tight">Venture Outlook</h3>
          <p className="text-sm text-text-secondary dark:text-dark-text-secondary font-medium opacity-60">AI-synthesized strategic focus</p>
        </div>
        
        <div className="flex bg-gray-50 dark:bg-dark-gray-900/50 p-1.5 rounded-2xl border border-gray-100 dark:border-dark-gray-800">
          {(['swot', 'pulse', 'roadmap'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-xl text-[0.6rem] font-black uppercase tracking-widest transition-all ${
                activeTab === tab 
                ? 'bg-white dark:bg-dark-gray-800 text-primary shadow-sm' 
                : 'text-gray-400 hover:text-text-primary dark:hover:text-dark-text-primary'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <div className="h-64 flex flex-col items-center justify-center space-y-4">
          <LoadingSpinner />
          <p className="text-[0.6rem] font-bold text-gray-400 uppercase tracking-widest animate-pulse">Running Strategy Logic...</p>
        </div>
      ) : (
        <div className="min-h-64">
          {activeTab === 'swot' && data && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { label: 'Strengths', items: data.strengths, color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-500/10' },
                { label: 'Weaknesses', items: data.weaknesses, color: 'text-amber-500 bg-amber-50 dark:bg-amber-500/10' },
                { label: 'Opportunities', items: data.opportunities, color: 'text-blue-500 bg-blue-50 dark:bg-blue-500/10' },
                { label: 'Threats', items: data.threats, color: 'text-rose-500 bg-rose-50 dark:bg-rose-500/10' },
              ].map((sect) => (
                <div key={sect.label} className={`${sect.color} p-5 rounded-3xl border border-transparent hover:border-current/10 transition-all`}>
                  <h4 className="text-[0.65rem] font-black uppercase tracking-widest mb-3 opacity-80">{sect.label}</h4>
                  <ul className="space-y-2">
                    {sect.items?.map((item: string, i: number) => (
                      <li key={i} className="text-xs font-bold leading-relaxed opacity-90">• {item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'pulse' && data && (
            <div className="space-y-4">
              {[
                { label: 'Friction (The Problem)', content: data.friction, icon: '🔥' },
                { label: 'Relief (The Solution)', content: data.relief, icon: '💧' },
                { label: 'Edge (The Advantage)', content: data.edge, icon: '⚡' },
                { label: 'Fuel (The Revenue)', content: data.fuel, icon: '🔋' },
              ].map((rect) => (
                <div key={rect.label} className="flex items-start space-x-5 p-5 bg-gray-50/50 dark:bg-dark-gray-800/30 rounded-3xl border border-gray-100 dark:border-dark-gray-800">
                  <div className="text-2xl mt-1">{rect.icon}</div>
                  <div className="space-y-1">
                    <h4 className="text-[0.65rem] font-black uppercase tracking-widest text-gray-400">{rect.label}</h4>
                    <p className="text-sm font-bold text-text-primary dark:text-dark-text-primary leading-relaxed">{rect.content}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'roadmap' && data && (
            <div className="relative pl-8 space-y-8 before:content-[''] before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-gray-100 dark:before:bg-dark-gray-800">
              {[
                { label: 'Month 1', content: data.month1, status: 'Setup' },
                { label: 'Month 3', content: data.month3, status: 'Growth' },
                { label: 'Month 6', content: data.month6, status: 'Scale' },
              ].map((step, i) => (
                <div key={step.label} className="relative">
                  <div className="absolute -left-[2.35rem] top-1 w-5 h-5 rounded-full bg-white dark:bg-dark-card-bg border-4 border-primary shadow-sm z-10"></div>
                  <div className="space-y-1">
                    <div className="flex items-center space-x-3">
                      <h4 className="text-[0.65rem] font-black uppercase tracking-widest text-primary">{step.label}</h4>
                      <span className="px-2 py-0.5 bg-primary/5 text-primary text-[0.5rem] font-black rounded-md uppercase tracking-widest">{step.status}</span>
                    </div>
                    <p className="text-sm font-bold text-text-primary dark:text-dark-text-primary">{step.content}</p>
                  </div>
                </div>
              ))}
              <div className="p-4 bg-rose-50 dark:bg-rose-500/10 rounded-2xl border border-rose-100 dark:border-rose-900/20">
                <h4 className="text-[0.6rem] font-black uppercase tracking-widest text-rose-500 mb-1">Critical Risk</h4>
                <p className="text-xs font-bold text-rose-700 dark:text-rose-300">{data.mainRisk}</p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default StrategicOutlook;
