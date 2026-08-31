import React, { useContext, useState } from 'react';
import { AppContext } from '../../context/AppContext';
import { Settings, Shield, User, Bell, Cpu, FileText } from 'lucide-react';

export default function ProfessionalSettings() {
  const { showToast, userName } = useContext(AppContext);
  const [sessionAutoLock, setSessionAutoLock] = useState('15 mins');

  const handleSave = (e) => {
    e.preventDefault();
    showToast('Professional preferences saved successfully.', 'success');
  };

  return (
    <div className="space-y-6">
      
      {/* Title Header */}
      <div>
        <h2 className="text-xl md:text-2xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">Practitioner Portal Settings</h2>
        <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5">Configure clinical dashboard presets, access audits, and session auto-lock schedules.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Identity Details */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs space-y-6">
          <div className="flex items-center gap-2 text-teal-600 dark:text-teal-400 border-b border-slate-100 dark:border-slate-800 pb-3">
            <User className="w-5 h-5" />
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">Clinician Identity</h3>
          </div>

          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">Practitioner Name</label>
                <input 
                  type="text" 
                  value={userName || "Dr. Ananya Sharma"} 
                  disabled
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-400 cursor-not-allowed font-semibold"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">Assigned Department</label>
                <input 
                  type="text" 
                  value="Crisis Intervention & Trauma Care" 
                  disabled
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-400 cursor-not-allowed font-semibold"
                />
              </div>
            </div>

            <div className="flex items-center gap-2 text-teal-600 dark:text-teal-400 border-b border-slate-100 dark:border-slate-800 pb-3 pt-4">
              <Shield className="w-5 h-5" />
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">Security Credentials</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">Security Clearance Level</label>
                <input 
                  type="text" 
                  value="Tier 2 (Full Clinical Access)" 
                  disabled
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-400 cursor-not-allowed font-semibold"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">Auto-Lock Inactive Session</label>
                <select 
                  value={sessionAutoLock}
                  onChange={e => setSessionAutoLock(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-705 text-xs text-slate-700 dark:text-slate-350 rounded-xl focus:outline-none focus:ring-1 focus:ring-teal-500"
                >
                  <option>5 mins</option>
                  <option>15 mins</option>
                  <option>30 mins</option>
                  <option>1 hour</option>
                </select>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end">
              <button 
                type="submit"
                className="px-6 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs rounded-xl shadow-xs transition-all cursor-pointer"
              >
                Save Portal Config
              </button>
            </div>
          </form>
        </div>

        {/* Model Spec */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs space-y-4">
            <div className="flex items-center gap-2 text-teal-600 dark:text-teal-400">
              <Cpu className="w-5 h-5" />
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-202">Assisted AI Model Spec</h3>
            </div>
            
            <div className="space-y-3 text-xs leading-normal">
              <div className="flex justify-between border-b border-slate-50 dark:border-slate-800 pb-2">
                <span className="text-slate-400 dark:text-slate-500 font-medium">Model Pipeline</span>
                <span className="font-semibold text-slate-700 dark:text-slate-300">SIH distress prediction v0.1</span>
              </div>
              <div className="flex justify-between border-b border-slate-50 dark:border-slate-800 pb-2">
                <span className="text-slate-400 dark:text-slate-500 font-medium">Status</span>
                <span className="font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/20 px-2 py-0.5 rounded border border-emerald-100 dark:border-emerald-900">Prototype Validated</span>
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
