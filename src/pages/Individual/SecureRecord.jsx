import React, { useState, useContext } from 'react';
import { AppContext } from '../../context/AppContext';
import { Key, QrCode, Download, ShieldCheck, User, Calendar, FileText, CheckCircle, Lock, Trash2, EyeOff, MessageSquare } from 'lucide-react';

export default function SecureRecord() {
  const { 
    checkins = [], 
    userName = '', 
    showToast, 
    t, 
    medicalHistory = null, 
    deleteMedicalHistory, 
    chatMessages = [], 
    purgeEntireDossier,
    appointments = [],
    isRecordUnlocked,
    setIsRecordUnlocked
  } = useContext(AppContext);
  const messages = chatMessages;
  const [qrGenerated, setQrGenerated] = useState(false);
  const [loading, setLoading] = useState(false);

  const toggleUnlockView = () => {
    if (!medicalHistory) {
      showToast('No record active. Access simulation disabled.', 'warning');
      return;
    }
    const nextState = !isRecordUnlocked;
    setIsRecordUnlocked(nextState);
    showToast(nextState ? t('fieldsUnlockedToast') : t('fieldsLockedToast'), 'info');
  };

  const handleGenerateQr = () => {
    if (!medicalHistory) {
      showToast('Cannot generate QR lookup key: no medical history active.', 'error');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setQrGenerated(true);
      showToast(t('qrAuthSuccessToast'), 'success');
    }, 1200);
  };

  const FinderPattern = () => (
    <div className="w-8 h-8 border-4 border-slate-900 dark:border-slate-800 p-0.5 flex items-center justify-center bg-white">
      <div className="w-3.5 h-3.5 bg-slate-900 dark:bg-slate-800"></div>
    </div>
  );

  return (
    <div className="space-y-6">
      
      {/* Title Header */}
      <div>
        <h2 className="text-xl md:text-2xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">{t('secureRecordTitle')}</h2>
        <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5">{t('secureRecordDesc')}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Medical History and Highlights */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Medical history highlights */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-50 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2.5 text-teal-600 dark:text-teal-400">
                <FileText className="w-5 h-5" />
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">{t('authMedicalHistory')}</h3>
              </div>
              {medicalHistory && (
                <button 
                  onClick={toggleUnlockView}
                  className="px-3 py-1 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-[10px] font-bold text-slate-600 dark:text-slate-350 hover:bg-slate-100 flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  {isRecordUnlocked ? <Lock className="w-3 h-3 text-amber-500" /> : <ShieldCheck className="w-3 h-3 text-teal-500" />}
                  {isRecordUnlocked ? t('lockVisuals') : t('simulateUnlock')}
                </button>
              )}
            </div>

            {medicalHistory ? (
              isRecordUnlocked ? (
                <div className="space-y-6 animate-slide-in">
                  
                  {/* Trauma Highlights (Feature 3) */}
                  <div className="space-y-3">
                    <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block">{t('pastHighlights')}</span>
                    <div className="p-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl space-y-2 text-xs">
                      <p className="font-semibold text-slate-800 dark:text-slate-200">{t('incidentSummary')}</p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                        {medicalHistory.incidentSummary}
                      </p>
                    </div>
                  </div>

                  {/* Treatment details (Feature 3) */}
                  <div className="space-y-3">
                    <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block">{t('treatmentPrescriptions')}</span>
                    <div className="p-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl space-y-2 text-xs">
                      <p className="font-semibold text-slate-800 dark:text-slate-200">{t('clinicalInterventions')}</p>
                      <ul className="list-disc pl-4 text-[11px] text-slate-500 dark:text-slate-400 space-y-1">
                        {medicalHistory.interventions.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Purge / Delete Button (User Right to be Forgotten) */}
                  <div className="pt-4 border-t border-slate-105 dark:border-slate-800 flex justify-end">
                    <button 
                      onClick={() => {
                        deleteMedicalHistory();
                        setIsRecordUnlocked(false);
                        setQrGenerated(false);
                      }}
                      className="px-4 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      {t('deleteHistoryBtn')}
                    </button>
                  </div>

                </div>
              ) : (
                <div className="py-12 text-center space-y-4 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl">
                  <Lock className="w-10 h-10 text-slate-350 dark:text-slate-700 mx-auto" />
                  <div className="space-y-1">
                    <h4 className="text-xs font-bold text-slate-700 dark:text-slate-250">{t('medicalFilesEncrypted')}</h4>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 max-w-sm mx-auto leading-relaxed">
                      {t('recordsDecoupledDesc')}
                    </p>
                  </div>
                </div>
              )
            ) : (
              <div className="py-12 text-center space-y-4 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl">
                <EyeOff className="w-10 h-10 text-rose-500 mx-auto" />
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-rose-600 dark:text-rose-450">{t('purgedHistoryNotice')}</h4>
                  <p className="text-[10px] text-slate-400 dark:text-slate-500 max-w-sm mx-auto leading-relaxed">
                    All localized clinical records, trauma history variables, and cognitive therapy prescriptions have been permanently deleted from this local sandbox.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Secure Audit Trails */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs space-y-4">
            <div className="flex items-center gap-2.5 text-teal-600 dark:text-teal-400">
              <User className="w-5 h-5" />
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">{t('identifierBaseline')}</h3>
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="p-3 bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 rounded-xl">
                <span className="text-slate-400 dark:text-slate-500 block mb-0.5 font-medium">{t('uniqueTokenId')}</span>
                <span className="font-mono font-bold text-slate-700 dark:text-slate-250">VCT-10482-AUTH-9F2</span>
              </div>
              <div className="p-3 bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 rounded-xl">
                <span className="text-slate-400 dark:text-slate-500 block mb-0.5 font-medium">{t('recordKeyAlias')}</span>
                <span className="font-bold text-slate-700 dark:text-slate-250">{userName || 'VT-1042'}</span>
              </div>
            </div>
          </div>

        </div>

        {/* QR Authorization Card */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs flex flex-col justify-between space-y-6">
          
          <div className="space-y-4 text-center">
            <div className="w-12 h-12 rounded-xl bg-teal-50 dark:bg-teal-950/20 text-teal-600 dark:text-teal-400 flex items-center justify-center mx-auto">
              <QrCode className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm">{t('consultationQrCard')}</h4>
              <p className="text-[10px] text-slate-400 dark:text-slate-500 max-w-xs mx-auto font-semibold leading-relaxed">
                {t('generateLookupDesc')}
              </p>
            </div>
          </div>

          {/* QR */}
          <div className="flex-1 flex items-center justify-center py-4">
            {loading ? (
              <div className="text-center space-y-2">
                <div className="w-8 h-8 border-2 border-teal-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
                <p className="text-[10px] text-slate-400">{t('lockingDetails')}</p>
              </div>
            ) : qrGenerated && medicalHistory ? (
              <div className="space-y-4 text-center animate-slide-in">
                <div className="p-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xs inline-block">
                  <div className="w-36 h-36 bg-white p-2.5 rounded-xl border border-slate-200 shadow-xs relative flex flex-col justify-between items-center overflow-hidden">
                    {/* Top Row of Finder Patterns */}
                    <div className="flex justify-between w-full">
                      <FinderPattern />
                      <div className="grid grid-cols-4 gap-0.5 w-10 h-8 p-1">
                        {[...Array(8)].map((_, i) => (
                          <div key={i} className={`w-1.5 h-1.5 rounded-xs ${(i % 3 === 0 || i % 5 === 0) ? 'bg-slate-900' : 'bg-slate-200'}`}></div>
                        ))}
                      </div>
                      <FinderPattern />
                    </div>
                    
                    {/* Center Row with Random Blocks and Key Badge */}
                    <div className="flex justify-between items-center w-full h-10">
                      <div className="grid grid-cols-3 gap-0.5 w-8 h-8">
                        {[...Array(6)].map((_, i) => (
                          <div key={i} className={`w-1.5 h-1.5 rounded-xs ${(i % 2 === 0 || i === 5) ? 'bg-slate-900' : 'bg-slate-200'}`}></div>
                        ))}
                      </div>
                      
                      {/* Center Key Logo */}
                      <div className="w-8 h-8 bg-teal-600 rounded-lg flex items-center justify-center text-white shadow-xs z-10 shrink-0">
                        <Key className="w-4 h-4" />
                      </div>

                      <div className="grid grid-cols-3 gap-0.5 w-8 h-8">
                        {[...Array(6)].map((_, i) => (
                          <div key={i} className={`w-1.5 h-1.5 rounded-xs ${(i % 3 === 0 || i === 4) ? 'bg-slate-900' : 'bg-slate-200'}`}></div>
                        ))}
                      </div>
                    </div>

                    {/* Bottom Row with Finder Pattern and Random Blocks */}
                    <div className="flex justify-between w-full">
                      <FinderPattern />
                      <div className="grid grid-cols-6 gap-0.5 w-16 h-8 p-1">
                        {[...Array(12)].map((_, i) => (
                          <div key={i} className={`w-1.5 h-1.5 rounded-xs ${(i % 3 === 0 || i % 5 === 0 || i === 7) ? 'bg-slate-900' : 'bg-slate-200'}`}></div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 block font-mono">AUTH-KEY: VCT-10482</span>
              </div>
            ) : (
              <div className="text-center py-10 text-xs text-slate-400 border-2 border-dashed border-slate-100 dark:border-slate-800 rounded-xl w-full flex flex-col justify-center items-center gap-2">
                <span>{t('noQrActive')}</span>
                {medicalHistory && (
                  <button 
                    onClick={handleGenerateQr}
                    className="mt-2 text-[10px] font-semibold text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/20 border border-teal-200 dark:border-teal-900 px-3 py-1.5 rounded-md cursor-pointer"
                  >
                    {t('createSecureToken')}
                  </button>
                )}
              </div>
            )}
          </div>

          <div className="space-y-3">
            {qrGenerated && medicalHistory ? (
              <button 
                onClick={() => showToast('Encrypted PDF record package saved.', 'success')}
                className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs py-2.5 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                {t('downloadQrCard')}
              </button>
            ) : (
              <button 
                onClick={handleGenerateQr}
                disabled={!medicalHistory}
                className={`w-full font-semibold text-xs py-2.5 rounded-xl transition-all flex items-center justify-center gap-1.5 ${
                  medicalHistory 
                    ? 'bg-teal-600 hover:bg-teal-700 text-white cursor-pointer' 
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
                }`}
              >
                {t('generateAuthQr')}
              </button>
            )}

            <div className="flex gap-2 p-2.5 bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-400 text-[9px] leading-relaxed">
              <ShieldCheck className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
              <p>
                {t('securityNoticeDesc')}
              </p>
            </div>
          </div>

        </div>

      </div>

      {/* Consolidated Activity & Welfare Dossier Section */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
          <div className="space-y-1">
            <h3 className="text-base font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">{t('dossierTitle')}</h3>
            <p className="text-slate-500 dark:text-slate-400 text-xs">{t('dossierDesc')}</p>
          </div>
          {(medicalHistory || checkins.length > 0 || appointments.length > 0 || messages.length > 1) && (
            <button 
              onClick={() => {
                purgeEntireDossier();
                setIsRecordUnlocked(false);
                setQrGenerated(false);
              }}
              className="px-4 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center gap-1.5 cursor-pointer self-start sm:self-center"
            >
              <Trash2 className="w-3.5 h-3.5" />
              {t('purgeAllDossierBtn')}
            </button>
          )}
        </div>

        {/* Check if anything exists */}
        {(medicalHistory || checkins.length > 0 || appointments.length > 0 || messages.length > 0) ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Column 1: Medical History + Appointments */}
            <div className="space-y-6">
              
              {/* Clinical Records */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-705 dark:text-slate-200 border-l-2 border-teal-500 pl-2">{t('clinicalHeader')}</h4>
                {medicalHistory ? (
                  <div className="p-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl space-y-3 text-xs">
                    <div>
                      <span className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block">{t('pastHighlights')}</span>
                      <p className="text-slate-600 dark:text-slate-350 mt-1 leading-relaxed">{medicalHistory.incidentSummary}</p>
                    </div>
                    <div>
                      <span className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest block">{t('treatmentPrescriptions')}</span>
                      <ul className="list-disc pl-4 text-slate-600 dark:text-slate-350 space-y-1 mt-1">
                        {medicalHistory.interventions.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-slate-400 italic dark:text-slate-500 p-4 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 rounded-xl">{t('emptyList')}</p>
                )}
              </div>

              {/* Appointments */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-705 dark:text-slate-200 border-l-2 border-teal-500 pl-2">{t('apptsHeader')}</h4>
                {appointments.length > 0 ? (
                  <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                    {appointments.map((apt, idx) => (
                      <div key={idx} className="p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl text-xs flex justify-between items-center">
                        <div className="space-y-0.5">
                          <p className="font-bold text-slate-800 dark:text-slate-200">{apt.doctorName}</p>
                          <p className="text-[10px] text-slate-400">{apt.date} • {apt.time}</p>
                        </div>
                        <span className="px-2 py-0.5 bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-400 border border-teal-200 dark:border-teal-900 rounded text-[9px] font-bold">{t('scheduled')}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-400 italic dark:text-slate-500 p-4 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 rounded-xl">{t('emptyList')}</p>
                )}
              </div>

            </div>

            {/* Column 2: Check-ins + AI Chat Logs */}
            <div className="space-y-6">
              
              {/* Daily Check-ins */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-705 dark:text-slate-200 border-l-2 border-teal-500 pl-2">{t('checkinsHeader')}</h4>
                {checkins.length > 0 ? (
                  <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                    {checkins.map((check, idx) => (
                      <div key={idx} className="p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl text-xs flex justify-between items-center">
                        <div className="space-y-0.5">
                          <p className="font-bold text-slate-800 dark:text-slate-205">{t('dayText')} {check.day} • {check.date}</p>
                          <p className="text-[10px] text-slate-400">Mood: {check.mood}/10 • Stress: {check.stress}/10</p>
                        </div>
                        <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                          check.risk === 'Needs Review' 
                            ? 'bg-rose-50 dark:bg-rose-950/20 text-rose-700 dark:text-rose-450 border border-rose-100 dark:border-rose-900/60' 
                            : check.risk === 'Moderate'
                            ? 'bg-amber-50 dark:bg-amber-950/20 text-amber-700 dark:text-amber-455 border border-amber-100 dark:border-amber-900/60'
                            : 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-450 border border-emerald-100 dark:border-emerald-900/60'
                        }`}>{t(check.risk.toLowerCase()) || check.risk}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-400 italic dark:text-slate-500 p-4 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 rounded-xl">{t('emptyList')}</p>
                )}
              </div>

              {/* Chat companion logs */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-705 dark:text-slate-200 border-l-2 border-teal-500 pl-2">{t('chatLogsHeader')}</h4>
                {messages.length > 0 ? (
                  <div className="space-y-2.5 max-h-48 overflow-y-auto pr-1 bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
                    {messages.map((msg, idx) => (
                      <div key={idx} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                        <div className={`p-2.5 rounded-xl max-w-[85%] text-[10px] leading-relaxed ${
                          msg.sender === 'user'
                            ? 'bg-teal-600 text-white rounded-br-none'
                            : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-100 dark:border-slate-800 rounded-bl-none'
                        }`}>
                          <p className="whitespace-pre-line">{msg.text}</p>
                          <span className="text-[8px] text-slate-400 block text-right mt-1">{msg.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-400 italic dark:text-slate-500 p-4 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 rounded-xl">{t('emptyList')}</p>
                )}
              </div>

            </div>

          </div>
        ) : (
          <div className="py-12 text-center space-y-4 border border-dashed border-rose-100 dark:border-rose-900 rounded-xl bg-rose-50/20 dark:bg-rose-950/5">
            <EyeOff className="w-10 h-10 text-rose-500 mx-auto" />
            <div className="space-y-1">
              <h4 className="text-xs font-bold text-rose-600 dark:text-rose-455">{t('dossierPurgedNotice')}</h4>
              <p className="text-[10px] text-slate-400 dark:text-slate-500 max-w-sm mx-auto leading-relaxed">
                All localized clinical records, daily check-in histories, appointments logs, and chatbot message logs have been purged.
              </p>
            </div>
          </div>
        )}
      </div>

    </div>
  );
}
