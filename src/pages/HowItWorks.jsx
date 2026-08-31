import React from 'react';
import { 
  FileText, Database, TrendingUp, Cpu, BarChart, Users, CalendarCheck, ShieldCheck 
} from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    { title: '1. Wellness Check-in', desc: 'User logs sleep, stress, mood, and functioning.', icon: FileText },
    { title: '2. Historical Logs', desc: 'Longitudinal variables are securely stored.', icon: Database },
    { title: '3. Trend Analysis', desc: 'Algorithm checks rates of change over time.', icon: TrendingUp },
    { title: '4. AI Risk Model', desc: 'Calculates dynamic risk coefficients.', icon: Cpu },
    { title: '5. Risk Estimate', desc: 'Binned into Low, Moderate, Needs Review.', icon: BarChart },
    { title: '6. Doctor Review', desc: 'Alert triggers human clinician check-in.', icon: Users },
    { title: '7. Clinical Follow-up', desc: 'Direct secure video intervention room.', icon: CalendarCheck }
  ];

  return (
    <div className="space-y-8">
      
      {/* Title Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-400 text-xs font-semibold rounded-full border border-teal-100 dark:border-teal-900">
          <ShieldCheck className="w-3.5 h-3.5" />
          Technical Specifications
        </div>
        <h2 className="text-2xl md:text-3xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">How our system works</h2>
        <p className="text-slate-500 dark:text-slate-400 text-xs max-w-xl mx-auto leading-relaxed">
          Sahaay analyzes longitudinal wellness indicators to identify potentially concerning changes over time. It does not diagnose mental health conditions.
        </p>
      </div>

      {/* Visual Workflow Map */}
      <div className="bg-white dark:bg-slate-900 p-6 md:p-8 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs">
        <h3 className="font-bold text-slate-800 dark:text-slate-200 text-sm mb-6 text-center md:text-left">Longitudinal Processing Workflow</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-7 gap-4 relative">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div key={idx} className="flex flex-col items-center text-center space-y-3 relative group">
                <div className="w-10 h-10 rounded-full bg-teal-50 dark:bg-teal-950/40 text-teal-600 dark:text-teal-450 border border-teal-100 dark:border-teal-900 flex items-center justify-center font-bold">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-[11px] font-bold text-slate-800 dark:text-slate-200 leading-normal">{step.title}</h4>
                  <p className="text-[9px] text-slate-400 dark:text-slate-400 max-w-[100px] mx-auto leading-normal">{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Comparison Grid */}
      <div className="space-y-4">
        <h3 className="font-bold text-slate-800 dark:text-slate-100 text-base text-center">Why Sahaay is Different</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs space-y-2">
            <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">1. Dynamic Monitoring vs Static Assessment</h4>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
              Standard clinical tests score a user only at a single moment in time. Sahaay tracks the rate of change over multiple check-ins to catch gradual declines.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs space-y-2">
            <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">2. Multimodal Wellness Indicators</h4>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
              Combines sleep levels, sleep habits, micro-expression signals, and activities functioning scores to build a multidimensional picture.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs space-y-2">
            <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">3. Explainable Distress Scoring</h4>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
              Provides complete explanations for clinical indicators (e.g. sleep drop, stress ramp), building transparent trust for both patients and clinicians.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs space-y-2">
            <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">4. Empathetic Chat Companion</h4>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
              Assists users in real-time with breathing exercises, grounding routines, and safety pathways during high stress moments.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs space-y-2">
            <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">5. Secure Identification Tokens</h4>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
              Uses QR code tokens pointing to keys rather than exposing patient files inside QR graphics, enforcing data minimization.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs space-y-2">
            <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">6. Complete Video consultations</h4>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
              Seamlessly integrates doctor booking diaries, text notes recorders, and live video consulting rooms in a unified framework.
            </p>
          </div>

        </div>
      </div>

    </div>
  );
}
