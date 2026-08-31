import React, { useContext, useState } from 'react';
import { AppContext } from '../../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { Search, Star, Languages, Clock, UserCheck, Calendar, X, AlertTriangle } from 'lucide-react';

export default function FindProfessional() {
  const { professionals, bookAppointment } = useContext(AppContext);
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [date, setDate] = useState('2026-08-27');
  const [timeSlot, setTimeSlot] = useState('10:00 AM');
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    if (!selectedDoc) return;
    bookAppointment(selectedDoc.name, date, timeSlot);
    setSelectedDoc(null);
    navigate('/user/appointments');
  };

  const filteredDocs = professionals.filter(doc => 
    doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    doc.specialization.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      
      {/* Title Header */}
      <div>
        <h2 className="text-xl md:text-2xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">Authorized Consultants</h2>
        <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5">Schedule a secure, confidential consultation with verified mental health specialists.</p>
      </div>

      {/* Search Bar */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-100 dark:border-slate-800 shadow-xs flex items-center gap-3">
        <Search className="w-5 h-5 text-slate-400 shrink-0" />
        <input 
          type="text" 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search by specialty, doctor name..."
          className="flex-1 text-xs text-slate-705 dark:text-slate-300 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-lg p-2.5 focus:outline-none focus:ring-1 focus:ring-teal-500"
        />
      </div>

      {/* Grid List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDocs.map((doc) => (
          <div key={doc.id} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs p-6 flex flex-col justify-between space-y-6">
            
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <h3 className="font-bold text-slate-800 dark:text-slate-205 text-sm">{doc.name}</h3>
                  <span className="text-[10px] font-bold text-teal-600 bg-teal-50 dark:bg-teal-950/40 px-2 py-0.5 rounded border border-teal-100 dark:border-teal-900 block w-max">
                    {doc.qualification}
                  </span>
                </div>
                <div className="flex items-center gap-1 text-amber-500 text-xs font-bold bg-amber-50 dark:bg-amber-950/40 px-2 py-0.5 rounded-lg border border-amber-100 dark:border-amber-900">
                  <Star className="w-3.5 h-3.5 fill-amber-500" />
                  {doc.rating}
                </div>
              </div>

              <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                <p className="font-semibold text-slate-700 dark:text-slate-300">Specialization:</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal">{doc.specialization}</p>
              </div>

              <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                <Languages className="w-3.5 h-3.5 text-slate-400" />
                <span>Languages: {doc.languages.join(', ')}</span>
              </div>

              <div className="flex items-center gap-1.5 text-[11px] text-emerald-600 dark:text-emerald-400 font-bold">
                <Clock className="w-3.5 h-3.5 text-emerald-500" />
                <span>{doc.availability}</span>
              </div>
            </div>

            <button 
              onClick={() => setSelectedDoc(doc)}
              className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs py-2.5 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5"
            >
              <Calendar className="w-3.5 h-3.5" />
              Book Appointment
            </button>

          </div>
        ))}
      </div>

      {/* Booking Modal */}
      {selectedDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/40" onClick={() => setSelectedDoc(null)}></div>
          <div className="relative bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full border border-slate-100 dark:border-slate-800 shadow-xl overflow-hidden p-6 z-10 space-y-6">
            
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
              <div>
                <h3 className="font-bold text-slate-800 dark:text-slate-100 text-sm">Schedule Consultation</h3>
                <p className="text-[10px] text-slate-400 mt-0.5 font-semibold">Booking with {selectedDoc.name}</p>
              </div>
              <button onClick={() => setSelectedDoc(null)} className="p-1 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg">
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>

            <form onSubmit={handleBookingSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">Select Date</label>
                <input 
                  type="date" 
                  value={date} 
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-350 rounded-xl focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-2">Select Time Slot</label>
                <div className="grid grid-cols-3 gap-2">
                  {['09:30 AM', '10:00 AM', '11:30 AM', '02:00 PM', '03:30 PM', '05:00 PM'].map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTimeSlot(slot)}
                      className={`py-2 px-1 rounded-lg border text-center text-[10px] font-semibold transition-all cursor-pointer ${
                        timeSlot === slot 
                          ? 'border-teal-500 bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-400' 
                          : 'border-slate-200 dark:border-slate-755 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:border-teal-205'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-2 p-3 bg-amber-50 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900 rounded-xl text-amber-800 dark:text-amber-300 text-[10px] leading-normal">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <p>
                  Sahaay appointments are simulated demo video conference connections. Meeting coordinates will show on your appointments dashboard upon confirmation.
                </p>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  className="flex-1 py-3 bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs rounded-xl shadow-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <UserCheck className="w-4 h-4" />
                  Confirm Consultation
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedDoc(null)}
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
