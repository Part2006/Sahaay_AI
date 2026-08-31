import React, { useContext, useState } from 'react';
import { AppContext } from '../../context/AppContext';
import { useNavigate } from 'react-router-dom';
import RiskBadge from '../../components/RiskBadge';
import StatCard from '../../components/StatCard';
import { Calendar, Video, Clock, UserCheck } from 'lucide-react';

export default function FollowUps() {
  const { appointments, showToast, setAppointments } = useContext(AppContext);
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('scheduled');

  const handleResolveApt = (aptId) => {
    setAppointments(prev => prev.map(a => {
      if (a.id === aptId) {
        return { ...a, status: 'Completed' };
      }
      return a;
    }));
    showToast('Consultation marked as completed successfully.', 'success');
  };

  const handleStartConsultation = (meetingId) => {
    showToast(`Redirecting to Video Consult Room: ${meetingId}`, 'info');
    navigate('/prof/video');
  };

  const filteredApts = appointments.filter(apt => {
    if (activeTab === 'completed') return apt.status === 'Completed';
    return apt.status === 'Scheduled';
  });

  return (
    <div className="space-y-6">
      
      {/* Title Header */}
      <div>
        <h2 className="text-xl md:text-2xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">Appointments Manager</h2>
        <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5">Examine upcoming video consultation schedules, complete treatment cycles, and review case alerts.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard title="Pending Review" value="6" subtext="Requires slot assigning" />
        <StatCard title="Scheduled Consultations" value={appointments.filter(a => a.status === 'Scheduled').length.toString()} subtext="Confirmed slots" />
        <StatCard title="Completed Cycles" value={appointments.filter(a => a.status === 'Completed').length.toString()} subtext="Successfully resolved cases" />
      </div>

      {/* Tabs list table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
        
        <div className="border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 p-4 flex justify-between items-center">
          <div className="flex bg-slate-100 dark:bg-slate-800 rounded-xl p-0.5 text-xs">
            <button
              onClick={() => setActiveTab('scheduled')}
              className={`px-4 py-2 rounded-lg font-bold transition-all cursor-pointer ${
                activeTab === 'scheduled' ? 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 shadow-xs' : 'text-slate-500 dark:text-slate-400 hover:text-slate-800'
              }`}
            >
              Scheduled Slots
            </button>
            <button
              onClick={() => setActiveTab('completed')}
              className={`px-4 py-2 rounded-lg font-bold transition-all cursor-pointer ${
                activeTab === 'completed' ? 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 shadow-xs' : 'text-slate-500 dark:text-slate-400 hover:text-slate-800'
              }`}
            >
              Completed Cycles
            </button>
          </div>
        </div>

        {/* Listings Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/40 text-slate-400 dark:text-slate-500 font-bold border-b border-slate-100 dark:border-slate-800 uppercase tracking-wider text-[10px]">
                <th className="p-4 pl-6">Case / Patient Name</th>
                <th className="p-4">Assigned Consultant</th>
                <th className="p-4">Scheduled Date</th>
                <th className="p-4">Time Slot</th>
                <th className="p-4">Workflow Status</th>
                <th className="p-4 pr-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredApts.length === 0 ? (
                <tr>
                  <td colSpan="6" className="p-8 text-center text-slate-400">
                    No appointments in this tab queue.
                  </td>
                </tr>
              ) : (
                filteredApts.map((apt) => (
                  <tr key={apt.id} className="border-b border-slate-50 dark:border-slate-800 hover:bg-slate-50/20 dark:hover:bg-slate-800/20 transition-colors">
                    <td className="p-4 pl-6 font-bold text-slate-700 dark:text-slate-300">{apt.patientName}</td>
                    <td className="p-4 text-slate-600 dark:text-slate-400 font-semibold">{apt.doctorName}</td>
                    <td className="p-4 text-slate-500 dark:text-slate-450">{apt.date}</td>
                    <td className="p-4 text-slate-500 dark:text-slate-450">{apt.time}</td>
                    <td className="p-4">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold border ${
                        apt.status === 'Completed' 
                          ? 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900/60' 
                          : 'bg-teal-50 dark:bg-teal-950/20 text-teal-700 dark:text-teal-400 border-teal-200 dark:border-teal-900/60'
                      }`}>
                        {apt.status}
                      </span>
                    </td>
                    <td className="p-4 pr-6 text-right space-x-2">
                      {apt.status === 'Scheduled' && (
                        <>
                          <button 
                            onClick={() => handleStartConsultation(apt.meetingId)}
                            className="px-3 py-1.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-lg transition-all cursor-pointer inline-flex items-center gap-1"
                          >
                            <Video className="w-3.5 h-3.5" />
                            Start Video Call
                          </button>
                          <button 
                            onClick={() => handleResolveApt(apt.id)}
                            className="px-3 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-emerald-50 dark:hover:bg-emerald-950/20 hover:border-emerald-200 hover:text-emerald-700 text-slate-600 dark:text-slate-300 font-semibold rounded-lg transition-all cursor-pointer inline-flex items-center gap-1"
                          >
                            <UserCheck className="w-3.5 h-3.5" />
                            Resolve
                          </button>
                        </>
                      )}
                      {apt.status === 'Completed' && (
                        <span className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold font-mono">Assessment Log Saved</span>
                      )}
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
