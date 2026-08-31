import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { AlertCircle, CheckCircle, Info, X } from 'lucide-react';

export default function ToastStack() {
  const { toasts } = useContext(AppContext);

  if (!toasts || toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-sm w-full">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`flex items-start gap-3 p-4 rounded-xl border shadow-lg bg-white transform translate-y-0 transition-all duration-300 animate-slide-in`}
        >
          {toast.type === 'success' && <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />}
          {toast.type === 'error' && <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />}
          {toast.type === 'info' && <Info className="w-5 h-5 text-sky-500 shrink-0 mt-0.5" />}
          
          <div className="flex-1 text-sm font-medium text-slate-700">
            {toast.message}
          </div>
        </div>
      ))}
    </div>
  );
}
