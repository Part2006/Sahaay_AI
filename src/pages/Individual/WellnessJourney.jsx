import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../../context/AppContext';
import RiskBadge from '../../components/RiskBadge';
import { 
  Smile, Moon, AlertTriangle, ArrowRight, Activity, TrendingUp, Calendar, Info
} from 'lucide-react';
import { 
  AreaChart, Area, LineChart, Line, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, BarChart, Bar, Legend
} from 'recharts';

export default function WellnessJourney() {
  const { checkins, showToast, darkMode, t } = useContext(AppContext);
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('all');

  const handleRequestFollowup = () => {
    showToast(t('followupRequestedToast'), 'success');
    navigate('/user/find-professional');
  };

  const chartData = checkins.map(c => ({
    ...c,
    date: c.date,
    mood: c.mood,
    stress: c.stress,
    sleep: c.sleep,
    risk: c.riskValue
  }));

  const weeks = [
    { week: `${t('week')} 1`, status: t('low'), color: 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 border-emerald-100 dark:border-emerald-900/60', dot: 'bg-emerald-500' },
    { week: `${t('week')} 2`, status: t('low'), color: 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 border-emerald-100 dark:border-emerald-900/60', dot: 'bg-emerald-500' },
    { week: `${t('week')} 3`, status: t('moderate'), color: 'bg-amber-50 dark:bg-amber-950/20 text-amber-700 dark:text-amber-400 border-amber-100 dark:border-amber-900/60', dot: 'bg-amber-500' },
    { week: `${t('week')} 4`, status: t('needs_review'), color: 'bg-red-50 dark:bg-red-950/20 text-red-700 dark:text-red-400 border-red-100 dark:border-red-900/60', dot: 'bg-red-500' },
  ];

  return (
    <div className="space-y-6">
      
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">{t('myWellnessJourney')}</h2>
          <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5">{t('visualizeLongitudinal')}</p>
        </div>
        <button 
          onClick={handleRequestFollowup}
          className="px-4 py-2.5 bg-teal-600 text-white font-semibold text-xs rounded-xl shadow-sm hover:bg-teal-700 flex items-center justify-center gap-1.5 transition-all self-start cursor-pointer"
        >
          {t('requestFollowupBtn')}
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Week milestones */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs">
        <h4 className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-4">{t('longitudinalProgression')}</h4>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          {weeks.map((w, idx) => (
            <div key={idx} className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/20 dark:bg-slate-900 flex items-center justify-between">
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500">{w.week}</span>
                <p className="text-xs font-extrabold text-slate-800 dark:text-slate-205">{t('caseloadBaseline')}</p>
              </div>
              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border ${w.color}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${w.dot} animate-pulse`}></span>
                {w.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Flag Alert Box */}
      <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900 rounded-2xl p-5 flex items-start gap-4">
        <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-500 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h4 className="text-xs font-bold text-amber-900 dark:text-amber-300 uppercase tracking-wider">{t('trendDetected')}</h4>
          <p className="text-xs text-amber-800 dark:text-amber-400 leading-relaxed">
            {t('trendDetectedDesc')}
          </p>
        </div>
      </div>

      {/* Recharts Graphical View */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-6">
        
        {/* Tabs */}
        <div className="flex flex-wrap border-b border-slate-100 dark:border-slate-800 gap-1 pb-1">
          {[
            { id: 'all', label: t('allIndicators') },
            { id: 'mood', label: t('moodTrend') },
            { id: 'stress', label: t('stressTrend') },
            { id: 'sleep', label: t('sleepTrend') },
            { id: 'risk', label: t('riskTrend') }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                activeTab === tab.id 
                  ? 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200' 
                  : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Chart Window */}
        <div className="h-80 w-full text-slate-700">
          <ResponsiveContainer width="100%" height="100%">
            {activeTab === 'all' ? (
              <LineChart data={chartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={darkMode ? "#1e293b" : "#f1f5f9"} />
                <XAxis dataKey="date" tickLine={false} axisLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 500 }} />
                <YAxis domain={[0, 10]} tickLine={false} axisLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 500 }} />
                <Tooltip contentStyle={{ backgroundColor: darkMode ? '#0f172a' : '#fff', borderRadius: '12px', border: darkMode ? '1px solid #1e293b' : '1px solid #f1f5f9', color: darkMode ? '#f8fafc' : '#0f172a' }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', fontWeight: 600 }} />
                <Line type="monotone" dataKey="mood" stroke="#0d9488" strokeWidth={2.5} dot={{ r: 4 }} name={t('moodScore')} />
                <Line type="monotone" dataKey="stress" stroke="#f59e0b" strokeWidth={2.5} dot={{ r: 4 }} name={t('stressScore')} />
                <Line type="monotone" dataKey="sleep" stroke="#0ea5e9" strokeWidth={2.5} dot={{ r: 4 }} name={t('sleepScore')} />
              </LineChart>
            ) : activeTab === 'mood' ? (
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorMoodTab" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0d9488" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#0d9488" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={darkMode ? "#1e293b" : "#f1f5f9"} />
                <XAxis dataKey="date" tickLine={false} axisLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 500 }} />
                <YAxis domain={[0, 10]} tickLine={false} axisLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 500 }} />
                <Tooltip contentStyle={{ backgroundColor: darkMode ? '#0f172a' : '#fff', borderRadius: '12px', border: darkMode ? '1px solid #1e293b' : '1px solid #f1f5f9', color: darkMode ? '#f8fafc' : '#0f172a' }} />
                <Area type="monotone" dataKey="mood" stroke="#0d9488" strokeWidth={2.5} fillOpacity={1} fill="url(#colorMoodTab)" name={t('moodScore')} />
              </AreaChart>
            ) : activeTab === 'stress' ? (
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorStressTab" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={darkMode ? "#1e293b" : "#f1f5f9"} />
                <XAxis dataKey="date" tickLine={false} axisLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 500 }} />
                <YAxis domain={[0, 10]} tickLine={false} axisLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 500 }} />
                <Tooltip contentStyle={{ backgroundColor: darkMode ? '#0f172a' : '#fff', borderRadius: '12px', border: darkMode ? '1px solid #1e293b' : '1px solid #f1f5f9', color: darkMode ? '#f8fafc' : '#0f172a' }} />
                <Area type="monotone" dataKey="stress" stroke="#f59e0b" strokeWidth={2.5} fillOpacity={1} fill="url(#colorStressTab)" name={t('stressScore')} />
              </AreaChart>
            ) : activeTab === 'sleep' ? (
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorSleepTab" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={darkMode ? "#1e293b" : "#f1f5f9"} />
                <XAxis dataKey="date" tickLine={false} axisLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 500 }} />
                <YAxis domain={[0, 10]} tickLine={false} axisLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 500 }} />
                <Tooltip contentStyle={{ backgroundColor: darkMode ? '#0f172a' : '#fff', borderRadius: '12px', border: darkMode ? '1px solid #1e293b' : '1px solid #f1f5f9', color: darkMode ? '#f8fafc' : '#0f172a' }} />
                <Area type="monotone" dataKey="sleep" stroke="#0ea5e9" strokeWidth={2.5} fillOpacity={1} fill="url(#colorSleepTab)" name={t('sleepScore')} />
              </AreaChart>
            ) : (
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRiskTab" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={darkMode ? "#1e293b" : "#f1f5f9"} />
                <XAxis dataKey="date" tickLine={false} axisLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 500 }} />
                <YAxis domain={[0, 100]} tickLine={false} axisLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 500 }} />
                <Tooltip contentStyle={{ backgroundColor: darkMode ? '#0f172a' : '#fff', borderRadius: '12px', border: darkMode ? '1px solid #1e293b' : '1px solid #f1f5f9', color: darkMode ? '#f8fafc' : '#0f172a' }} />
                <Area type="monotone" dataKey="risk" stroke="#ef4444" strokeWidth={2.5} fillOpacity={1} fill="url(#colorRiskTab)" name={`${t('calcDistressRiskLabel')} %`} />
              </AreaChart>
            )}
          </ResponsiveContainer>
        </div>

        {/* Explainability Info */}
        <div className="flex gap-2 p-3 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 rounded-xl text-slate-400 text-[10px]">
          <Info className="w-4 h-4 text-sky-500 shrink-0 mt-0.5" />
          <p>
            {t('graphsDisplayDesc')}
          </p>
        </div>

      </div>

    </div>
  );
}
