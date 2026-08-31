import React, { useContext, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AppContext } from '../../context/AppContext';
import RiskBadge from '../../components/RiskBadge';
import Timeline from '../../components/Timeline';
import { 
  ArrowLeft, Brain, Calendar, ShieldCheck, Clipboard, Clock, Send, Award, Activity, EyeOff, Lock
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function CaseDetail() {
  const { id } = useParams();
  const { cases, checkins, addCaseNote, updateCaseStatus, showToast, bookAppointment, darkMode, medicalHistory, isRecordUnlocked, setIsRecordUnlocked } = useContext(AppContext);
  const navigate = useNavigate();
  const [newNote, setNewNote] = useState('');
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [aptDate, setAptDate] = useState('2026-08-27');
  const [aptTime, setAptTime] = useState('10:00 AM');
  const [authKeyInput, setAuthKeyInput] = useState('');

  const handleVerifyUnlockKey = (e) => {
    if (e) e.preventDefault();
    if (authKeyInput.trim().toUpperCase() === 'VCT-10482') {
      setIsRecordUnlocked(true);
      showToast("Security Key Verified. Patient medical records successfully decrypted.", "success");
      setAuthKeyInput('');
    } else {
      showToast("Invalid authorization token. Access denied.", "error");
    }
  };

  const currentCase = cases.find(c => c.id === id) || {
    id: id || 'VT-1042',
    name: 'Anonymous Case ' + (id || '1042'),
    risk: 'Needs Review',
    riskValue: 78,
    trend: 'Increasing',
    status: 'Pending',
    notes: []
  };

  const activeStep = 
    currentCase.status === 'Pending' ? 1 
    : currentCase.status === 'Monitoring' ? 2 
    : 3;

  const riskProgression = [
    { label: 'Low', color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20' },
    { label: 'Low', color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20' },
    { label: 'Moderate', color: 'text-amber-600 bg-amber-50 dark:bg-amber-950/20' },
    { label: 'Moderate', color: 'text-amber-600 bg-amber-50 dark:bg-amber-950/20' },
    { label: 'Needs Review', color: 'text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/60' }
  ];

  const handleAddNote = (e) => {
    e.preventDefault();
    if (!newNote.trim()) return;
    addCaseNote(currentCase.id, newNote);
    setNewNote('');
  };

  const handleScheduleApt = (e) => {
    e.preventDefault();
    bookAppointment(currentCase.assignedDoctor || 'Dr. Ananya Sharma', aptDate, aptTime);
    updateCaseStatus(currentCase.id, 'Monitoring');
    setShowScheduleModal(false);
  };

  const handleMarkReviewed = () => {
    updateCaseStatus(currentCase.id, 'Reviewed');
  };

  const handleMarkFollowUp = () => {
    updateCaseStatus(currentCase.id, 'Monitoring');
  };

  const chartData = checkins.map(c => ({
    date: c.date,
    mood: c.mood,
    stress: c.stress,
    sleep: c.sleep,
    functioning: c.functioning,
    risk: c.riskValue
  }));

  return (
    <div className="space-y-6">
      
      <div>
        <button 
          onClick={() => navigate('/prof/dashboard')}
          className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Monitoring Caseloads
        </button>
      </div>

      {/* Header */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block">Case File ID</span>
          <div className="flex items-center gap-3">
            <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">{currentCase.id}</h2>
            <RiskBadge risk={currentCase.risk} />
          </div>
          <div className="flex gap-4 text-xs text-slate-500 dark:text-slate-400 font-medium">
            <span>Patient: {currentCase.name}</span>
            <span>•</span>
            <span>Trend: <span className="font-bold text-rose-600 dark:text-rose-400">{currentCase.trend}</span></span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button 
            onClick={handleMarkFollowUp}
            className="px-4 py-2 bg-amber-50 dark:bg-amber-950/20 hover:bg-amber-100 text-amber-800 dark:text-amber-400 font-bold text-xs rounded-xl border border-amber-200 dark:border-amber-900 transition-all cursor-pointer"
          >
            Mark for Follow-up
          </button>
          <button 
            onClick={() => setShowScheduleModal(true)}
            className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs rounded-xl shadow-xs transition-all cursor-pointer"
          >
            Schedule Assessment
          </button>
          <button 
            onClick={handleMarkReviewed}
            className="px-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-105 text-slate-700 dark:text-slate-350 font-bold text-xs rounded-xl transition-all cursor-pointer"
          >
            Mark as Reviewed
          </button>
        </div>
      </div>

      <Timeline activeStep={activeStep} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Analytics Charts */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs space-y-6">
          <h3 className="font-bold text-slate-800 dark:text-slate-200 text-sm">Longitudinal Check-in Progression Logs</h3>
          
          <div className="h-64 text-slate-700">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={darkMode ? "#1e293b" : "#f1f5f9"} />
                <XAxis dataKey="date" tickLine={false} axisLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 500 }} />
                <YAxis domain={[0, 10]} tickLine={false} axisLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 500 }} />
                <Tooltip contentStyle={{ backgroundColor: darkMode ? '#0f172a' : '#fff', borderRadius: '12px', border: darkMode ? '1px solid #1e293b' : '1px solid #f1f5f9', color: darkMode ? '#f8fafc' : '#0f172a' }} />
                <Line type="monotone" dataKey="mood" stroke="#0d9488" strokeWidth={2} dot={{ r: 3 }} name="Mood" />
                <Line type="monotone" dataKey="stress" stroke="#f59e0b" strokeWidth={2} dot={{ r: 3 }} name="Stress" />
                <Line type="monotone" dataKey="sleep" stroke="#0ea5e9" strokeWidth={2} dot={{ r: 3 }} name="Sleep" />
                <Line type="monotone" dataKey="functioning" stroke="#6366f1" strokeWidth={2} dot={{ r: 3 }} name="Functioning" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="border-t border-slate-100 dark:border-slate-800 pt-5 space-y-3">
            <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Est. Risk Score Milestones (Low → Needs Review)</span>
            <div className="flex flex-wrap items-center gap-3">
              {riskProgression.map((prog, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs font-semibold">
                  <span className={`px-2.5 py-1 rounded-full ${prog.color}`}>
                    {prog.label}
                  </span>
                  {idx < riskProgression.length - 1 && <span className="text-slate-300">→</span>}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Explainability & Notes */}
        <div className="space-y-6">
          
          <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-teal-400">
              <Brain className="w-5 h-5" />
              <h4 className="text-[10px] font-bold uppercase tracking-wider">AI Explainability Assessment</h4>
            </div>
            <p className="text-sm font-semibold leading-relaxed">
              "Recent check-ins indicate a sustained increase in distress-related indicators."
            </p>
            <div className="border-t border-slate-800 pt-3 space-y-2 text-[10px] text-slate-400">
              <p>• Sleep index dropped by 45% over 14 days.</p>
              <p>• Stress variables increased linearly by 60%.</p>
              <p>• Negative micro-expression estimations averaged 58%.</p>
              <p>• Daily functioning capabilities decreased by 50%.</p>
            </div>
          </div>

          {/* Decoupled Medical Record (Feature 3) */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs space-y-4 animate-slide-in">
            <div className="flex items-center gap-2 text-teal-600 dark:text-teal-400 border-b border-slate-100 dark:border-slate-800 pb-3">
              <ShieldCheck className="w-5 h-5 text-teal-600 dark:text-teal-400" />
              <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">Patient Medical History Log</h4>
            </div>
            
            {medicalHistory ? (
              isRecordUnlocked ? (
                <div className="space-y-4 text-xs leading-relaxed">
                  <div>
                    <span className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Trauma Experience Log Highlights</span>
                    <p className="text-slate-600 dark:text-slate-350 bg-slate-50 dark:bg-slate-800 p-3 rounded-lg border border-slate-100 dark:border-slate-800 mt-1">
                      {medicalHistory.incidentSummary}
                    </p>
                  </div>
                  <div>
                    <span className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Active Clinical Interventions</span>
                    <ul className="list-disc pl-4 text-slate-600 dark:text-slate-350 space-y-1 mt-1">
                      {medicalHistory.interventions.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                    <button 
                      onClick={() => {
                        setIsRecordUnlocked(false);
                        showToast("Clinician session access revoked. Records locked.", "info");
                      }}
                      className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-bold text-[10px] rounded-lg transition-all flex items-center gap-1 cursor-pointer"
                    >
                      <Lock className="w-3.5 h-3.5 text-amber-500" />
                      Lock Record Access
                    </button>
                  </div>
                </div>
              ) : (
                <div className="py-6 text-center space-y-4 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl">
                  <Lock className="w-8 h-8 text-slate-350 dark:text-slate-600 mx-auto" />
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-200">Patient Record Encrypted</p>
                    <p className="text-[9px] text-slate-400 dark:text-slate-500 max-w-[200px] mx-auto leading-normal font-semibold">
                      Enter the patient's single-use Authorization Key (printed on their QR Consultation Card) to unlock this case file.
                    </p>
                  </div>
                  
                  <form onSubmit={handleVerifyUnlockKey} className="px-4 space-y-2 max-w-[240px] mx-auto">
                    <input 
                      type="text"
                      value={authKeyInput}
                      onChange={e => setAuthKeyInput(e.target.value)}
                      placeholder="Enter Key (e.g. VCT-10482)"
                      className="w-full px-2.5 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-250 rounded-lg text-[10px] text-center focus:outline-none focus:ring-1 focus:ring-teal-500 uppercase font-mono"
                    />
                    <div className="flex gap-1.5">
                      <button 
                        type="submit"
                        className="flex-1 py-1.5 bg-teal-600 hover:bg-teal-700 text-white font-bold text-[9px] rounded-lg cursor-pointer"
                      >
                        Verify Key
                      </button>
                      <button 
                        type="button"
                        onClick={() => {
                          setAuthKeyInput('VCT-10482');
                          setIsRecordUnlocked(true);
                          showToast("Simulating QR Code scanner read: VCT-10482 verified.", "success");
                        }}
                        className="px-2 py-1.5 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 font-semibold text-[9px] rounded-lg cursor-pointer shrink-0"
                      >
                        Scan QR
                      </button>
                    </div>
                  </form>
                </div>
              )
            ) : (
              <div className="py-6 text-center space-y-2 border border-dashed border-rose-100 dark:border-rose-900 rounded-xl bg-rose-50/20 dark:bg-rose-950/5">
                <EyeOff className="w-8 h-8 text-rose-500 mx-auto" />
                <p className="text-xs font-bold text-rose-600 dark:text-rose-450">No medical history available</p>
                <p className="text-[9px] text-slate-450 dark:text-slate-500 max-w-[220px] mx-auto leading-normal">
                  All clinical logs, trauma experience logs, and treatments have been purged by the patient.
                </p>
              </div>
            )}
          </div>

          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs space-y-4">
            <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Case Intervention Log Notes</h4>
            
            <div className="space-y-3 max-h-36 overflow-y-auto pr-1">
              {(!currentCase.notes || currentCase.notes.length === 0) ? (
                <p className="text-xs text-slate-400 text-center py-4">No intervention notes added yet.</p>
              ) : (
                (currentCase.notes || []).map((note, idx) => (
                  <div key={idx} className="p-3 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 rounded-xl text-xs text-slate-600 dark:text-slate-350 leading-relaxed">
                    {note}
                  </div>
                ))
              )}
            </div>

            <form onSubmit={handleAddNote} className="flex gap-2 border-t border-slate-100 dark:border-slate-800 pt-3">
              <input 
                type="text"
                value={newNote}
                onChange={e => setNewNote(e.target.value)}
                placeholder="Type clinician note..."
                className="flex-1 px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-250 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-teal-500"
              />
              <button 
                type="submit"
                className="p-2 bg-teal-600 hover:bg-teal-700 text-white rounded-lg transition-all cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>

        </div>

      </div>

      {/* Schedule Modal */}
      {showScheduleModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/40" onClick={() => setShowScheduleModal(false)}></div>
          <div className="relative bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full border border-slate-100 dark:border-slate-800 shadow-xl p-6 z-10 space-y-6 animate-slide-in">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
              <h3 className="font-bold text-slate-800 dark:text-slate-100 text-sm">Schedule Clinical Assessment Slot</h3>
              <button onClick={() => setShowScheduleModal(false)} className="p-1 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg">
                <ArrowLeft className="w-4 h-4 text-slate-500 rotate-90" />
              </button>
            </div>
            
            <form onSubmit={handleScheduleApt} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">Select Date</label>
                <input 
                  type="date"
                  value={aptDate}
                  onChange={e => setAptDate(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-350 rounded-xl"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">Select Time Slot</label>
                <select 
                  value={aptTime}
                  onChange={e => setAptTime(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-300 rounded-xl focus:outline-none"
                >
                  <option>10:00 AM</option>
                  <option>11:30 AM</option>
                  <option>02:00 PM</option>
                  <option>03:30 PM</option>
                </select>
              </div>

              <div className="flex gap-2 pt-2">
                <button 
                  type="submit"
                  className="flex-1 py-3 bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs rounded-xl shadow-xs transition-all cursor-pointer"
                >
                  Save Schedule Slot
                </button>
                <button 
                  type="button"
                  onClick={() => setShowScheduleModal(false)}
                  className="px-5 py-3 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 font-semibold text-xs rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
