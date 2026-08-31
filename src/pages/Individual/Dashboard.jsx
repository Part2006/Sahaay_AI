import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../../context/AppContext';
import RiskBadge from '../../components/RiskBadge';
import { 
  Sparkles, AlertCircle, ArrowRight, Activity, 
  Smile, Moon, CheckCircle, ChevronRight, UserPlus, Lock
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';

export default function UserDashboard() {
  const { checkins, appointments, userName, t, darkMode, hasCompletedCheckinToday } = useContext(AppContext);
  const navigate = useNavigate();

  // Get last checkin details
  const lastCheckin = checkins[checkins.length - 1] || {
    mood: 5, stress: 5, sleep: 5, functioning: 5, risk: 'Moderate', riskValue: 50
  };

  // Convert to 100 point scale for cards
  const moodScore = Math.round(lastCheckin.mood * 10);
  const stressScore = Math.round(lastCheckin.stress * 10);
  const sleepScore = Math.round(lastCheckin.sleep * 10);
  const funcScore = Math.round(lastCheckin.functioning * 10);

  return (
    <div className="space-y-6">
      
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">
            {t('welcome')}, {userName || 'User'} 👋
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5">{t('wellnessGreeting')}</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate('/user/facescan')}
            className="px-4 py-2 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 font-semibold border border-slate-200 dark:border-slate-800 text-xs rounded-xl shadow-xs hover:bg-slate-500 dark:hover:bg-slate-805 flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
            {t('quickFaceScanBtn')}
          </button>
          <button 
            onClick={() => navigate('/user/checkin')}
            className="px-4 py-2 bg-teal-600 text-white font-semibold text-xs rounded-xl shadow-sm hover:bg-teal-700 flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <CheckCircle className="w-3.5 h-3.5" />
            {hasCompletedCheckinToday ? t('checkin') + ' ' + t('completeText') || 'Check-in Submitted' : t('completeCheckin')}
          </button>
        </div>
      </div>

      {/* Wellness Summary Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Status Card */}
        {hasCompletedCheckinToday ? (
          <div className="lg:col-span-4 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6 animate-slide-in">
            <div className="space-y-2">
              <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">{t('distressRiskEst')}</span>
              <div className="flex items-center gap-3">
                <span className="text-2xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">
                  {lastCheckin.riskValue}% {t('riskText')}
                </span>
                <RiskBadge risk={lastCheckin.risk} />
              </div>
              <p className="text-slate-500 dark:text-slate-400 text-xs max-w-xl leading-relaxed">
                {t('riskExplainText')} <span className="font-bold text-slate-700 dark:text-slate-200">{t(lastCheckin.risk.toLowerCase()) || lastCheckin.risk}</span>.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button 
                onClick={() => navigate('/user/journey')}
                className="px-4 py-2.5 bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {t('viewJourney')}
                <ChevronRight className="w-4 h-4" />
              </button>
              <button 
                onClick={() => navigate('/user/find-professional')}
                className="px-4 py-2.5 bg-teal-600 text-white text-xs font-semibold rounded-xl hover:bg-teal-700 transition-all flex items-center justify-center gap-1.5 cursor-pointer animate-pulse"
              >
                {t('supportEscalationBtn')}
              </button>
            </div>
          </div>
        ) : (
          <div className="lg:col-span-4 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <span className="text-[10px] font-bold text-rose-500 uppercase tracking-wider block">{t('checkinRequiredText')}</span>
              <div className="flex items-center gap-2.5">
                <AlertCircle className="w-5 h-5 text-rose-500 animate-pulse animate-bounce" />
                <h3 className="text-base font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">{t('checkinPendingTitle')}</h3>
              </div>
              <p className="text-slate-500 dark:text-slate-400 text-xs max-w-xl leading-relaxed">
                {t('checkinPendingDesc')}
              </p>
            </div>
            <div>
              <button 
                onClick={() => navigate('/user/checkin')}
                className="w-full md:w-auto px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
              >
                <CheckCircle className="w-4 h-4" />
                {t('startCheckinBtn')}
              </button>
            </div>
          </div>
        )}

        {/* Mood Card */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs flex flex-col justify-between relative overflow-hidden group">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{t('moodScore')}</span>
            <Smile className="w-4 h-4 text-teal-600" />
          </div>
          {hasCompletedCheckinToday ? (
            <div className="animate-slide-in">
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-extrabold text-slate-800 dark:text-slate-200 tracking-tight">{moodScore}</span>
                <span className="text-xs text-slate-400">/100</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full mt-3 overflow-hidden">
                <div 
                  className="bg-teal-500 h-full transition-all duration-500" 
                  style={{ width: `${moodScore}%` }}
                ></div>
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="flex items-center gap-1 text-slate-400 dark:text-slate-500">
                <Lock className="w-3.5 h-3.5 text-slate-400" />
                <span className="text-xs font-bold font-mono">--</span>
              </div>
              <span className="text-[9px] text-slate-400 dark:text-slate-500 block font-semibold">{t('calcAfterCheckin')}</span>
            </div>
          )}
        </div>

        {/* Stress Card */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs flex flex-col justify-between relative overflow-hidden group">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{t('stressScore')}</span>
            <AlertCircle className="w-4 h-4 text-amber-500" />
          </div>
          {hasCompletedCheckinToday ? (
            <div className="animate-slide-in">
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-extrabold text-slate-800 dark:text-slate-200 tracking-tight">{stressScore}</span>
                <span className="text-xs text-slate-400">/100</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full mt-3 overflow-hidden">
                <div 
                  className="bg-amber-500 h-full transition-all duration-500" 
                  style={{ width: `${stressScore}%` }}
                ></div>
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="flex items-center gap-1 text-slate-400 dark:text-slate-500">
                <Lock className="w-3.5 h-3.5 text-slate-400" />
                <span className="text-xs font-bold font-mono">--</span>
              </div>
              <span className="text-[9px] text-slate-400 dark:text-slate-500 block font-semibold">{t('calcAfterCheckin')}</span>
            </div>
          )}
        </div>

        {/* Sleep Card */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs flex flex-col justify-between relative overflow-hidden group">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{t('sleepScore')}</span>
            <Moon className="w-4 h-4 text-sky-500" />
          </div>
          {hasCompletedCheckinToday ? (
            <div className="animate-slide-in">
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-extrabold text-slate-800 dark:text-slate-200 tracking-tight">{sleepScore}</span>
                <span className="text-xs text-slate-400">/100</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full mt-3 overflow-hidden">
                <div 
                  className="bg-sky-500 h-full transition-all duration-500" 
                  style={{ width: `${sleepScore}%` }}
                ></div>
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="flex items-center gap-1 text-slate-400 dark:text-slate-500">
                <Lock className="w-3.5 h-3.5 text-slate-400" />
                <span className="text-xs font-bold font-mono">--</span>
              </div>
              <span className="text-[9px] text-slate-400 dark:text-slate-500 block font-semibold">{t('calcAfterCheckin')}</span>
            </div>
          )}
        </div>

        {/* Functioning Card */}
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs flex flex-col justify-between relative overflow-hidden group">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{t('functioningScore')}</span>
            <Activity className="w-4 h-4 text-indigo-500" />
          </div>
          {hasCompletedCheckinToday ? (
            <div className="animate-slide-in">
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-extrabold text-slate-800 dark:text-slate-200 tracking-tight">{funcScore}</span>
                <span className="text-xs text-slate-400">/100</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full mt-3 overflow-hidden">
                <div 
                  className="bg-indigo-500 h-full transition-all duration-500" 
                  style={{ width: `${funcScore}%` }}
                ></div>
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="flex items-center gap-1 text-slate-400 dark:text-slate-500">
                <Lock className="w-3.5 h-3.5 text-slate-400" />
                <span className="text-xs font-bold font-mono">--</span>
              </div>
              <span className="text-[9px] text-slate-400 dark:text-slate-500 block font-semibold">{t('calcAfterCheckin')}</span>
            </div>
          )}
        </div>

      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Trend Chart */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs relative overflow-hidden">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-bold text-slate-800 dark:text-slate-200 text-sm">{t('sevenDayTrend')}</h3>
              <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5">{t('sevenDaySub')}</p>
            </div>
            <div className="flex items-center gap-4 text-[10px] font-bold text-slate-500">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 bg-teal-500 rounded-full"></span> {t('moodScore')}
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 bg-amber-500 rounded-full"></span> {t('stressScore')}
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 bg-sky-500 rounded-full"></span> {t('sleepScore')}
              </div>
            </div>
          </div>
          
          <div className="relative h-64 text-slate-700">
            {!hasCompletedCheckinToday && (
              <div className="absolute inset-0 bg-white/80 dark:bg-slate-900/90 backdrop-blur-xs flex flex-col items-center justify-center z-10 text-center p-4">
                <Lock className="w-8 h-8 text-rose-500 mb-2 animate-bounce animate-pulse" />
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200">{t('lockedText')}</p>
                <p className="text-[10px] text-slate-400 dark:text-slate-500 max-w-[260px] mx-auto mt-1 font-semibold">
                  Please submit today's wellness check-in to unlock your progression trend charts.
                </p>
              </div>
            )}
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={checkins.slice(-7)} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorMood" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0d9488" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#0d9488" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorStress" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorSleep" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={darkMode ? "#1e293b" : "#f1f5f9"} />
                <XAxis dataKey="date" tickLine={false} axisLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 500 }} />
                <YAxis domain={[0, 10]} tickLine={false} axisLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 500 }} />
                <Tooltip contentStyle={{ backgroundColor: darkMode ? '#0f172a' : '#fff', borderRadius: '12px', border: darkMode ? '1px solid #1e293b' : '1px solid #f1f5f9', color: darkMode ? '#f8fafc' : '#0f172a' }} />
                <Area type="monotone" dataKey="mood" stroke="#0d9488" strokeWidth={2} fillOpacity={1} fill="url(#colorMood)" />
                <Area type="monotone" dataKey="stress" stroke="#f59e0b" strokeWidth={2} fillOpacity={1} fill="url(#colorStress)" />
                <Area type="monotone" dataKey="sleep" stroke="#0ea5e9" strokeWidth={2} fillOpacity={1} fill="url(#colorSleep)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Insight */}
        <div className="space-y-6">
          
          <div className="bg-gradient-to-br from-teal-900 to-slate-900 dark:from-slate-900 dark:to-teal-950/70 text-white p-6 rounded-2xl shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-teal-400">
              <Sparkles className="w-5 h-5 animate-pulse" />
              <h4 className="text-[10px] font-bold uppercase tracking-wider">{t('aiInsightTitle')}</h4>
            </div>
            <p className="text-sm font-semibold leading-relaxed">
              "{t('aiInsightText')}"
            </p>
            <p className="text-[10px] text-slate-400 leading-normal">
              {t('aiInsightSub')}
            </p>
            <button 
              onClick={() => navigate('/user/assistant')}
              className="w-full bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs py-2.5 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              {t('talkToAssistantBtn')}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs">
            <h4 className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-4">{t('upcomingSupport')}</h4>
            {appointments.length > 0 ? (
              <div className="space-y-3">
                <div className="p-3 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 rounded-xl">
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200">{appointments[0].doctorName}</span>
                    <span className="text-[9px] bg-teal-50 dark:bg-teal-950/20 text-teal-700 dark:text-teal-400 font-semibold px-2 py-0.5 rounded-md border border-teal-250 dark:border-teal-900">{t('scheduled') || 'Scheduled'}</span>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-1">{appointments[0].date} at {appointments[0].time}</p>
                </div>
                <button 
                  onClick={() => navigate('/user/appointments')}
                  className="w-full text-center text-xs font-bold text-teal-600 dark:text-teal-400 hover:underline cursor-pointer"
                >
                  {t('manageApt')}
                </button>
              </div>
            ) : (
              <div className="text-center py-6 text-xs text-slate-400 space-y-3">
                <p>{t('noApts')}</p>
                <button 
                  onClick={() => navigate('/user/find-professional')}
                  className="inline-flex items-center gap-1.5 text-teal-600 dark:text-teal-400 hover:underline font-semibold cursor-pointer"
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  {t('findDoctorBtn')}
                </button>
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
}
