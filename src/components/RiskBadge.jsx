import React from 'react';

export default function RiskBadge({ risk }) {
  const getRiskStyles = (r) => {
    const norm = r?.toLowerCase() || '';
    if (norm.includes('needs review') || norm.includes('high') || norm.includes('red')) {
      return 'bg-red-50 dark:bg-red-950/20 text-red-700 dark:text-red-400 border-red-200 dark:border-red-900/60';
    } else if (norm.includes('moderate') || norm.includes('amber') || norm.includes('yellow')) {
      return 'bg-amber-50 dark:bg-amber-950/20 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-900/60';
    } else {
      return 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900/60';
    }
  };

  const getDotColor = (r) => {
    const norm = r?.toLowerCase() || '';
    if (norm.includes('needs review') || norm.includes('high') || norm.includes('red')) {
      return 'bg-red-500';
    } else if (norm.includes('moderate') || norm.includes('amber') || norm.includes('yellow')) {
      return 'bg-amber-500';
    } else {
      return 'bg-emerald-500';
    }
  };

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${getRiskStyles(risk)}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${getDotColor(risk)} animate-pulse`}></span>
      {risk}
    </span>
  );
}
