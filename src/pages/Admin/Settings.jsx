import React, { useContext, useState } from 'react';
import { AppContext } from '../../context/AppContext';
import { Shield, Key, FileText } from 'lucide-react';

export default function AdminSettings() {
  const { showToast } = useContext(AppContext);
  const [lowThreshold, setLowThreshold] = useState(30);
  const [modThreshold, setModThreshold] = useState(60);

  const handleSave = (e) => {
    e.preventDefault();
    showToast('Admin threshold policies updated successfully.', 'success');
  };

  return (
    <div className="space-y-6">
      
      {/* Title Header */}
      <div>
        <h2 className="text-xl md:text-2xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">Access Control & Threshold Rules</h2>
        <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5">Define ML risk model classifications, oversee administrator credential profiles, and audit session logs.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* ML Threshold Configuration */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs space-y-6">
          <div className="flex items-center gap-2 text-teal-600 dark:text-teal-400 border-b border-slate-100 dark:border-slate-800 pb-3">
            <Shield className="w-5 h-5" />
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-205">Distress Calculation Thresholds</h3>
          </div>

          <form onSubmit={handleSave} className="space-y-6">
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  Low-Risk Limit: <span className="font-mono text-teal-600 dark:text-teal-400 font-bold">{lowThreshold}%</span>
                </label>
                <input 
                  type="range"
                  min="10"
                  max="45"
                  value={lowThreshold}
                  onChange={e => setLowThreshold(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-teal-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  Moderate-Risk Limit: <span className="font-mono text-teal-600 dark:text-teal-400 font-bold">{modThreshold}%</span>
                </label>
                <input 
                  type="range"
                  min="50"
                  max="75"
                  value={modThreshold}
                  onChange={e => setModThreshold(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-teal-600"
                />
              </div>
            </div>

            <div className="p-3.5 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 rounded-xl text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              <span className="font-bold text-slate-700 dark:text-slate-300">Classification Policy:</span>
              <p className="mt-1">
                • 0% to {lowThreshold}% = <span className="text-emerald-600 dark:text-emerald-450 font-bold">LOW RISK</span>
              </p>
              <p>
                • {lowThreshold + 1}% to {modThreshold}% = <span className="text-amber-600 dark:text-amber-450 font-bold">MODERATE RISK</span>
              </p>
              <p>
                • Over {modThreshold}% = <span className="text-rose-600 dark:text-rose-450 font-bold">NEEDS REVIEW</span>
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end">
              <button 
                type="submit"
                className="px-6 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs rounded-xl shadow-xs transition-all cursor-pointer"
              >
                Apply Threshold Policies
              </button>
            </div>
          </form>
        </div>

        {/* Audit Logs */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs space-y-4">
            <div className="flex items-center gap-2 text-teal-600 dark:text-teal-400">
              <Key className="w-5 h-5" />
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">Admin Permissions</h3>
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 leading-normal space-y-2">
              <div className="flex justify-between border-b border-slate-50 dark:border-slate-800 pb-1.5">
                <span>Identity</span>
                <span className="font-bold text-slate-700 dark:text-slate-350">System Admin</span>
              </div>
              <div className="flex justify-between border-b border-slate-50 dark:border-slate-800 pb-1.5">
                <span>Scope</span>
                <span className="font-bold text-slate-700 dark:text-slate-350">Global Read/Write</span>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs space-y-4">
            <div className="flex items-center gap-2 text-teal-600 dark:text-teal-400">
              <FileText className="w-5 h-5" />
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-202">Audit Trails</h3>
            </div>
            <div className="font-mono text-[9px] text-slate-400 dark:text-slate-500 space-y-1 max-h-32 overflow-y-auto">
              <p>[2026-08-27 21:51:40] DB_QUERY : System check active</p>
              <p>[2026-08-27 21:52:15] POLICY_LOAD : Loaded default thresholds</p>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
