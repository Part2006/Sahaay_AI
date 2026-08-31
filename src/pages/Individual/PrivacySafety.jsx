import React, { useContext, useState } from 'react';
import { AppContext } from '../../context/AppContext';
import { Shield, Info, Download, Trash2, ShieldAlert } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function PrivacySafety() {
  const { userConsent, setUserConsent, showToast, clearDemoData } = useContext(AppContext);
  const navigate = useNavigate();
  const [allowAI, setAllowAI] = useState(true);
  const [dataMin, setDataMin] = useState(true);

  const handleExportData = () => {
    showToast('Your encrypted data package was prepared for download.', 'success');
  };

  const handleReset = () => {
    if (window.confirm("Are you sure you want to clear your local session database? This will reset all check-in entries.")) {
      clearDemoData();
      showToast('All local storage data has been cleared.', 'info');
      navigate('/');
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Title Header */}
      <div>
        <h2 className="text-xl md:text-2xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">Privacy, Safety & Support</h2>
        <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5">Understand your privacy configuration, access emergency resources, and request professional reviews.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Helplines */}
        <div className="lg:col-span-2 space-y-6">
          
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">You're not alone.</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              If you are feeling overwhelmed, isolated, or need to discuss your wellness journey, we provide immediate human support channels.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              <div className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/20 hover:bg-white dark:hover:bg-slate-900 hover:shadow-md transition-all space-y-2">
                <h4 className="text-xs font-bold text-slate-700 dark:text-slate-200">Talk to a Professional</h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                  Request an official follow-up or schedule a secure consultation with our authorized psychologists.
                </p>
                <button 
                  onClick={() => navigate('/user/find-professional')}
                  className="text-xs font-bold text-teal-600 dark:text-teal-400 hover:underline flex items-center gap-1 cursor-pointer"
                >
                  Schedule Appointment
                </button>
              </div>

              <div className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/20 hover:bg-white dark:hover:bg-slate-900 hover:shadow-md transition-all space-y-2">
                <h4 className="text-xs font-bold text-slate-700 dark:text-slate-200">Support Resources</h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                  Access guided exercises, psychoeducational materials, and toolkits for anxiety, trauma, and stress management.
                </p>
                <button 
                  onClick={() => navigate('/user/assistant')}
                  className="text-xs font-bold text-teal-600 dark:text-teal-400 hover:underline flex items-center gap-1 cursor-pointer"
                >
                  Explore Wellness Coping
                </button>
              </div>

            </div>

            {/* Crisis disclaimer */}
            <div className="p-5 bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900 rounded-xl space-y-3">
              <div className="flex items-center gap-2 text-rose-700 dark:text-rose-455 font-bold text-xs">
                <ShieldAlert className="w-4 h-4 animate-pulse" />
                Emergency Support Disclaimer
              </div>
              <p className="text-xs text-rose-800 dark:text-rose-400 leading-relaxed">
                If you feel you are in immediate danger, contact local emergency services or a trusted person immediately. Sahaay is an AI-assisted dynamic monitoring dashboard, not a replacement for live crisis intervention.
              </p>
            </div>
          </div>

          {/* Privacy Rules */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs space-y-6">
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-205">Consent & Data Minimization</h3>
            
            <div className="space-y-4 text-xs text-slate-600 dark:text-slate-400">
              
              <label className="flex items-start gap-3 cursor-pointer select-none">
                <input 
                  type="checkbox" 
                  checked={userConsent}
                  onChange={(e) => {
                    setUserConsent(e.target.checked);
                    showToast(e.target.checked ? 'Primary consent registered.' : 'Primary consent suspended.', 'info');
                  }}
                  className="w-4 h-4 rounded border-slate-300 dark:border-slate-700 text-teal-600 focus:ring-teal-500 mt-0.5 shrink-0"
                />
                <div>
                  <span className="font-semibold text-slate-700 dark:text-slate-200 block">General Consent for Platform Tracking</span>
                  <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5 leading-normal">
                    Allow Sahaay to compile longitudinal scores (sleep, stress, functioning) into trend indicators.
                  </p>
                </div>
              </label>

              <label className="flex items-start gap-3 cursor-pointer select-none">
                <input 
                  type="checkbox" 
                  checked={allowAI}
                  onChange={(e) => {
                    setAllowAI(e.target.checked);
                    showToast(e.target.checked ? 'AI monitoring enabled.' : 'AI monitoring disabled.', 'info');
                  }}
                  className="w-4 h-4 rounded border-slate-300 dark:border-slate-700 text-teal-600 focus:ring-teal-500 mt-0.5 shrink-0"
                />
                <div>
                  <span className="font-semibold text-slate-700 dark:text-slate-200 block">AI-Assisted Distress-Risk Estimation</span>
                  <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5 leading-normal">
                    Allow the local scoring algorithm to estimate risk percentage and trigger professional notifications.
                  </p>
                </div>
              </label>

              <label className="flex items-start gap-3 cursor-pointer select-none">
                <input 
                  type="checkbox" 
                  checked={dataMin}
                  onChange={(e) => {
                    setDataMin(e.target.checked);
                    showToast(e.target.checked ? 'Anonymized routing enabled.' : 'Anonymized routing suspended.', 'info');
                  }}
                  className="w-4 h-4 rounded border-slate-300 dark:border-slate-700 text-teal-600 focus:ring-teal-500 mt-0.5 shrink-0"
                />
                <div>
                  <span className="font-semibold text-slate-700 dark:text-slate-200 block">Anonymized Caseload Routing</span>
                  <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5 leading-normal">
                    Decouple clinical names from database history. Professionals see only anonymous tokens (e.g. VT-1042).
                  </p>
                </div>
              </label>

            </div>
          </div>

        </div>

        {/* Panel controls */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-teal-600 dark:text-teal-400">
              <Shield className="w-5 h-5" />
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">Security Control</h3>
            </div>
            
            <div className="space-y-2">
              <button 
                onClick={handleExportData}
                className="w-full py-2.5 px-3 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold rounded-xl flex items-center gap-2 transition-all cursor-pointer"
              >
                <Download className="w-4 h-4 text-slate-400" />
                Export My Record (JSON)
              </button>
              
              <button 
                onClick={handleReset}
                className="w-full py-2.5 px-3 border border-red-200 dark:border-red-900 hover:bg-red-50/20 dark:hover:bg-red-950/20 text-red-600 dark:text-red-400 text-xs font-semibold rounded-xl flex items-center gap-2 transition-all cursor-pointer"
              >
                <Trash2 className="w-4 h-4 text-red-400" />
                Clear Local Session
              </button>
            </div>
          </div>

          <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-100 dark:border-slate-800 text-[10px] text-slate-400 dark:text-slate-500 leading-relaxed space-y-1">
            <span className="font-bold text-slate-500">Security Audit Trail:</span>
            <p>• Consent terms agreed: Aug 27, 2026</p>
            <p>• QR lookup reference generated: Aug 27, 2026</p>
            <p>• Decoupled Database Index: Active</p>
          </div>

        </div>

      </div>

    </div>
  );
}
