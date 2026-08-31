import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { ShieldCheck, Info, Users, Eye } from 'lucide-react';

export default function Consent() {
  const { setUserConsent, showToast, t } = useContext(AppContext);
  const [agreed, setAgreed] = useState(false);
  const navigate = useNavigate();

  const handleAgree = () => {
    if (!agreed) {
      showToast('Please check the acknowledgment box to proceed.', 'error');
      return;
    }
    setUserConsent(true);
    showToast('Consent registered.', 'success');
    navigate('/auth');
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-[80vh] flex flex-col justify-center px-4 py-8 transition-colors duration-200">
      <div className="max-w-2xl mx-auto bg-white dark:bg-slate-900 p-8 md:p-10 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-md animate-slide-in">
        
        {/* Title */}
        <div className="flex items-center gap-3 mb-6 text-teal-600 dark:text-teal-400">
          <ShieldCheck className="w-8 h-8 shrink-0" />
          <h2 className="text-xl md:text-2xl font-black text-slate-800 dark:text-slate-100 tracking-tight">{t('consentTitle')}</h2>
        </div>

        <p className="text-slate-500 dark:text-slate-450 text-xs mb-6 leading-relaxed">
          {t('consentDesc')}
        </p>

        {/* Policies Grid */}
        <div className="space-y-4 mb-8">
          
          <div className="flex gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800">
            <Info className="w-5 h-5 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-bold text-slate-700 dark:text-slate-200">{t('consentCard1')}</h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                {t('consentCard1Desc')}
              </p>
            </div>
          </div>

          <div className="flex gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800">
            <Eye className="w-5 h-5 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-bold text-slate-700 dark:text-slate-200">{t('consentCard2')}</h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                {t('consentCard2Desc')}
              </p>
            </div>
          </div>

          <div className="flex gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800">
            <Users className="w-5 h-5 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-bold text-slate-700 dark:text-slate-200">{t('consentCard3')}</h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                {t('consentCard3Desc')}
              </p>
            </div>
          </div>

        </div>

        {/* Consent Checkbox */}
        <div className="border-t border-slate-100 dark:border-slate-800 pt-6">
          <label className="flex items-start gap-3 cursor-pointer group">
            <input 
              type="checkbox" 
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="w-5 h-5 rounded border-slate-300 dark:border-slate-700 text-teal-600 focus:ring-teal-500 mt-0.5 shrink-0" 
            />
            <span className="text-[10px] md:text-xs font-bold text-slate-600 dark:text-slate-400 select-none group-hover:text-slate-800 dark:group-hover:text-slate-200 transition-colors leading-normal">
              {t('consentCheckbox')}
            </span>
          </label>

          <button 
            onClick={handleAgree}
            disabled={!agreed}
            className={`w-full mt-6 inline-flex items-center justify-center font-bold px-6 py-3.5 rounded-xl transition-all duration-200 text-xs cursor-pointer ${
              agreed 
                ? 'bg-teal-600 hover:bg-teal-700 text-white shadow-md' 
                : 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-not-allowed border border-slate-200 dark:border-slate-700'
            }`}
          >
            {t('agreeContinue')}
          </button>
        </div>

      </div>
    </div>
  );
}
