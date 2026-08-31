import React, { useContext } from 'react';
import { AppContext } from '../../context/AppContext';
import StatCard from '../../components/StatCard';
import { 
  Users, Activity, Key, Calendar, Server, ShieldCheck 
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, AreaChart, Area 
} from 'recharts';

export default function AdminDashboard() {
  const { darkMode } = useContext(AppContext);

  const checkinStats = [
    { name: 'Aug 20', checkins: 142 },
    { name: 'Aug 21', checkins: 168 },
    { name: 'Aug 22', checkins: 195 },
    { name: 'Aug 23', checkins: 210 },
    { name: 'Aug 24', checkins: 224 },
    { name: 'Aug 25', checkins: 238 },
    { name: 'Aug 26', checkins: 248 }
  ];

  const systemPerformance = [
    { name: '09:00', latency: 45 },
    { name: '10:00', latency: 48 },
    { name: '11:00', latency: 52 },
    { name: '12:00', latency: 42 },
    { name: '13:00', latency: 38 },
    { name: '14:00', latency: 40 },
    { name: '15:00', latency: 44 }
  ];

  return (
    <div className="space-y-6">
      
      {/* Title Header */}
      <div>
        <h2 className="text-xl md:text-2xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">System Administration Overview</h2>
        <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5">Aggregate server status statistics, audit trails, and data minimization controls.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
        <StatCard title="Total Registered" value="1,248" icon={Users} subtext="Decoupled profile keys" />
        <StatCard title="Active Session Users" value="842" icon={Activity} subtext="Last 24 hours" />
        <StatCard title="Total Check-ins" value="14,820" icon={ShieldCheck} subtext="Longitudinal records" />
        <StatCard title="Appointments Booked" value="612" icon={Calendar} subtext="All-time connections" />
        <StatCard title="Verified Consultants" value="28" icon={Key} subtext="Active licenses" />
        <StatCard title="Elevated Risk Alerts" value="24" icon={Server} subtext="Active review items" />
      </div>

      {/* System usage charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Daily check-ins */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs">
          <h3 className="font-bold text-slate-800 dark:text-slate-200 text-sm mb-4">Daily Check-in Volume (Caseload growth)</h3>
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={checkinStats} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={darkMode ? "#1e293b" : "#f1f5f9"} />
                <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fill: '#94a3b8', fontSize: 10 }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fill: '#94a3b8', fontSize: 10 }} />
                <Tooltip contentStyle={{ backgroundColor: darkMode ? '#0f172a' : '#fff', borderRadius: '12px', border: darkMode ? '1px solid #1e293b' : '1px solid #f1f5f9', color: darkMode ? '#f8fafc' : '#0f172a' }} />
                <Bar dataKey="checkins" fill="#0f766e" radius={[6, 6, 0, 0]} barSize={35} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Server Response Latency Area Chart */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs">
          <h3 className="font-bold text-slate-800 dark:text-slate-200 text-sm mb-4">Core API Latency Metrics (MS)</h3>
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={systemPerformance} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorLatency" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0d9488" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#0d9488" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={darkMode ? "#1e293b" : "#f1f5f9"} />
                <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fill: '#94a3b8', fontSize: 10 }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fill: '#94a3b8', fontSize: 10 }} />
                <Tooltip contentStyle={{ backgroundColor: darkMode ? '#0f172a' : '#fff', borderRadius: '12px', border: darkMode ? '1px solid #1e293b' : '1px solid #f1f5f9', color: darkMode ? '#f8fafc' : '#0f172a' }} />
                <Area type="monotone" dataKey="latency" stroke="#0d9488" strokeWidth={2} fillOpacity={1} fill="url(#colorLatency)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Logs */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm p-6 space-y-4">
        <h3 className="font-bold text-slate-800 dark:text-slate-200 text-sm">System Logs & Service Integrations</h3>
        <div className="font-mono text-[10px] text-slate-400 dark:text-slate-500 space-y-2 border-t border-slate-50 dark:border-slate-800 pt-4 leading-normal">
          <p className="flex justify-between border-b border-slate-50 dark:border-slate-800 pb-1.5">
            <span>[16:21:40] AUTH_SERVER_PING : Connection active</span>
            <span className="text-emerald-600 dark:text-emerald-450 font-bold">ONLINE</span>
          </p>
          <p className="flex justify-between border-b border-slate-50 dark:border-slate-800 pb-1.5">
            <span>[16:21:42] DECRYPT_ORCHESTRATOR : Secure keys loaded</span>
            <span className="text-emerald-600 dark:text-emerald-450 font-bold">ONLINE</span>
          </p>
          <p className="flex justify-between border-b border-slate-50 dark:border-slate-800 pb-1.5">
            <span>[16:21:45] SIH_DISTRESS_ENGINE_v0.1 : Sandbox active</span>
            <span className="text-emerald-600 dark:text-emerald-450 font-bold">ACTIVE</span>
          </p>
          <p className="flex justify-between border-b border-slate-50 dark:border-slate-800 pb-1.5">
            <span>[16:21:48] DATABASE_REPLICA : Sync validation completed</span>
            <span className="text-emerald-600 dark:text-emerald-450 font-bold">STABLE</span>
          </p>
        </div>
      </div>

    </div>
  );
}
