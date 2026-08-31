import React, { useContext } from 'react';
import { AppContext } from '../../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { Calendar, Video, Clock, ChevronRight } from 'lucide-react';

export default function Appointments() {
  const { appointments, showToast } = useContext(AppContext);
  const navigate = useNavigate();

  const handleJoinVideo = (meetingId) => {
    showToast(`Initializing mock video consultation: Room ${meetingId}`, 'info');
    navigate('/prof/video');
  };

  return (
    <div className="space-y-6">
      
      {/* Title Header */}
      <div>
        <h2 className="text-xl md:text-2xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">My Consultations</h2>
        <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5">Track your ongoing treatment appointments and connect to virtual consult rooms.</p>
      </div>

      {appointments.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 p-12 text-center border border-slate-100 dark:border-slate-800 rounded-2xl shadow-xs space-y-4">
          <Calendar className="w-12 h-12 text-slate-300 dark:text-slate-700 mx-auto" />
          <div className="space-y-1">
            <h3 className="font-bold text-slate-700 dark:text-slate-200 text-sm">No scheduled consultations</h3>
            <p className="text-xs text-slate-400 dark:text-slate-500">You have no upcoming appointments. Complete a check-in or find professionals to request contact.</p>
          </div>
          <button 
            onClick={() => navigate('/user/find-professional')}
            className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs rounded-xl shadow-xs transition-all cursor-pointer"
          >
            Find a Professional
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {appointments.map((apt) => (
            <div key={apt.id} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs flex flex-col justify-between space-y-6">
              
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className="space-y-1 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-teal-50 dark:bg-teal-950/40 text-teal-600 dark:text-teal-400 flex items-center justify-center font-black">
                      {apt.doctorName.replace('Dr. ', '').charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm">{apt.doctorName}</h4>
                      <span className="text-[10px] text-slate-400 dark:text-slate-500 block font-semibold">Verified Specialist</span>
                    </div>
                  </div>
                  <span className="text-[10px] bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900 font-bold px-2.5 py-0.5 rounded-full">
                    {apt.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs text-slate-600 dark:text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-slate-400" />
                    <span>{apt.date}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-slate-400" />
                    <span>{apt.time}</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button 
                  onClick={() => handleJoinVideo(apt.meetingId)}
                  className="flex-1 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Video className="w-4 h-4" />
                  Join Consultation
                </button>
                <button 
                  onClick={() => showToast('Appointment rescheduling request pending doctor approval.', 'info')}
                  className="px-4 py-2.5 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-450 font-semibold text-xs rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all cursor-pointer"
                >
                  Reschedule
                </button>
              </div>

            </div>
          ))}
        </div>
      )}

      {/* Immediate assistance card */}
      <div className="bg-slate-900 dark:bg-slate-900/60 text-white p-6 rounded-2xl border border-slate-800 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h3 className="font-bold text-sm">Need immediate, non-scheduled assistance?</h3>
          <p className="text-xs text-slate-400 max-w-xl">
            If you are in critical distress and cannot wait for your appointment slot, explore our immediate resources directory.
          </p>
        </div>
        <button 
          onClick={() => navigate('/user/privacy')}
          className="px-4 py-2 bg-white text-slate-900 font-semibold text-xs rounded-xl shadow-xs hover:bg-slate-100 transition-all flex items-center gap-1 shrink-0 self-start sm:self-auto cursor-pointer"
        >
          Get Immediate Help
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
}
