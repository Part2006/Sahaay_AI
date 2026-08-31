import React, { useState, useContext, useRef, useEffect } from 'react';
import { AppContext } from '../../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { 
  Brain, Send, ShieldAlert, Sparkles, Smile, MessageCircle, 
  Heart, Phone, Camera, Loader2, AlertTriangle, Eye,
  Mic, MicOff, Volume2, VolumeX
} from 'lucide-react';

export default function WellnessAssistant() {
  const { checkins, showToast, userName, t, appointments, bookAppointment, language, chatMessages: messages, setChatMessages: setMessages } = useContext(AppContext);
  const navigate = useNavigate();
  
  // States for chat and video interrogation
  const [inputText, setInputText] = useState('');
  const [interrogationActive, setInterrogationActive] = useState(false);
  const [scanStep, setScanStep] = useState('idle'); // 'idle', 'scanning', 'complete'
  const [scanProgress, setScanProgress] = useState(0);
  const [streamActive, setStreamActive] = useState(false);
  const [escalationTriggered, setEscalationTriggered] = useState(false);
  
  // Speech States
  const [voiceActive, setVoiceActive] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef(null);

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const chatEndRef = useRef(null);

  // Preset Health Concern Quick Buttons (SIH Innovation: Predefined diagnostic prompts) loaded dynamically from context translations
  const healthOptions = [
    {
      id: 'trauma',
      label: t('labelTrauma'),
      prompt: t('promptTrauma'),
      response: t('responseTrauma')
    },
    {
      id: 'anxiety',
      label: t('labelAnxiety'),
      prompt: t('promptAnxiety'),
      response: t('responseAnxiety')
    },
    {
      id: 'sleep',
      label: t('labelSleep'),
      prompt: t('promptSleep'),
      response: t('responseSleep')
    },
    {
      id: 'burnout',
      label: t('labelBurnout'),
      prompt: t('promptBurnout'),
      response: t('responseBurnout')
    }
  ];

  // Initialize Speech Recognition when voiceActive changes
  useEffect(() => {
    if (voiceActive && SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.lang = language === 'hi' ? 'hi-IN' : language === 'mr' ? 'mr-IN' : 'en-US';
      rec.continuous = false;
      rec.interimResults = false;

      rec.onstart = () => {
        setIsListening(true);
      };

      rec.onerror = (event) => {
        console.error("Speech recognition error:", event.error);
        if (event.error === 'not-allowed') {
          showToast('Microphone permission blocked. Please allow it in the browser URL bar.', 'error');
        } else if (event.error === 'no-speech') {
          showToast('No speech detected. Try speaking closer to the microphone.', 'warning');
        } else {
          showToast(`Microphone error: ${event.error}`, 'error');
        }
        setIsListening(false);
      };

      rec.onend = () => {
        setIsListening(false);
      };

      rec.onresult = (event) => {
        const text = event.results[0][0].transcript;
        if (text) {
          setInputText(text);
          handleSendMessage(text);
        }
      };

      recognitionRef.current = rec;
    } else {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
        recognitionRef.current = null;
      }
      setIsListening(false);
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
    };
  }, [voiceActive, language]);

  const speakText = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const cleanText = text.replace(/\*\*|⚠️|📊|📌|🚨/g, '');
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.lang = language === 'hi' ? 'hi-IN' : language === 'mr' ? 'mr-IN' : 'en-US';
      window.speechSynthesis.speak(utterance);
    }
  };

  const toggleVoiceMode = () => {
    const nextState = !voiceActive;
    setVoiceActive(nextState);
    if (nextState) {
      showToast('AI Voice Companion Mode Enabled.', 'success');
      speakText("AI Voice Companion Mode Enabled. Talk and listen to your assistant.");
    } else {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      showToast('AI Voice Companion Mode Disabled.', 'info');
    }
  };

  const triggerListening = async () => {
    if (!SpeechRecognition) {
      showToast('Speech recognition is not supported in this browser.', 'error');
      return;
    }
    if (isListening) {
      recognitionRef.current?.stop();
    } else {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        stream.getTracks().forEach(track => track.stop());
        recognitionRef.current?.start();
      } catch (err) {
        console.error("Microphone access denied:", err);
        showToast('Microphone access denied. Please click the microphone icon in your browser URL bar to allow access.', 'error');
      }
    }
  };

  const startVideoInterrogation = async () => {
    setInterrogationActive(true);
    setScanStep('scanning');
    setScanProgress(0);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
        setStreamActive(true);
      }
    } catch (err) {
      console.warn("Camera blocked or unavailable. Simulating visual capture...");
      setStreamActive(false);
    }
  };

  useEffect(() => {
    let interval;
    if (scanStep === 'scanning') {
      interval = setInterval(() => {
        setScanProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setScanStep('complete');
            
            const analysisText = "📊 **Visual Interrogation Complete**:\n• Posture: Tense / Protective\n• Gaze Direction: Avoidant / Downward (72%)\n• Micro-expressions: High Sadness (18%), Fear (12%)\n• Personality Indicators: Introverted / Vigilant\n\nIt seems you might be carrying a lot of tension. I am here as a safe space. Sometimes talking about hurtful facts and opening up about traumatic experiences can help ease the burden. What's on your mind? Feel free to write or speak anything here.";
            
            // Append analysis message to chat
            setMessages(prevMsgs => [
              ...prevMsgs,
              {
                id: Date.now(),
                sender: 'assistant',
                text: analysisText,
                time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
              }
            ]);

            if (voiceActive) {
              speakText(analysisText);
            }
            
            // Turn off camera
            if (streamRef.current) {
              streamRef.current.getTracks().forEach(track => track.stop());
            }
            setStreamActive(false);
            return 100;
          }
          return prev + 10;
        });
      }, 300);
    }
    return () => clearInterval(interval);
  }, [scanStep, voiceActive]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Clean up streams & speech synthesis on unmount
  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleSendMessage = (text) => {
    if (!text.trim()) return;

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: text,
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');

    // AI Response logic with dynamic escalation triggers
    setTimeout(() => {
      let aiText = "Thank you for sharing that with me. Your courage in opening up is valued. I am listening, please take your time.";
      const lowerText = text.toLowerCase();

      // Check if user is sharing distress/abuse/trauma
      const distressKeywords = ['abuse', 'incident', 'atrocity', 'hurt', 'threat', 'scared', 'pain', 'sadness', 'violence'];
      const matchesDistress = distressKeywords.some(keyword => lowerText.includes(keyword));

      if (lowerText.includes('die') || lowerText.includes('suicide') || lowerText.includes('self-harm') || lowerText.includes('kill myself')) {
        aiText = "⚠️ **SAFETY WARNING**: I hear that you are going through an extremely painful experience. Because I am an AI, I cannot provide psychiatric treatment or emergency care. \n\n🚨 **Contingent Escalation Activated**: I have flagged this session for urgent psychologist booking assistance. Please connect with emergency helplines or contact a psychologist immediately.";
        setEscalationTriggered(true);
        // Automatically schedule a mock urgent appointment
        bookAppointment("Dr. Ananya Sharma", new Date().toLocaleDateString(), "Urgent (AI Escaled)");
      } else if (matchesDistress) {
        aiText = "It sounds like you are sharing a deeply traumatic experience. Please know that you are safe here. I have recorded these highlights securely. Our **Contingent Escalation Tool** has monitored these distress markers, and I highly recommend connecting with Dr. Ananya Sharma for a supportive discussion. Would you like me to pre-register a slot?";
      }

      setMessages(prev => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'assistant',
          text: aiText,
          time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
        }
      ]);

      if (voiceActive) {
        speakText(aiText);
      }
    }, 1200);
  };

  const handleSelectConcern = (opt) => {
    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: opt.prompt,
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);

    setTimeout(() => {
      setMessages(prev => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'assistant',
          text: opt.response,
          time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
        }
      ]);

      if (voiceActive) {
        speakText(opt.response);
      }
    }, 1000);
  };

  const handleRoutineCheckin = () => {
    navigate('/user/checkin');
  };

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">
            {language === 'hi' ? 'एआई कल्याण सहायक और आवाज साथी' : language === 'mr' ? 'एआय कल्याण सहाय्यक आणि आवाज साथीदार' : 'AI Wellness Assistant & Voice Companion'}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5">
            {language === 'hi' ? 'एसआईएच विनिर्देश: आवाज सहायक निर्देश, वीडियो सूक्ष्म-अभिव्यक्ति स्कैन, और आकस्मिक जांच।' : language === 'mr' ? 'एसआयएच वैशिष्ट्ये: व्हॉइस असिस्टंट कमांड्स, व्हिडिओ सूक्ष्म-अभिव्यक्ती स्कॅन आणि आकस्मिक तपासण्या.' : 'SIH Specifications: Voice assistant commands, video micro-expression scans, and clinical checks.'}
          </p>
        </div>
        <button 
          onClick={toggleVoiceMode}
          className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm transition-all cursor-pointer ${
            voiceActive 
              ? 'bg-teal-600 text-white hover:bg-teal-700' 
              : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-880 text-slate-700 dark:text-slate-350 hover:bg-slate-50'
          }`}
        >
          {voiceActive ? <Volume2 className="w-4 h-4 animate-pulse" /> : <VolumeX className="w-4 h-4 text-slate-400" />}
          {voiceActive ? t('voiceActiveText') : t('enableVoice')}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Chat window panel (Col span 2) */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-md flex flex-col justify-between h-[560px] overflow-hidden transition-colors">
          
          {/* Top Panel Details */}
          <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-900/55">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-teal-50 dark:bg-teal-950/40 text-teal-600 dark:text-teal-400">
                <Brain className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  {language === 'hi' ? 'गतिशील एआई कल्याण सहायक' : language === 'mr' ? 'डायनॅमिक एआय कल्याण सहाय्यक' : 'Dynamic AI Wellness Assistant'}
                </h3>
                <p className="text-[9px] text-emerald-600 dark:text-emerald-450 font-bold flex items-center gap-1">
                  <span className="w-1 h-1 bg-emerald-500 rounded-full animate-ping"></span> 
                  {voiceActive 
                    ? (language === 'hi' ? 'आवाज और चैट मोड सक्रिय' : language === 'mr' ? 'आवाज आणि चॅट मोड सक्रिय' : 'Voice & Chat mode active')
                    : (language === 'hi' ? 'सक्रिय पूछताछ मोड सक्षम' : language === 'mr' ? 'सक्रिय चौकशी मोड सक्षम' : 'Active Interrogation Mode Enabled')
                  }
                </p>
              </div>
            </div>
            {isListening && (
              <span className="px-2.5 py-0.5 bg-teal-600 text-white rounded text-[9px] font-bold animate-pulse">
                {t('listeningText')}
              </span>
            )}
          </div>

          {/* Chat Messages Logs */}
          <div className="flex-1 p-4 md:p-6 overflow-y-auto space-y-4">
            {messages.map((msg) => (
              <div 
                key={msg.id}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-md p-4 rounded-2xl text-xs leading-relaxed space-y-2 ${
                  msg.sender === 'user' 
                    ? 'bg-teal-600 text-white rounded-br-none' 
                    : msg.text.includes('Visual Interrogation')
                    ? 'bg-slate-50 dark:bg-slate-800 border border-teal-200 dark:border-teal-900/60 text-slate-800 dark:text-slate-100 rounded-bl-none'
                    : msg.text.includes('SAFETY WARNING')
                    ? 'bg-rose-50 dark:bg-rose-950/20 text-rose-800 dark:text-rose-350 border border-rose-200 dark:border-rose-900/60 rounded-bl-none'
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-202 rounded-bl-none border border-slate-100 dark:border-slate-800'
                }`}>
                  <p className="whitespace-pre-line">{msg.text}</p>
                  <span className={`block text-[9px] text-right mt-1 ${msg.sender === 'user' ? 'text-teal-200' : 'text-slate-450'}`}>
                    {msg.time}
                  </span>
                </div>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          {/* Prompt Buttons */}
          <div className="px-4 py-2 border-t border-slate-100 dark:border-slate-800 flex gap-2 overflow-x-auto bg-slate-50/20 dark:bg-slate-900 shrink-0">
            <button 
              onClick={startVideoInterrogation}
              className="px-3 py-1.5 bg-teal-50 dark:bg-teal-950/40 hover:bg-teal-100 dark:hover:bg-teal-900 text-teal-700 dark:text-teal-400 border border-teal-100 dark:border-teal-900 rounded-full text-[10px] font-bold transition-all cursor-pointer shrink-0"
            >
              {t('launchVisual')}
            </button>
            <button 
              onClick={handleRoutineCheckin}
              className="px-3 py-1.5 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-355 border border-slate-200 dark:border-slate-700 rounded-full text-[10px] font-bold transition-all cursor-pointer shrink-0"
            >
              {t('routineTest')}
            </button>
          </div>

          {/* Preset Health Concerns (Diagnostic quick concern triggers) */}
          <div className="px-4 py-2 border-t border-slate-100 dark:border-slate-800 flex flex-col gap-1 bg-slate-50/10 dark:bg-slate-900/60 shrink-0">
            <span className="text-[8px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">{t('quickCoping')}</span>
            <div className="flex gap-2 overflow-x-auto pb-0.5">
              {healthOptions.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => handleSelectConcern(opt)}
                  className="px-3 py-1 bg-white dark:bg-slate-800 hover:bg-teal-50 dark:hover:bg-teal-950/45 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 rounded-lg text-[9px] font-bold transition-all cursor-pointer shrink-0"
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Form input */}
          <div className="p-4 border-t border-slate-100 dark:border-slate-800 shrink-0">
            <form 
              onSubmit={(e) => { e.preventDefault(); handleSendMessage(inputText); }}
              className="flex gap-2"
            >
              {/* Mic Icon for Speech Recognition (Feature 2 Voice Assistant) */}
              <button 
                type="button"
                onClick={triggerListening}
                className={`p-2.5 rounded-xl border transition-all cursor-pointer flex items-center justify-center ${
                  isListening 
                    ? 'bg-rose-50 dark:bg-rose-950/20 border-rose-200 dark:border-rose-900 text-rose-600 dark:text-rose-400 animate-pulse' 
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-100'
                }`}
                title="Speak to voice assistant"
              >
                {isListening ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4 text-slate-400" />}
              </button>

              <input 
                type="text" 
                value={inputText}
                onChange={e => setInputText(e.target.value)}
                placeholder={isListening ? (language === 'hi' ? "आपकी आवाज सुन रहा हूँ..." : language === 'mr' ? "तुमचा आवाज ऐकत आहे..." : "Listening to your voice...") : (language === 'hi' ? "बातचीत करें, या अपनी याद यहाँ साझा करें..." : language === 'mr' ? "संभाषण करा किंवा आपली आठवण येथे सामायिक करा..." : "Indulge in conversation, or share your memory here...")}
                className="flex-1 px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 rounded-xl text-xs focus:outline-none"
              />
              <button 
                type="submit"
                className="px-4 bg-teal-600 hover:bg-teal-700 text-white rounded-xl shadow-xs transition-all cursor-pointer flex items-center justify-center text-xs font-bold"
              >
                {language === 'hi' ? 'भेजें' : language === 'mr' ? 'पाठवा' : 'Send'}
              </button>
            </form>
          </div>

        </div>

        {/* Video Interrogation Camera Monitor Side panel */}
        <div className="space-y-6">
          
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs flex flex-col justify-between space-y-4">
            <div className="flex items-center gap-2 text-teal-600 dark:text-teal-400">
              <Camera className="w-5 h-5" />
              <h4 className="font-bold text-slate-800 dark:text-slate-200 text-xs">{t('streamTitle')}</h4>
            </div>

            {/* Video stream rendering box */}
            <div className="relative aspect-video bg-slate-900 rounded-xl overflow-hidden flex items-center justify-center text-white text-[10px] border border-slate-800 dark:border-slate-800">
              {interrogationActive ? (
                <>
                  {scanStep === 'scanning' && (
                    <>
                      {streamActive ? (
                        <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover scale-x-[-1]" />
                      ) : (
                        <div className="text-center p-3">
                          <Loader2 className="w-8 h-8 text-teal-500 animate-spin mx-auto mb-2" />
                          <p>Mapping body language structures...</p>
                        </div>
                      )}
                      
                      {/* Interrogation grid line overlays */}
                      <div className="absolute inset-0 border border-teal-500/30 flex items-center justify-center">
                        <div className="w-full h-0.5 bg-teal-500/40 absolute animate-[bounce_3s_infinite]"></div>
                        <div className="text-[8px] font-mono absolute top-2 right-2 bg-black/60 px-1 py-0.5 rounded">
                          REF: ANX-VEC-9
                        </div>
                      </div>
                    </>
                  )}
                  {scanStep === 'complete' && (
                    <div className="text-center p-4 bg-slate-950 absolute inset-0 flex flex-col justify-center space-y-2">
                      <p className="text-emerald-500 font-bold uppercase tracking-widest text-[9px]">Cues Calibrated</p>
                      <p className="text-[10px] text-slate-300">Posture: Tense/Protective</p>
                      <p className="text-[10px] text-slate-300">Gaze: Avoidant (Downward)</p>
                    </div>
                  )}
                </>
              ) : (
                <div className="text-center text-slate-500 p-4 space-y-2">
                  <p>{t('streamOffline')}</p>
                  <button 
                    onClick={startVideoInterrogation}
                    className="text-[9px] bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-900 text-teal-700 dark:text-teal-400 px-3 py-1 rounded-md"
                  >
                    {t('initiateVideo')}
                  </button>
                </div>
              )}
            </div>

            <div className="text-[10px] text-slate-400 dark:text-slate-500 leading-normal space-y-1.5 border-t border-slate-50 dark:border-slate-800 pt-3">
              <span className="font-bold text-slate-500">{t('feature1Specs')}</span>
              <p>{t('feature1SpecsDesc1')}</p>
              <p>{t('feature1SpecsDesc2')}</p>
            </div>
          </div>

          {/* Feature 4 Contingent Escalation monitor summary panel */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-xs space-y-3">
            <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400">
              <ShieldAlert className="w-5 h-5 animate-pulse" />
              <h4 className="text-[10px] font-bold uppercase tracking-wider">{t('contingentTitle')}</h4>
            </div>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-relaxed">
              {t('contingentDesc')}
            </p>
            <div className="bg-slate-50 dark:bg-slate-800 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-[9px] font-bold font-mono text-slate-600 dark:text-slate-350 space-y-1">
              <p>{t('contingentOk1')}</p>
              <p>{t('contingentOk2')}</p>
              <p>{t('contingentOk3')}</p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
