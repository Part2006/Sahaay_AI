import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../../context/AppContext';
import RiskBadge from '../../components/RiskBadge';
import { 
  Loader2, Brain, TrendingUp, AlertTriangle, ShieldCheck, 
  ArrowRight, ShieldAlert, CheckCircle, Calendar, RefreshCw 
} from 'lucide-react';

export default function AIAnalysis() {
  const { checkins, showToast, bookAppointment, t } = useContext(AppContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [loadingStep, setLoadingStep] = useState(0);

  // Get last checkin details
  const lastCheckin = checkins[checkins.length - 1] || {
    mood: 5, stress: 5, sleep: 5, functioning: 5, risk: 'Moderate', riskValue: 50
  };

  const steps = [
    t('stepRetrieving'),
    t('stepAnalyzing'),
    t('stepRunningTrend'),
    t('stepExecuting'),
    t('stepFinalizing')
  ];

  useEffect(() => {
    let timer;
    if (loadingStep < steps.length) {
      timer = setTimeout(() => {
        setLoadingStep(prev => prev + 1);
      }, 700);
    } else {
      setLoading(false);
      showToast(t('aiDistressComplete'), 'success');
      // If distress is high, trigger Feature 4 contingent escalation automatically!
      if (lastCheckin.risk === 'Needs Review') {
        bookAppointment("Dr. Ananya Sharma", new Date().toLocaleDateString(), "Urgent (Contingent Escaled)");
      }
    }
    return () => clearTimeout(timer);
  }, [loadingStep]);

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-[70vh] flex flex-col justify-center py-4 transition-colors duration-200">
      <div className="max-w-2xl w-full mx-auto bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-md overflow-hidden p-6 md:p-8 space-y-6">
        
        {loading ? (
          /* Loading states */
          <div className="py-12 flex flex-col items-center justify-center space-y-6 text-center">
            <Loader2 className="w-12 h-12 text-teal-600 animate-spin" />
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-205">{t('calcDistressRisk')}</h3>
              <p className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold font-mono animate-pulse">
                {steps[loadingStep] || t('stepFinalizing')}
              </p>
            </div>
            <div className="w-48 bg-slate-100 dark:bg-slate-805 h-1.5 rounded-full overflow-hidden">
              <div 
                className="bg-teal-600 h-full transition-all duration-300"
                style={{ width: `${(loadingStep / steps.length) * 100}%` }}
              ></div>
            </div>
          </div>
        ) : (
          /* Complete Report */
          <div className="space-y-6 animate-slide-in">
            
            {/* Title */}
            <div className="text-center space-y-1.5">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-400 text-xs font-semibold rounded-full border border-teal-100 dark:border-teal-900">
                <Brain className="w-3.5 h-3.5" />
                {t('aiDistressComplete')}
              </div>
              <h2 className="text-xl font-black text-slate-800 dark:text-slate-100 tracking-tight">{t('aiAssistedReportTitle')}</h2>
            </div>

            {/* Score box */}
            <div className="p-6 bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-805 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">{t('calcDistressRiskLabel')}</span>
                <div className="flex items-center gap-2">
                  <span className="text-3xl font-extrabold text-slate-800 dark:text-slate-200 tracking-tight">{lastCheckin.riskValue}% {t('riskText')}</span>
                  <RiskBadge risk={lastCheckin.risk} />
                </div>
              </div>
              
              <div className="text-left sm:text-right space-y-1">
                <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 block">{t('aiTrendIndicator')}</span>
                <span className={`text-xs font-bold ${
                  lastCheckin.risk === 'Needs Review' 
                    ? 'text-rose-600 dark:text-rose-400' 
                    : lastCheckin.risk === 'Moderate'
                    ? 'text-amber-600 dark:text-amber-450'
                    : 'text-emerald-600 dark:text-emerald-450'
                }`}>
                  {lastCheckin.risk === 'Needs Review' ? t('elevatedTrend') : lastCheckin.risk === 'Moderate' ? t('unstableTrend') : t('lowRiskBaseline')}
                </span>
              </div>
            </div>

            {/* Feature 4 Contingent Escalation Box */}
            {lastCheckin.risk === 'Needs Review' && (
              <div className="p-5 bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900 rounded-xl flex items-start gap-4 animate-pulse">
                <ShieldAlert className="w-6 h-6 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-rose-900 dark:text-rose-350 uppercase tracking-wider">{t('contingentActivated')}</h4>
                  <p className="text-[11px] text-rose-800 dark:text-rose-400 leading-relaxed font-semibold">
                    {t('contingentAlertDesc').replace('{score}', lastCheckin.riskValue)}
                  </p>
                </div>
              </div>
            )}

            {/* Trends breakdown */}
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3 border border-slate-100 dark:border-slate-800 rounded-xl">
                <span className="text-[9px] text-slate-400 dark:text-slate-500 uppercase tracking-wider block font-bold">{t('moodScore')}</span>
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200">{lastCheckin.mood}/10</span>
              </div>
              <div className="p-3 border border-slate-100 dark:border-slate-800 rounded-xl">
                <span className="text-[9px] text-slate-400 dark:text-slate-500 uppercase tracking-wider block font-bold">{t('stressScore')}</span>
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200">{lastCheckin.stress}/10</span>
              </div>
              <div className="p-3 border border-slate-100 dark:border-slate-800 rounded-xl">
                <span className="text-[9px] text-slate-400 dark:text-slate-500 uppercase tracking-wider block font-bold">{t('sleepScore')}</span>
                <span className="text-xs font-bold text-slate-800 dark:text-slate-200">{lastCheckin.sleep}/10</span>
              </div>
            </div>

            {/* Disclaimers */}
            <div className="flex gap-2.5 p-3.5 border border-slate-100 dark:border-slate-800 rounded-xl text-[10px] text-slate-400 dark:text-slate-500 leading-relaxed">
              <ShieldCheck className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
              <p>{t('disclaimer')}</p>
            </div>

            {/* Buttons */}
            <div className="flex gap-3 pt-2">
              <button 
                onClick={() => navigate('/user/journey')}
                className="flex-1 py-3 bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs rounded-xl shadow-xs transition-all text-center flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {t('viewJourney')}
                <ArrowRight className="w-4 h-4" />
              </button>
              <button 
                onClick={() => navigate('/user/dashboard')}
                className="py-3 px-6 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-350 font-semibold text-xs rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 transition-all text-center cursor-pointer"
              >
                {t('backToDashboard')}
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
