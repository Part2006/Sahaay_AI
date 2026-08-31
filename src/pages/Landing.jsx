import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { Activity, BarChart, Users, MessageSquare, ArrowRight } from 'lucide-react';

export default function Landing() {
  const navigate = useNavigate();
  const { userConsent, t } = useContext(AppContext);

  const handleGetStarted = () => {
    if (userConsent) {
      navigate('/auth');
    } else {
      navigate('/consent');
    }
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-[80vh] flex flex-col justify-center px-4 py-12 md:py-24 transition-colors duration-200">
      <div className="max-w-5xl mx-auto text-center space-y-8 animate-slide-in">
        

        {/* Hero Title */}
        <h1 className="text-3xl md:text-5xl font-black text-slate-800 dark:text-slate-100 tracking-tight leading-tight">
          {t('landingTitle1')}<br />
          <span className="text-teal-600 dark:text-teal-400">{t('landingTitle2')}</span>
        </h1>

        {/* Description */}
        <p className="text-slate-500 dark:text-slate-400 text-xs md:text-sm max-w-2xl mx-auto leading-relaxed">
          {t('landingDesc')}
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button 
            onClick={handleGetStarted}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-bold px-8 py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer text-xs"
          >
            {t('getStarted')}
            <ArrowRight className="w-4 h-4" />
          </button>
          <button 
            onClick={() => navigate('/role-selection')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white dark:bg-slate-900 hover:bg-slate-500 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-350 font-bold px-8 py-3.5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm transition-all duration-200 cursor-pointer text-xs"
          >
            {t('exploreDemo')}
          </button>
        </div>

        {/* USP highlights card */}
        <div className="bg-teal-50/50 dark:bg-teal-950/20 border border-teal-100 dark:border-teal-900/60 rounded-2xl p-5 max-w-xl mx-auto mt-8">
          <p className="text-[10px] font-bold text-teal-800 dark:text-teal-400 uppercase tracking-wider">{t('coreUsp')}</p>
          <p className="text-xs md:text-sm font-semibold text-teal-900 dark:text-teal-200 mt-1">
            "{t('uspText')}"
          </p>
        </div>

        {/* Core Capabilities Cards Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-12 text-left">
          
          {/* Card 1: Dynamic Distress Scoring */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-100 dark:border-slate-800 shadow-xs flex flex-col justify-between h-44 hover:shadow-md transition-shadow">
            <div className="w-10 h-10 bg-teal-50 dark:bg-teal-950/20 text-teal-600 dark:text-teal-400 rounded-lg flex items-center justify-center mb-3">
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-800 dark:text-slate-200 text-xs mb-1.5">{t('dynamicDistressScoring')}</h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal">
                {t('dynamicDistressScoringDesc')}
              </p>
            </div>
          </div>

          {/* Card 2: Multi-Level Monitoring */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-100 dark:border-slate-800 shadow-xs flex flex-col justify-between h-44 hover:shadow-md transition-shadow">
            <div className="w-10 h-10 bg-teal-50 dark:bg-teal-950/20 text-teal-600 dark:text-teal-400 rounded-lg flex items-center justify-center mb-3">
              <BarChart className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-800 dark:text-slate-200 text-xs mb-1.5">{t('multiLevelMonitoring')}</h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal">
                {t('multiLevelMonitoringDesc')}
              </p>
            </div>
          </div>

          {/* Card 3: Automated Case Prioritisation */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-100 dark:border-slate-800 shadow-xs flex flex-col justify-between h-44 hover:shadow-md transition-shadow">
            <div className="w-10 h-10 bg-teal-50 dark:bg-teal-950/20 text-teal-600 dark:text-teal-400 rounded-lg flex items-center justify-center mb-3">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-800 dark:text-slate-200 text-xs mb-1.5">{t('autoCasePrioritisation')}</h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal">
                {t('autoCasePrioritisationDesc')}
              </p>
            </div>
          </div>

          {/* Card 4: Multilingual Conversational AI */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-100 dark:border-slate-800 shadow-xs flex flex-col justify-between h-44 hover:shadow-md transition-shadow">
            <div className="w-10 h-10 bg-teal-50 dark:bg-teal-950/20 text-teal-600 dark:text-teal-400 rounded-lg flex items-center justify-center mb-3">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-800 dark:text-slate-200 text-xs mb-1.5">{t('multilingualConversationalAi')}</h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal">
                {t('multilingualConversationalAiDesc')}
              </p>
            </div>
          </div>

        </div>

        {/* Warning disclaimer */}
        <div className="text-[10px] text-slate-400 dark:text-slate-500 max-w-lg mx-auto pt-8 border-t border-slate-100 dark:border-slate-900 leading-normal">
          <p className="font-semibold">
            {t('disclaimerText')}
          </p>
        </div>

      </div>
    </div>
  );
}
