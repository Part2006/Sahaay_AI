import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../../context/AppContext';
import StatCard from '../../components/StatCard';
import RiskBadge from '../../components/RiskBadge';
import { 
  Users, AlertCircle, TrendingUp, Calendar, ChevronRight, Filter, Search, ShieldCheck 
} from 'lucide-react';
import { 
  PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, 
  CartesianGrid, Tooltip, ResponsiveContainer, Legend 
} from 'recharts';

export default function ProfessionalDashboard() {
  const { cases, showToast, darkMode } = useContext(AppContext);
  const navigate = useNavigate();
  const [filterType, setFilterType] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const pieData = [
    { name: 'Low Risk', value: 172, color: '#10b981' },
    { name: 'Moderate', value: 56, color: '#f59e0b' },
    { name: 'Needs Review', value: 20, color: '#ef4444' }
  ];

  const followUpData = [
    { name: 'Pending', count: 14 },
    { name: 'Scheduled', count: 28 },
    { name: 'Completed', count: 206 }
  ];

  const filteredCases = cases.filter(c => {
    const matchesSearch = c.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          c.name.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (filterType === 'all') return matchesSearch;
    if (filterType === 'increasing') return matchesSearch && c.trend === 'Increasing';
    return matchesSearch && c.risk.toLowerCase() === filterType.toLowerCase();
  });

  const handleReviewCase = (caseId) => {
    showToast(`Loading clinical analytics for case ${caseId}...`, 'info');
    navigate(`/prof/case/${caseId}`);
  };

  return (
    <div className="space-y-6">
      
      {/* Title Header */}
      <div>
        <h2 className="text-xl md:text-2xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">Wellness Monitoring Dashboard</h2>
        <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5">Aggregate distress prediction logs, caseload lists, and intervention queue review.</p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
        <StatCard title="Total Monitored" value="248" icon={Users} subtext="Active case registers" />
        <StatCard title="Low Risk" value="172" trend="69.3%" trendDirection="down" subtext="Stable indicators" />
        <StatCard title="Moderate Concern" value="56" trend="22.5%" subtext="Under monitoring" />
        <StatCard title="Needs Review" value="20" trend="8.0%" trendDirection="up" subtext="Escalation alerts" />
        <StatCard title="Increasing Risk" value="8" subtext="Negative trends detected" />
        <StatCard title="Follow-ups Due" value="14" subtext="Action required" />
      </div>

      {/* Analytics Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Risk Distribution Pie */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs">
          <h3 className="font-bold text-slate-800 dark:text-slate-200 text-sm mb-4">Risk Distribution</h3>
          <div className="h-60 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', fontWeight: 600 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Follow-up Status Bar */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs">
          <h3 className="font-bold text-slate-800 dark:text-slate-200 text-sm mb-4">Follow-up Resolution Metrics</h3>
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={followUpData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={darkMode ? "#1e293b" : "#f1f5f9"} />
                <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 500 }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 500 }} />
                <Tooltip contentStyle={{ backgroundColor: darkMode ? '#0f172a' : '#fff', borderRadius: '12px', border: darkMode ? '1px solid #1e293b' : '1px solid #f1f5f9', color: darkMode ? '#f8fafc' : '#0f172a' }} />
                <Bar dataKey="count" fill="#0d9488" radius={[8, 8, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Priority Cases Grid */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
        
        {/* Table header */}
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h3 className="font-bold text-slate-800 dark:text-slate-200 text-base">Priority Caseload Logs</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 font-semibold">Filter case files based on predictive risk alerts and review states.</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                <Search className="w-3.5 h-3.5" />
              </span>
              <input 
                type="text" 
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                placeholder="Search case alias/ID..."
                className="pl-8 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-teal-500"
              />
            </div>

            <div className="flex bg-slate-100 dark:bg-slate-800 rounded-xl p-0.5 text-xs">
              {[
                { id: 'all', label: 'All' },
                { id: 'low', label: 'Low' },
                { id: 'moderate', label: 'Mod' },
                { id: 'needs review', label: 'Review' },
                { id: 'increasing', label: 'Inc' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setFilterType(tab.id)}
                  className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                    filterType === tab.id 
                      ? 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 shadow-xs' 
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

          </div>
        </div>

        {/* Case Table Element */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/40 text-slate-400 dark:text-slate-500 font-bold border-b border-slate-100 dark:border-slate-800 uppercase tracking-wider text-[10px]">
                <th className="p-4 pl-6">Case ID</th>
                <th className="p-4">Patient Name / Alias</th>
                <th className="p-4">Assigned Risk</th>
                <th className="p-4">Trend Indicator</th>
                <th className="p-4">Last Check-in</th>
                <th className="p-4">Workflow Status</th>
                <th className="p-4 pr-6 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredCases.length === 0 ? (
                <tr>
                  <td colSpan="7" className="p-8 text-center text-slate-400">
                    No cases match the selected filter.
                  </td>
                </tr>
              ) : (
                filteredCases.map((c) => (
                  <tr key={c.id} className="border-b border-slate-50 dark:border-slate-800 hover:bg-slate-50/20 dark:hover:bg-slate-800/20 transition-colors">
                    <td className="p-4 pl-6 font-mono font-bold text-slate-700 dark:text-slate-350">{c.id}</td>
                    <td className="p-4 text-slate-800 dark:text-slate-200 font-semibold">{c.name}</td>
                    <td className="p-4">
                      <RiskBadge risk={c.risk} />
                    </td>
                    <td className="p-4">
                      <span className={`font-bold ${
                        c.trend === 'Increasing' 
                          ? 'text-rose-600 dark:text-rose-400' 
                          : c.trend === 'Improving' 
                          ? 'text-emerald-600 dark:text-emerald-450' 
                          : 'text-slate-500 dark:text-slate-400'
                      }`}>
                        {c.trend === 'Increasing' ? '↑ Increasing' : c.trend === 'Improving' ? '↓ Improving' : '→ Stable'}
                      </span>
                    </td>
                    <td className="p-4 text-slate-500 dark:text-slate-400">{c.lastCheckin}</td>
                    <td className="p-4">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold border ${
                        c.status === 'Pending' 
                          ? 'bg-rose-50 dark:bg-rose-950/20 text-rose-700 dark:text-rose-400 border-rose-200 dark:border-rose-900/60' 
                          : c.status === 'Monitoring' 
                          ? 'bg-amber-50 dark:bg-amber-950/20 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-900/60' 
                          : 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900/60'
                      }`}>
                        {c.status}
                      </span>
                    </td>
                    <td className="p-4 pr-6 text-right">
                      <button 
                        onClick={() => handleReviewCase(c.id)}
                        className="px-3.5 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-teal-50 dark:hover:bg-teal-950/40 hover:border-teal-200 hover:text-teal-700 dark:hover:text-teal-400 text-slate-700 dark:text-slate-300 font-bold rounded-lg transition-all cursor-pointer inline-flex items-center gap-1"
                      >
                        Review
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

      </div>

    </div>
  );
}
