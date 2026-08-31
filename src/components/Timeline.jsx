import React from 'react';
import { AlertCircle, FileText, Calendar, ShieldCheck, RefreshCw, ArrowRight } from 'lucide-react';

export default function Timeline({ activeStep }) {
  const steps = [
    { title: 'AI Alert', desc: 'Distress pattern flags alert', icon: AlertCircle },
    { title: 'Professional Review', desc: 'Case evaluated by specialist', icon: FileText },
    { title: 'Follow-up Scheduled', desc: 'Consultation slot booked', icon: Calendar },
    { title: 'Support Provided', desc: 'Intervention plan activated', icon: ShieldCheck },
    { title: 'Next Check-in', desc: 'Routine wellness cycles resume', icon: RefreshCw },
  ];

  return (
    <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-100 dark:border-slate-800 shadow-xs transition-colors duration-200">
      <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-6">Human-in-the-Loop Safeguard Workflow</h4>
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative">
        {steps.map((step, idx) => {
          const IconComponent = step.icon;
          const isCompleted = idx < activeStep;
          const isActive = idx === activeStep;
          return (
            <div key={idx} className="flex flex-col items-center text-center relative group">
              {/* Connector line for desktop */}
              {idx < steps.length - 1 && (
                <div className="hidden md:block absolute top-5 left-[60%] right-[-40%] h-0.5 bg-slate-100 dark:bg-slate-800 z-0">
                  <div 
                    className="h-full bg-teal-500 transition-all duration-500" 
                    style={{ width: isCompleted ? '100%' : '0%' }}
                  ></div>
                </div>
              )}

              {/* Step Circle */}
              <div className={`w-11 h-11 rounded-full flex items-center justify-center border-2 z-10 transition-all duration-300 ${
                isCompleted 
                  ? 'bg-teal-50 dark:bg-teal-950/40 border-teal-500 text-teal-600 dark:text-teal-400' 
                  : isActive 
                  ? 'bg-white dark:bg-slate-900 border-teal-500 text-teal-600 dark:text-teal-400 ring-4 ring-teal-50 dark:ring-teal-900/30' 
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-500'
              }`}>
                <IconComponent className="w-5 h-5" />
              </div>

              {/* Title & Desc */}
              <span className={`text-sm font-semibold mt-3 ${isActive ? 'text-teal-700 dark:text-teal-400' : 'text-slate-700 dark:text-slate-300'}`}>
                {step.title}
              </span>
              <span className="text-xs text-slate-400 dark:text-slate-500 mt-1 max-w-[150px]">
                {step.desc}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
