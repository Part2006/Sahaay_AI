import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../../context/AppContext';
import { ArrowLeft, ArrowRight, CheckCircle, Smile, AlertCircle, Moon, Activity, MessageSquare } from 'lucide-react';

export default function DailyCheckIn() {
  const { addCheckin, t } = useContext(AppContext);
  const [step, setStep] = useState(1);
  const [mood, setMood] = useState(3);
  const [stress, setStress] = useState(5);
  const [sleep, setSleep] = useState(3);
  const [functioning, setFunctioning] = useState(2);
  const [journal, setJournal] = useState('');
  const navigate = useNavigate();

  const handleNext = () => {
    setStep(prev => Math.min(prev + 1, 5));
  };

  const handleBack = () => {
    setStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addCheckin(mood, stress, sleep, functioning, journal);
    navigate('/user/ai-analysis');
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-[70vh] flex flex-col justify-center py-4 transition-colors duration-200">
      <div className="max-w-xl w-full mx-auto bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-md overflow-hidden">
        
        {/* Progress Bar */}
        <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 flex">
          {[1, 2, 3, 4, 5].map((s) => (
            <div 
              key={s} 
              className={`flex-1 h-full transition-all duration-300 ${
                s <= step ? 'bg-teal-500' : 'bg-slate-100 dark:bg-slate-805'
              }`}
            ></div>
          ))}
        </div>

        <div className="p-6 md:p-8 space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <button 
              onClick={step === 1 ? () => navigate('/user/dashboard') : handleBack}
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              {step === 1 ? t('backToDashboard') : t('back')}
            </button>
            <span className="text-xs font-bold text-slate-400 dark:text-slate-500">{t('step')} {step} {t('of')} 5</span>
          </div>

          <form onSubmit={handleSubmit} className="min-h-[220px] flex flex-col justify-center">
            
            {/* Step 1: Mood */}
            {step === 1 && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-teal-600 dark:text-teal-400 mb-2">
                  <Smile className="w-5 h-5" />
                  <h3 className="text-sm font-bold text-slate-805 dark:text-slate-200">{t('qMood')}</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
                  {[
                    { value: 1, label: t('qMoodOpt1'), color: 'hover:border-red-300 hover:bg-red-50/20 text-red-600 dark:text-red-400' },
                    { value: 2, label: t('qMoodOpt2'), color: 'hover:border-amber-300 hover:bg-amber-50/20 text-amber-600 dark:text-amber-400' },
                    { value: 3, label: t('qMoodOpt3'), color: 'hover:border-slate-350 hover:bg-slate-50/20 text-slate-600 dark:text-slate-350' },
                    { value: 4, label: t('qMoodOpt4'), color: 'hover:border-teal-300 hover:bg-teal-50/20 text-teal-600 dark:text-teal-400' },
                    { value: 5, label: t('qMoodOpt5'), color: 'hover:border-emerald-300 hover:bg-emerald-50/20 text-emerald-600 dark:text-emerald-450' }
                  ].map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setMood(option.value)}
                      className={`py-4 px-3 rounded-xl border text-center text-[10px] font-bold transition-all cursor-pointer ${
                        mood === option.value 
                          ? 'border-teal-500 bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-400 shadow-xs' 
                          : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 ' + option.color
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Stress Slider */}
            {step === 2 && (
              <div className="space-y-5">
                <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 mb-2">
                  <AlertCircle className="w-5 h-5" />
                  <h3 className="text-sm font-bold text-slate-805 dark:text-slate-200">{t('qStress')}</h3>
                </div>
                <div className="space-y-4">
                  <input 
                    type="range" 
                    min="0" 
                    max="10" 
                    value={stress}
                    onChange={(e) => setStress(parseInt(e.target.value))}
                    className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-teal-600"
                  />
                  <div className="flex justify-between text-[10px] font-bold text-slate-400 dark:text-slate-500 px-1">
                    <span>0 ({t('qStressRelaxed')})</span>
                    <span className="text-xs text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/20 px-2.5 py-0.5 rounded-md border border-teal-100 dark:border-teal-900 font-mono">{t('qStressCurrent')}: {stress}</span>
                    <span>10 ({t('qStressSevere')})</span>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Sleep */}
            {step === 3 && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-teal-600 dark:text-teal-400 mb-2">
                  <Moon className="w-5 h-5" />
                  <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">{t('qSleep')}</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
                  {[
                    { value: 1, label: t('qSleepOpt1') },
                    { value: 2, label: t('qSleepOpt2') },
                    { value: 3, label: t('qSleepOpt3') },
                    { value: 4, label: t('qSleepOpt4') },
                    { value: 5, label: t('qSleepOpt5') }
                  ].map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setSleep(option.value)}
                      className={`py-4 px-2 rounded-xl border text-center text-[10px] font-bold transition-all cursor-pointer ${
                        sleep === option.value 
                          ? 'border-teal-500 bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-400 shadow-xs' 
                          : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:border-teal-200 hover:bg-teal-50/20'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 4: Daily Functioning */}
            {step === 4 && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-teal-600 dark:text-teal-400 mb-2">
                  <Activity className="w-5 h-5" />
                  <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">{t('qFunctioning')}</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                  {[
                    { value: 1, label: t('qFuncOpt1') },
                    { value: 2, label: t('qFuncOpt2') },
                    { value: 3, label: t('qFuncOpt3') },
                    { value: 4, label: t('qFuncOpt4') }
                  ].map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setFunctioning(option.value)}
                      className={`py-4 px-2 rounded-xl border text-center text-[10px] font-bold transition-all cursor-pointer ${
                        functioning === option.value 
                          ? 'border-teal-500 bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-400 shadow-xs' 
                          : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:border-teal-200 hover:bg-teal-50/10'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 5: Optional Journal */}
            {step === 5 && (
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 mb-2">
                  <MessageSquare className="w-5 h-5" />
                  <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">
                    {t('qJournal')}{' '}
                    <span className="text-slate-400 dark:text-slate-500 text-xs font-normal">{t('qJournalOptional')}</span>
                  </h3>
                </div>
                <textarea
                  value={journal}
                  onChange={(e) => setJournal(e.target.value)}
                  placeholder={t('qJournalPlaceholder')}
                  className="w-full h-32 p-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-teal-500"
                ></textarea>
              </div>
            )}

          </form>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-800 pt-6">
            <div>
              {step > 1 && (
                <button 
                  type="button"
                  onClick={handleBack}
                  className="px-4 py-2 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 font-semibold text-xs rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all cursor-pointer"
                >
                  {t('previous')}
                </button>
              )}
            </div>

            <div>
              {step < 5 ? (
                <button 
                  type="button"
                  onClick={handleNext}
                  className="px-6 py-2.5 bg-teal-600 text-white font-semibold text-xs rounded-xl hover:bg-teal-700 transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  {t('nextQuestion')}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button 
                  type="button"
                  onClick={handleSubmit}
                  className="px-6 py-2.5 bg-teal-600 text-white font-semibold text-xs rounded-xl hover:bg-teal-700 transition-all flex items-center gap-1.5 shadow-sm cursor-pointer"
                >
                  {t('submitCheckinBtn')}
                  <CheckCircle className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
