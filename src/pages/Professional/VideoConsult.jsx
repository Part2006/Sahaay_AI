import React, { useState, useRef, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../../context/AppContext';
import { 
  Video, VideoOff, Mic, MicOff, PhoneOff, Send, 
  MessageSquare, User, Sparkles, ClipboardList, ShieldAlert, Heart
} from 'lucide-react';

export default function VideoConsult() {
  const { showToast, role, userName } = useContext(AppContext);
  const [streamActive, setStreamActive] = useState(false);
  const [micActive, setMicActive] = useState(true);
  const [videoActive, setVideoActive] = useState(true);
  const [chatOpen, setChatOpen] = useState(true);
  const [messages, setMessages] = useState([
    { id: 1, sender: 'doctor', text: `Hello ${userName || 'user'}. Welcome to your scheduled consultation. I've reviewed your recent distress alerts. How have you been feeling since yesterday?`, time: '10:01 AM' }
  ]);
  const [inputText, setInputText] = useState('');
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const navigate = useNavigate();

  const handleEndCall = () => {
    stopCamera();
    showToast('Consultation connection terminated.', 'info');
    if (role === 'professional') navigate('/prof/dashboard');
    else navigate('/user/appointments');
  };

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
        setStreamActive(true);
      }
    } catch (err) {
      console.warn("Camera block or no media device. Loading simulated video feeds...");
      setStreamActive(false);
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setStreamActive(false);
  };

  useEffect(() => {
    startCamera();
    return () => stopCamera();
  }, []);

  const handleSendChat = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    
    const newMsg = {
      id: Date.now(),
      sender: role === 'professional' ? 'doctor' : 'user',
      text: inputText,
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, newMsg]);
    setInputText('');

    if (role === 'user') {
      setTimeout(() => {
        setMessages(prev => [
          ...prev,
          {
            id: Date.now() + 1,
            sender: 'doctor',
            text: "I understand. Let's work on a grounding routine now to help ease that tension. Try taking deep, slow breaths...",
            time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
          }
        ]);
      }, 1500);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 rounded-xl transition-colors duration-200">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400 rounded-lg animate-pulse">
            <Video className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 tracking-tight">Active Consultation Room</h3>
            <p className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold font-mono">Session Room: meet-10482-auth | Decoupled Peer Encryption</p>
          </div>
        </div>
        <button 
          onClick={handleEndCall}
          className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-semibold text-xs rounded-xl flex items-center gap-1.5 transition-all cursor-pointer shadow-sm"
        >
          <PhoneOff className="w-4 h-4" />
          End Session
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Splitscreen video feeds */}
        <div className="lg:col-span-2 space-y-4">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Primary/Doctor Stream */}
            <div className="bg-slate-900 border border-slate-800 aspect-video rounded-2xl overflow-hidden relative flex flex-col justify-between p-4 text-white">
              <span className="absolute top-4 left-4 bg-black/60 backdrop-blur-xs text-[10px] px-2.5 py-1 rounded-md font-bold tracking-wide">
                Consultant Channel (Dr. Ananya Sharma)
              </span>
              <div className="flex-1 flex items-center justify-center">
                <div className="w-20 h-20 bg-teal-800 rounded-full border-4 border-teal-600 flex items-center justify-center font-bold text-xl text-teal-100 animate-pulse">
                  AS
                </div>
              </div>
              <span className="text-[9px] text-teal-300 font-semibold bg-teal-900/60 backdrop-blur-xs px-2 py-0.5 rounded w-max">
                Live Feed (Consultant)
              </span>
            </div>

            {/* Secondary/Patient Stream */}
            <div className="bg-slate-900 border border-slate-800 aspect-video rounded-2xl overflow-hidden relative flex flex-col justify-between p-4 text-white">
              <span className="absolute top-4 left-4 bg-black/60 backdrop-blur-xs text-[10px] px-2.5 py-1 rounded-md font-bold tracking-wide">
                Patient Channel ({userName || 'VT-1042'})
              </span>
              <div className="flex-1 flex items-center justify-center">
                {streamActive && videoActive ? (
                  <video 
                    ref={videoRef} 
                    autoPlay 
                    playsInline 
                    muted 
                    className="w-full h-full object-cover scale-x-[-1] absolute inset-0"
                  />
                ) : (
                  <div className="w-20 h-20 bg-slate-800 rounded-full border-4 border-slate-700 flex items-center justify-center font-bold text-xl text-slate-350">
                    {userName?.slice(0, 2).toUpperCase() || 'VT'}
                  </div>
                )}
              </div>
              <span className="text-[9px] text-slate-400 font-semibold bg-black/60 backdrop-blur-xs px-2 py-0.5 rounded w-max z-10">
                Self Preview
              </span>
            </div>

          </div>

          {/* Controls Bar */}
          <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs flex items-center justify-center gap-4 transition-colors duration-200">
            <button 
              onClick={() => setMicActive(!micActive)}
              className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                micActive 
                  ? 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100' 
                  : 'bg-rose-50 dark:bg-rose-950/20 border-rose-200 dark:border-rose-900/60 text-rose-600 dark:text-rose-400 hover:bg-rose-100'
              }`}
            >
              {micActive ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
            </button>
            
            <button 
              onClick={() => {
                setVideoActive(!videoActive);
                if (videoActive) stopCamera();
                else startCamera();
              }}
              className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                videoActive 
                  ? 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100' 
                  : 'bg-rose-50 dark:bg-rose-950/20 border-rose-200 dark:border-rose-900/60 text-rose-600 dark:text-rose-400 hover:bg-rose-100'
              }`}
            >
              {videoActive ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
            </button>

            <button 
              onClick={() => setChatOpen(!chatOpen)}
              className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                chatOpen 
                  ? 'bg-teal-50 dark:bg-teal-950/40 border-teal-200 dark:border-teal-900 text-teal-600 dark:text-teal-400' 
                  : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100'
              }`}
            >
              <MessageSquare className="w-5 h-5" />
            </button>
          </div>

        </div>

        {/* Chat Side Console */}
        {chatOpen && (
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs flex flex-col justify-between h-[400px] transition-colors duration-200">
            <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3 mb-3">
              <MessageSquare className="w-4 h-4 text-teal-600" />
              <h4 className="font-bold text-slate-800 dark:text-slate-200 text-xs">Consultation Chat Console</h4>
            </div>

            <div className="flex-1 overflow-y-auto space-y-3 pr-1 text-[11px] leading-relaxed">
              {messages.map((m) => (
                <div key={m.id} className={`flex flex-col ${m.sender === (role === 'professional' ? 'doctor' : 'user') ? 'items-end' : 'items-start'}`}>
                  <span className="text-[9px] text-slate-400 dark:text-slate-500 font-bold mb-0.5">{m.sender === 'doctor' ? 'Dr. Ananya' : userName || 'Patient'}</span>
                  <div className={`p-3 rounded-xl max-w-[200px] ${
                    m.sender === (role === 'professional' ? 'doctor' : 'user') 
                      ? 'bg-teal-600 text-white rounded-tr-none' 
                      : 'bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 text-slate-700 dark:text-slate-205 rounded-tl-none'
                  }`}>
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={handleSendChat} className="flex gap-2 border-t border-slate-100 dark:border-slate-800 pt-3">
              <input 
                type="text" 
                value={inputText}
                onChange={e => setInputText(e.target.value)}
                placeholder="Type chat message..."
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
        )}

      </div>

    </div>
  );
}
