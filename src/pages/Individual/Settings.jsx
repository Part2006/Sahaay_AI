import React, { useContext, useState } from 'react';
import { AppContext } from '../../context/AppContext';
import { Settings, Shield, User, Bell, Cpu, FileText } from 'lucide-react';

export default function UserSettings() {
  const { role, showToast, language, setLanguage, userName } = useContext(AppContext);
  const [notifMode, setNotifMode] = useState('Both');

  const handleSave = (e) => {
    e.preventDefault();
    showToast('Profile preferences updated.', 'success');
  };

  return (
    <div className="space-y-6">
      
      {/* Title Header */}
      <div>
        <h2 className="text-xl md:text-2xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">Profile & Preferences</h2>
        <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5">Manage your notification channels, preferred language, and review model execution parameters.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Forms */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs space-y-6">
          
          <div className="flex items-center gap-2 text-teal-600 dark:text-teal-400 border-b border-slate-100 dark:border-slate-800 pb-3">
            <User className="w-5 h-5" />
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">Account Details</h3>
          </div>

          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">Display Alias Name</label>
                <input 
                  type="text" 
                  value={userName || 'Guest (VT-1042)'} 
                  disabled
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-400 cursor-not-allowed font-medium"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">Preferred Language</label>
                <select 
                  value={language}
                  onChange={(e) => {
                    setLanguage(e.target.value);
                    showToast(`Language updated to ${e.target.value.toUpperCase()}`, 'info');
                  }}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-705 text-xs text-slate-700 dark:text-slate-300 rounded-xl focus:outline-none"
                >
                  <option value="en">English</option>
                  <option value="hi">हिंदी (Hindi)</option>
                  <option value="mr">मराठी (Marathi)</option>
                </select>
              </div>
            </div>

            <div className="flex items-center gap-2 text-teal-600 dark:text-teal-400 border-b border-slate-100 dark:border-slate-800 pb-3 pt-4">
              <Bell className="w-5 h-5" />
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">Notification Alerts</h3>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-2">Check-in Reminders</label>
              <div className="grid grid-cols-4 gap-2">
                {['App Notify', 'Email', 'SMS', 'None'].map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => {
                      setNotifMode(mode);
                      showToast(`Reminders set to ${mode}.`, 'info');
                    }}
                    className={`py-2 px-1 rounded-lg border text-center text-[10px] font-semibold transition-all cursor-pointer ${
                      notifMode === mode 
                        ? 'border-teal-500 bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-450' 
                        : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:border-teal-205'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end">
              <button 
                type="submit"
                className="px-6 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs rounded-xl shadow-xs transition-all cursor-pointer"
              >
                Save Preferences
              </button>
            </div>

          </form>

        </div>

        {/* Info widgets */}
        <div className="space-y-6">
          
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs space-y-4">
            <div className="flex items-center gap-2 text-teal-600 dark:text-teal-400">
              <Cpu className="w-5 h-5" />
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">Model Specifications</h3>
            </div>
            
            <div className="space-y-3 text-xs leading-normal">
              <div className="flex justify-between border-b border-slate-50 dark:border-slate-800 pb-2">
                <span className="text-slate-400 dark:text-slate-500 font-medium">Model Pipeline</span>
                <span className="font-semibold text-slate-700 dark:text-slate-300">Demo Risk Model v0.1</span>
              </div>
              <div className="flex justify-between border-b border-slate-50 dark:border-slate-800 pb-2">
                <span className="text-slate-400 dark:text-slate-500 font-medium">Execution Scope</span>
                <span className="font-semibold text-slate-700 dark:text-slate-300">Local Sandbox (Vite)</span>
              </div>
              <div className="flex justify-between border-b border-slate-50 dark:border-slate-800 pb-2">
                <span className="text-slate-400 dark:text-slate-500 font-medium">Current Status</span>
                <span className="font-semibold text-amber-600 bg-amber-50 dark:bg-amber-950/20 px-2 py-0.5 rounded border border-amber-100 dark:border-amber-900">Prototype</span>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs space-y-4">
            <div className="flex items-center gap-2 text-teal-600 dark:text-teal-400">
              <FileText className="w-5 h-5" />
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">Platform Security Logs</h3>
            </div>
            <div className="font-mono text-[9px] text-slate-400 dark:text-slate-500 space-y-1.5 leading-normal max-h-32 overflow-y-auto">
              <p>[2026-08-27 21:52:32] SESSION_INIT : राजेश कुमार</p>
              <p>[2026-08-27 21:52:35] CONSENT_AGREE : Terms accepted</p>
              <p>[2026-08-27 21:53:45] WELLNESS_LOG : Day 7 entry saved</p>
              <p>[2026-08-27 21:53:48] ML_CALC : Risk score returned 78%</p>
              <p>[2026-08-27 21:53:55] SECURE_TOKEN : Reference compiled</p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
