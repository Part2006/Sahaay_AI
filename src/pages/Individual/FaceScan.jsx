import React, { useState, useRef, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../../context/AppContext';
import { Camera, Sparkles, Loader2, RefreshCw, AlertTriangle, ShieldCheck } from 'lucide-react';

export default function FaceScan() {
  const { t } = useContext(AppContext);
  const [streamActive, setStreamActive] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [scanStep, setScanStep] = useState('idle');
  const [scanProgress, setScanProgress] = useState(0);
  const [errorMsg, setErrorMsg] = useState('');
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const navigate = useNavigate();

  const mockExpressions = [
    { name: t('exprHappy'), value: 48 },
    { name: t('exprNeutral'), value: 27 },
    { name: t('exprSad'), value: 12 },
    { name: t('exprFear'), value: 8 },
    { name: t('exprAngry'), value: 5 }
  ];

  const startCamera = async () => {
    setErrorMsg('');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
        setStreamActive(true);
        setScanStep('streaming');
      }
    } catch (err) {
      console.warn("Camera block or no media device. Simulating scan overlay...");
      setStreamActive(false);
      setScanStep('streaming');
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setStreamActive(false);
  };

  const handleCapture = () => {
    setScanning(true);
    setScanStep('analyzing');
    setScanProgress(0);
  };

  useEffect(() => {
    let interval;
    if (scanStep === 'analyzing') {
      interval = setInterval(() => {
        setScanProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setScanStep('complete');
            setScanning(false);
            stopCamera();
            return 100;
          }
          return prev + 10;
        });
      }, 200);
    }
    return () => clearInterval(interval);
  }, [scanStep]);

  useEffect(() => {
    return () => stopCamera();
  }, []);

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-[70vh] flex flex-col justify-center py-4 transition-colors duration-200">
      <div className="max-w-2xl w-full mx-auto bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-md overflow-hidden p-6 md:p-8 space-y-6">
        
        {/* Title */}
        <div className="text-center space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-400 text-xs font-semibold rounded-full border border-teal-100 dark:border-teal-900">
            <Sparkles className="w-3.5 h-3.5" />
            {t('faceScanTitle')}
          </div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">{t('faceScanHeader')}</h2>
          <p className="text-slate-500 dark:text-slate-400 text-xs max-w-md mx-auto">
            {t('faceScanDesc')}
          </p>
        </div>

        {/* Camera Feed */}
        <div className="relative aspect-video max-w-md mx-auto rounded-xl overflow-hidden bg-slate-900 border border-slate-800 flex items-center justify-center text-white">
          
          {/* Idle State */}
          {scanStep === 'idle' && (
            <div className="text-center space-y-4 p-6">
              <Camera className="w-12 h-12 text-slate-400 mx-auto animate-pulse" />
              <div>
                <p className="text-xs text-slate-350">{t('cameraRequired')}</p>
                <p className="text-[10px] text-slate-500 mt-1">{t('processedLocally')}</p>
              </div>
              <button 
                onClick={startCamera}
                className="px-6 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs rounded-xl shadow-md transition-all cursor-pointer"
              >
                {t('startScanBtn')}
              </button>
            </div>
          )}

          {/* Streaming overlay */}
          {scanStep === 'streaming' && (
            <>
              {streamActive ? (
                <video 
                  ref={videoRef} 
                  autoPlay 
                  playsInline 
                  muted 
                  className="w-full h-full object-cover scale-x-[-1]"
                />
              ) : (
                <div className="text-center space-y-3 p-6">
                  <Loader2 className="w-10 h-10 text-teal-500 animate-spin mx-auto" />
                  <p className="text-xs text-slate-300">{t('webcamSimulated')}</p>
                </div>
              )}
              {/* Radar Scanner Circle */}
              <div className="absolute inset-0 border-[30px] border-black/40 flex items-center justify-center">
                <div className="w-48 h-48 rounded-full border-2 border-dashed border-teal-500/80 animate-pulse flex items-center justify-center">
                  <div className="w-40 h-40 rounded-full border border-teal-500/30"></div>
                </div>
              </div>
              
              <div className="absolute bottom-4 left-0 right-0 flex justify-center">
                <button 
                  onClick={handleCapture}
                  className="px-5 py-2 bg-teal-600/90 hover:bg-teal-700 text-white font-semibold text-xs rounded-xl shadow-md backdrop-blur-xs flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <Camera className="w-4 h-4" />
                  {t('captureFrameBtn')}
                </button>
              </div>
            </>
          )}

          {/* Analyzing */}
          {scanStep === 'analyzing' && (
            <div className="text-center space-y-4">
              <Loader2 className="w-12 h-12 text-teal-400 animate-spin mx-auto" />
              <div className="space-y-1">
                <p className="text-xs font-semibold text-slate-200">{t('analyzingExpressions')}</p>
                <p className="text-[10px] text-slate-400 font-mono">{t('scanProgressLabel')}: {scanProgress}%</p>
              </div>
              <div className="w-48 bg-slate-800 h-1.5 rounded-full overflow-hidden mx-auto">
                <div className="bg-teal-400 h-full transition-all duration-300" style={{ width: `${scanProgress}%` }}></div>
              </div>
            </div>
          )}

          {/* Results Complete */}
          {scanStep === 'complete' && (
            <div className="absolute inset-0 bg-slate-950 p-6 flex flex-col justify-center space-y-4">
              <div className="text-center">
                <span className="text-[10px] text-teal-400 font-bold uppercase tracking-widest">{t('scanComplete')}</span>
                <h4 className="text-sm font-bold text-white mt-1">{t('calculatedState')}</h4>
              </div>

              <div className="max-w-xs w-full mx-auto space-y-2">
                {mockExpressions.map((expr, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between text-[10px] font-semibold text-slate-350">
                      <span>{expr.name}</span>
                      <span>{expr.value}%</span>
                    </div>
                    <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-teal-500 h-full" style={{ width: `${expr.value}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Results summary panel */}
        {scanStep === 'complete' && (
          <div className="space-y-4 animate-slide-in">
            <div className="p-4 bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 rounded-xl space-y-2">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{t('estimatedStateDesc')}</p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-relaxed">
                {t('scanDisclaimer1')}
              </p>
            </div>

            <div className="flex gap-2.5 p-3 rounded-xl border border-slate-100 dark:border-slate-800 text-slate-455 text-[10px] leading-relaxed">
              <ShieldCheck className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-slate-500">{t('scanDisclaimer2')}</span> {t('scanDisclaimer3')}
              </div>
            </div>

            <div className="flex gap-3">
              <button 
                onClick={() => navigate('/user/checkin')}
                className="flex-1 py-3 bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs rounded-xl shadow-sm hover:shadow-md transition-all text-center cursor-pointer"
              >
                {t('continueToCheckin')}
              </button>
              <button 
                onClick={() => { setScanStep('idle'); stopCamera(); }}
                className="py-3 px-6 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-semibold text-xs rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 transition-all text-center flex items-center gap-1.5 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                {t('retakeScan')}
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
