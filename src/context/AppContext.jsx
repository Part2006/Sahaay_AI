import React, { createContext, useState, useEffect } from 'react';

export const AppContext = createContext();

const initialCheckins = [
  { day: 1, date: 'Aug 20', mood: 7, stress: 3, sleep: 8, functioning: 8, risk: 'Low', riskValue: 15, journal: 'Feeling okay today. Just normal routine.' },
  { day: 2, date: 'Aug 21', mood: 7, stress: 4, sleep: 7, functioning: 8, risk: 'Low', riskValue: 20, journal: 'Work was a bit busy. Slept decently.' },
  { day: 3, date: 'Aug 22', mood: 6, stress: 5, sleep: 6, functioning: 7, risk: 'Low', riskValue: 28, journal: 'A little tired. Felt slightly anxious in the afternoon.' },
  { day: 4, date: 'Aug 23', mood: 5, stress: 6, sleep: 5, functioning: 5, risk: 'Moderate', riskValue: 48, journal: 'Tension is building. Difficult to concentrate on tasks.' },
  { day: 5, date: 'Aug 24', mood: 5, stress: 7, sleep: 5, functioning: 5, risk: 'Moderate', riskValue: 58, journal: 'Had trouble falling asleep. Constant thoughts about the incident.' },
  { day: 6, date: 'Aug 25', mood: 4, stress: 8, sleep: 4, functioning: 4, risk: 'Needs Review', riskValue: 72, journal: 'Very stressed today. Felt overwhelmed and isolated.' },
  { day: 7, date: 'Aug 26', mood: 4, stress: 8, sleep: 3, functioning: 3, risk: 'Needs Review', riskValue: 78, journal: 'Hardly slept at all. Constant dread. Hard to manage daily tasks.' }
];

const initialCases = [
  { id: 'VT-1042', name: 'Anonymous Case 1042', age: 28, gender: 'Female', risk: 'Needs Review', riskValue: 78, trend: 'Increasing', lastCheckin: 'Today', status: 'Pending', assignedDoctor: 'Dr. Ananya Sharma', notes: [] },
  { id: 'VT-1037', name: 'Anonymous Case 1037', age: 34, gender: 'Male', risk: 'Moderate', riskValue: 45, trend: 'Stable', lastCheckin: 'Yesterday', status: 'Monitoring', assignedDoctor: 'Dr. Rahul Mehta', notes: ['User showed improvement after baseline grounding exercise.'] },
  { id: 'VT-1021', name: 'Anonymous Case 1021', age: 22, gender: 'Female', risk: 'Low', riskValue: 12, trend: 'Improving', lastCheckin: 'Today', status: 'Stable', assignedDoctor: 'Dr. Ananya Sharma', notes: ['Stable baseline. Encouraged to continue wellness journaling.'] }
];

const initialProfessionals = [
  { id: 'doc-1', name: 'Dr. Ananya Sharma', qualification: 'M.D. Psychiatry', specialization: 'Trauma & Atrocity Survivor Support', availability: 'Available Today', languages: ['Hindi', 'English', 'Punjabi'], rating: 4.9 },
  { id: 'doc-2', name: 'Dr. Rahul Mehta', qualification: 'Ph.D. Clinical Psychology', specialization: 'Cognitive Behavioral Therapy (CBT)', availability: 'Available Tomorrow', languages: ['Hindi', 'English', 'Gujarati'], rating: 4.8 },
  { id: 'doc-3', name: 'Dr. Sarah D\'Souza', qualification: 'M.Phil Psychiatric Social Work', specialization: 'Crisis Intervention & Advocacy', availability: 'Available Today', languages: ['English', 'Konkani', 'Marathi'], rating: 4.7 }
];

const initialAppointments = [
  { id: 'apt-101', patientId: 'VT-1042', patientName: 'VT-1042', doctorName: 'Dr. Ananya Sharma', date: '2026-08-27', time: '10:00 AM', status: 'Scheduled', meetingId: 'meet-101' },
  { id: 'apt-102', patientId: 'VT-1037', patientName: 'VT-1037', doctorName: 'Dr. Rahul Mehta', date: '2026-08-28', time: '02:30 PM', status: 'Scheduled', meetingId: 'meet-102' }
];

const initialNotifications = [
  { id: 'notif-1', message: 'Daily wellness check-in is pending. Complete it to track your wellness trends.', time: '1 hour ago', read: false },
  { id: 'notif-2', message: 'Your video consultation with Dr. Ananya Sharma starts in 30 minutes.', time: '30 mins ago', read: false }
];

const translations = {
  en: {
    welcome: "Good morning",
    tagline: "Because ‘I’m fine’ isn’t always fine.",
    landingDesc: "An AI-assisted mental wellness monitoring platform that identifies changing distress patterns and helps connect individuals with appropriate human support.",
    getStarted: "Get Started",
    exploreDemo: "Explore Demo Portal",
    disclaimer: "Important: Sahaay is an AI-assisted wellness monitoring prototype. It does not provide medical diagnoses, treatment, or psychiatric care.",
    riskEstimate: "AI-Assisted Distress-Risk Estimate",
    needsReview: "Needs Review",
    moderate: "Moderate Risk",
    low: "Low Risk",
    completeCheckin: "Complete Today's Check-in",
    viewJourney: "View My Journey",
    dashboard: "Dashboard",
    checkin: "Daily Check-in",
    faceScan: "Face Scan Check",
    assistant: "Wellness Assistant",
    journey: "Wellness Journey",
    record: "My Wellness Record",
    findDoc: "Find Professional",
    appointments: "My Appointments",
    privacy: "Privacy & Safety",
    settings: "Settings",
    logout: "Logout",
    
    // Onboarding / Landing
    landingTitle1: "Because ‘I’m fine’",
    landingTitle2: "isn’t always fine.",
    coreUsp: "Core USP",
    uspText: "Don't just measure how someone feels today — understand how their wellbeing is changing over time.",
    dynamicMonitoring: "Dynamic Monitoring",
    dynamicMonitoringDesc: "Track longitudinal wellness check-ins, sleep levels, sleep habits, and emotional-state signals over time.",
    aiInsights: "AI-Assisted Insights",
    aiInsightsDesc: "Detect potentially concerning indicators and escalating risk cycles early through secure trend assessments.",
    privacyFirst: "Privacy First",
    privacyFirstDesc: "Consent-driven storage using secure record identifiers. All medical diagnoses remain exclusively with human professionals.",
    disclaimerText: "Important Medical Notice: Sahaay is not a diagnostic tool and does not replace qualified psychiatrists, psychologists, doctors, or emergency care services.",

    // Consent
    consentTitle: "Your privacy comes first.",
    consentDesc: "Before entering the platform, we want to ensure you understand how Sahaay safeguards your data. We operate under a strict trauma-informed framework that prioritizes security and patient agency.",
    consentCard1: "Consent-Based Data Collection",
    consentCard1Desc: "We only gather indicators you explicitly share. You can customize, download, or revoke your data at any time in settings.",
    consentCard2: "Data Minimization & Anonymity",
    consentCard2Desc: "Personal identifier records are decoupled from wellness history. Professionals access records using anonymous case IDs like VT-1042.",
    consentCard3: "Human-in-the-Loop Oversight",
    consentCard3Desc: "Sahaay’s AI-assisted distress scoring acts solely as an early indicator. All psychiatric diagnostics and intervention decisions are made by human clinical professionals.",
    consentCheckbox: "I understand how my information may be used, and that the platform is a monitoring assistance tool rather than a psychiatric diagnostics facility.",
    agreeContinue: "Agree & Continue",

    // Role Selection
    roleTitle: "Select Simulation Role",
    roleDesc: "Choose your role to explore the interactive features. You can change your selection at any time using the header dropdown.",
    roleInd: "Individual",
    roleIndDesc: "Complete daily wellness surveys, run micro-expression scans, track wellness scores, talk to the AI Voice companion, and manage wellness records.",
    roleProf: "Consultant",
    roleProfDesc: "Monitor caseload logs, coordinate clinical responses, edit therapist files, and manage consultations via interactive sessions.",
    roleAdmin: "Executive",
    roleAdminDesc: "Oversee system audit records, configure distress threshold limits, route alert protocols, and audit logs.",
    roleRights: "Basic Rights Info Provider",
    roleRightsDesc: "Publish victim protection schemes, view compensation scales under the SC/ST Act, and review legal support guidelines.",
    launchWorkspace: "Launch Workspace",

    // Individual Dashboard
    wellnessGreeting: "Let's check in on your emotional wellness path today.",
    distressRiskEst: "Dynamic Distress Estimate",
    riskExplainText: "Based on your sleep, stress, and mood patterns over the past week, our local algorithm has estimated your current distress risk as",
    supportEscalationBtn: "Request Support Escalation",
    moodScore: "Mood Score",
    stressScore: "Stress Score",
    sleepScore: "Sleep Score",
    functioningScore: "Daily Functioning",
    sevenDayTrend: "7-Day Wellness Trend",
    sevenDaySub: "Summary of emotional state variables.",
    aiInsightTitle: "AI-Assisted Insight",
    aiInsightText: "Your recent check-ins indicate an increasing stress pattern compared with your previous entries.",
    aiInsightSub: "Our pattern algorithm analyzed a sleep decrease of 20% and stress increase of 35% over the past week.",
    upcomingSupport: "Upcoming Support Contact",
    manageApt: "Manage Appointments",
    noApts: "No appointments booked.",
    findDoctorBtn: "Find a Doctor",
    quickFaceScanBtn: "Quick Face Scan",
    
    // Wellness Assistant Multi-language translations
    // Checkin Questions English
    backToDashboard: "Back to Dashboard",
    back: "Back",
    step: "Step",
    of: "of",
    previous: "Previous",
    nextQuestion: "Next Question",
    submitCheckinBtn: "Submit Check-in",
    qMood: "How are you feeling today?",
    qMoodOpt1: "Very Low",
    qMoodOpt2: "Stressed",
    qMoodOpt3: "Okay",
    qMoodOpt4: "Good",
    qMoodOpt5: "Very Good",
    qStress: "Rate your stress level.",
    qStressRelaxed: "Relaxed",
    qStressSevere: "Severe",
    qStressCurrent: "Current",
    qSleep: "How was your sleep last night?",
    qSleepOpt1: "Very Poor",
    qSleepOpt2: "Poor",
    qSleepOpt3: "Fair",
    qSleepOpt4: "Good",
    qSleepOpt5: "Very Good",
    qFunctioning: "How difficult was it to manage your usual activities?",
    qFuncOpt1: "Not Difficult",
    qFuncOpt2: "Slightly Difficult",
    qFuncOpt3: "Moderately Difficult",
    qFuncOpt4: "Very Difficult",
    qJournal: "Would you like to share anything?",
    qJournalOptional: "(Optional)",
    qJournalPlaceholder: "Feel free to express how you feel, or document any distress events. This journal is private and securely encrypted...",

    // AI Analysis English
    stepRetrieving: "Retrieving daily wellness indicators...",
    stepAnalyzing: "Analyzing micro-expression cues...",
    stepRunningTrend: "Running trend detection algorithms...",
    stepExecuting: "Executing Sahaay distress prediction v0.1...",
    stepFinalizing: "Finalizing contingency escalation safety limits...",
    calcDistressRisk: "Calculating Distress Risk Coefficient",
    aiDistressComplete: "AI Distress Estimation complete",
    aiAssistedReportTitle: "AI-Assisted Estimation Report",
    calcDistressRiskLabel: "Calculated Distress Risk",
    aiTrendIndicator: "AI Trend Indicator",
    elevatedTrend: "↑ Elevated Distress Trend",
    unstableTrend: "→ Unstable Stress Level",
    lowRiskBaseline: "↓ Low Risk baseline",
    contingentActivated: "Feature 4: Contingent Escalation Activated",
    contingentAlertDesc: "Because your calculated risk score reached {score}%, the contingent tool has automatically routed an anonymous warning to platform executives and successfully pre-scheduled a priority appointment with Dr. Ananya Sharma (Clinical Psychologist).",
    wellnessRecordUpdated: "Wellness Record Updated",
    dataLoggedDesc: "All data is securely logged in your secure record file.",
    returnToDashboard: "Return to Dashboard",
    viewSecureRecord: "View Secure Records",
    scheduled: "Scheduled",
    riskText: "Risk",
    talkToAssistantBtn: "Talk to Wellness Assistant",

    // Face Scan English
    faceScanTitle: "Facial Expression / Emotional-State Estimation",
    faceScanHeader: "Expression Reference Scan",
    faceScanDesc: "Scan your facial expressions to establish a reference point for your current daily check-in.",
    cameraRequired: "Camera access is required for real-time estimation.",
    processedLocally: "Images are processed locally and never uploaded.",
    startScanBtn: "Enable Camera & Start Scan",
    analyzingExpressions: "Analyzing Facial Vector Map...",
    scanProgressLabel: "Progress",
    scanComplete: "Estimation Complete",
    calculatedState: "Neutral / Mild Negative Indicators",
    estimatedStateDesc: "Estimated Current Emotional State: Neutral / Mild Negative",
    scanDisclaimer1: "This analysis registers facial shape configurations (micro-expressions) to estimate current state. It is not an emotional confirmation or a medical diagnostic.",
    scanDisclaimer2: "Non-Diagnostic Disclaimer:",
    scanDisclaimer3: "This result is an AI-generated estimate based on facial expressions and should not be interpreted as a medical diagnosis.",
    continueToCheckin: "Continue to Wellness Check-in",
    retakeScan: "Retake Scan",
    webcamSimulated: "Web camera simulation initialized...",
    captureFrameBtn: "Capture Frame & Scan",
    exprHappy: "Happy",
    exprNeutral: "Neutral",
    exprSad: "Sad",
    exprFear: "Fear",
    exprAngry: "Angry",

    // Wellness Journey English
    myWellnessJourney: "My Wellness Journey",
    visualizeLongitudinal: "Visualize your longitudinal emotional-state history and trend alerts.",
    requestFollowupBtn: "Request Professional Follow-up",
    longitudinalProgression: "Longitudinal Wellness Progression",
    caseloadBaseline: "Caseload Baseline",
    trendDetected: "Trend Detected",
    trendDetectedDesc: "Your distress-related indicators have gradually increased over the last two weeks. (Sleep levels dropped by 45%, Stress values increased by 60%).",
    allIndicators: "All Indicators",
    moodTrend: "Mood Trend",
    stressTrend: "Stress Trend",
    sleepTrend: "Sleep Trend",
    riskTrend: "Risk Trend",
    graphsDisplayDesc: "Graphs display historical entries scaled to common axis limits (0-10 variables, or 0-100% composite risk indices). Changes are evaluated longitudinally using a customized scoring baseline.",
    week: "Week",
    followupRequestedToast: "Professional follow-up requested. A clinical coordinator will contact you.",

    // Secure Record English
    secureRecordTitle: "Patient Secure Record & QR",
    secureRecordDesc: "SIH Specification: Encrypted record containing medical history, past traumatic experiences highlights, and treatments.",
    authMedicalHistory: "Authorized Medical History & Trauma Log",
    lockVisuals: "Lock Visuals",
    simulateUnlock: "Simulate Unlock",
    pastHighlights: "Significant Past Experiences Highlights",
    incidentSummary: "📌 Incident Summary Details:",
    incidentSummaryDesc: "Subject registers severe stress following an atrocity event reported in mid-2025. Expresses persistent hyper-vigilance, avoidant posturing, and sleep fragmentation patterns. High trigger levels when discussing similar social environments.",
    treatmentPrescriptions: "Treatment & Therapy Prescriptions",
    clinicalInterventions: "💊 Clinical Interventions:",
    intervention1: "Grounding routines recommended (5-4-3-2-1 technique).",
    intervention2: "Progressive Muscle Relaxation (PMR) during fragments of sleep deprivation.",
    intervention3: "Scheduled weekly trauma-informed cognitive-behavioral follow-ups with Dr. Ananya Sharma.",
    medicalFilesEncrypted: "Medical History Files Encrypted",
    recordsDecoupledDesc: "Personal records are decoupled. Use the QR code card on the right to authorize a validated clinical consultant view or click \"Simulate Unlock\" to test in preview mode.",
    identifierBaseline: "Identifier Baseline",
    uniqueTokenId: "Unique Token ID",
    recordKeyAlias: "Record Key Alias",
    consultationQrCard: "Consultation QR Card",
    generateLookupDesc: "Generate an authorized single-use QR lookup key containing your medical history details.",
    lockingDetails: "Locking record details...",
    noQrActive: "No authorization QR active",
    createSecureToken: "Create Secure Token",
    downloadQrCard: "Download Secure QR Card",
    generateAuthQr: "Generate Authorized QR",
    securityNoticeDesc: "Security notice: Medical history highlights are decoupled and encrypted using public-key cryptography. It is decrypted on-screen only when scanned by clinicians using active authorized credentials.",
    qrAuthSuccessToast: "Encrypted authorization QR generated successfully.",
    fieldsLockedToast: "Record fields locked.",
    fieldsUnlockedToast: "Record fields unlocked via simulator token.",

    // Core Features English
    dynamicDistressScoring: "Dynamic Distress Scoring",
    dynamicDistressScoringDesc: "Continuously evaluates and tracks the victim's psychological well-being to identify changes in distress levels.",
    multiLevelMonitoring: "Multi-Level Monitoring",
    multiLevelMonitoringDesc: "Provides district, state, and national-level dashboards to monitor vulnerable and high-risk cases.",
    autoCasePrioritisation: "Automated Case Prioritisation",
    autoCasePrioritisationDesc: "Identifies high-risk cases and prioritizes them for timely intervention and support.",
    multilingualConversationalAi: "Multilingual Conversational AI",
    multilingualConversationalAiDesc: "Enables accessible and continuous interaction with victims in multiple languages for effective monitoring and support.",

    // Medical History Deletion English
    historyDeletedToast: "Medical history and trauma logs have been permanently deleted.",
    checkinPendingTitle: "Wellness Check-in Required",
    checkinPendingDesc: "Please complete today's wellness check-in to calculate your distress risk percentage and wellness scores.",
    startCheckinBtn: "Start Daily Check-in",
    lockedText: "Locked",
    checkinRequiredText: "Check-in Required",
    calcAfterCheckin: "Calculated after check-in", 
    dossierPurgedToast: "Consolidated activity and welfare dossier has been completely purged.",
    dossierTitle: "Consolidated Activity & Welfare Dossier",
    dossierDesc: "A complete record of your activity history on the platform, including clinical medical files, daily check-in histories, consultations list, and AI chat companion logs.",
    clinicalHeader: "Clinical Records & Treatment Plans",
    checkinsHeader: "Daily Wellness Check-in History",
    apptsHeader: "Consultation Appointments Log",
    chatLogsHeader: "AI Chat Companion Logs",
    purgeAllDossierBtn: "Purge Complete Activity Dossier",
    dossierPurgedNotice: "Dossier purged by user",
    emptyList: "No records found.",
    dayText: "Day",
    purgedHistoryNotice: "No medical history active / records purged by user",
    deleteHistoryBtn: "Purge & Delete Medical History",
    historyPurgedClinician: "No medical history available (Purged by user)",

    launchVisual: "🎥 Launch Visual Interrogation",
    routineTest: "📋 Routine Wellness Test",
    quickCoping: "Quick Coping Concerns",
    enableVoice: "Enable Voice Mode",
    voiceActiveText: "Voice Companion: Active",
    listeningText: "🎙️ Listening...",
    streamTitle: "Video Interrogation Stream",
    streamOffline: "Interrogation stream is currently offline.",
    initiateVideo: "Initiate Video Check",
    contingentTitle: "Contingent Escalation Monitor",
    contingentDesc: "This background listener scans visual indicators (gaze, micro-expressions) and conversational logs (distress, traumatic memory markers). If scores cross safe boundaries:",
    contingentOk1: "• Alert routed to System Executives: OK",
    contingentOk2: "• Connect Doctor Schedule interface: OK",
    contingentOk3: "• Status: Monitoring Active",
    feature1Specs: "Feature 1 specs:",
    feature1SpecsDesc1: "• Scans micro-expressions (mouth ticks, head rotation).",
    feature1SpecsDesc2: "• Monitors physical posture patterns and shoulder alignment cues.",
    
    // Preset Concerns
    labelTrauma: "💔 Trauma & Distress Support",
    promptTrauma: "I am struggling with memories of a recent traumatic event and feeling distressed.",
    responseTrauma: "Dealing with traumatic memories is incredibly difficult. Please know you are safe here. I have securely logged these highlights in your Secure Record. Our Contingent Escalation Tool suggests booking an appointment with a professional like Dr. Ananya Sharma for guided coping strategies.",
    
    labelAnxiety: "🧘 Anxiety & Panic Attacks",
    promptAnxiety: "I feel sudden anxiety, my chest is tight, and my heart is beating fast. What should I do?",
    responseAnxiety: "Let's focus on grounding right now. Try the 4-7-8 breathing technique: inhale for 4 seconds, hold for 7 seconds, and exhale slowly for 8 seconds. Focus on 5 things you can see and 4 things you can touch. If these attacks recur, a professional assessment will help.",
    
    labelSleep: "😴 Severe Sleep Deprivation",
    promptSleep: "I haven't slept well for several nights and feel completely exhausted and restless.",
    responseSleep: "Sleep issues significantly impact emotional regulation. Try to wind down without screens for 1 hour before bed, keep your sleeping environment dark and quiet, and practice deep breathing. Let's make sure we track this in your Daily Check-ins.",
    
    labelBurnout: "⚡ Physical Burnout & Tension",
    promptBurnout: "I feel physical fatigue, muscle tightness in my shoulders, and constant headaches from worry.",
    responseBurnout: "Mental stress often manifests physically as shoulder tension and exhaustion. Our expression and body language interrogation scanner checks for protective posturing. Try progressive muscle relaxation, stay hydrated, and take short breaks from high-stress tasks."
  },
  hi: {
    welcome: "शुभ प्रभात",
    tagline: "क्योंकि 'मैं ठीक हूँ' हमेशा ठीक नहीं होता।",
    landingDesc: "एक एआई-सहायता प्राप्त मानसिक स्वास्थ्य निगरानी मंच जो बदलते तनाव पैटर्न की पहचान करता है और व्यक्तियों को उचित मानवीय सहायता से जोड़ने में मदद करता है।",
    getStarted: "शुरू करें",
    exploreDemo: "डेमो पोर्टल देखें",
    disclaimer: "महत्वपूर्ण: सहाय एक एआई-सहायता प्राप्त कल्याण निगरानी प्रोटोटाइप है। यह चिकित्सा निदान, उपचार या मनोरोग देखभाल प्रदान नहीं करता है।",
    riskEstimate: "एआई-सहायता प्राप्त संकट-जोखिम अनुमान",
    needsReview: "समीक्षा की आवश्यकता है",
    moderate: "मध्यम जोखिम",
    low: "कम जोखिम",
    completeCheckin: "आज का चेक-इन पूरा करें",
    viewJourney: "मेरी यात्रा देखें",
    dashboard: "डैशबोर्ड",
    checkin: "दैनिक चेक-इन",
    faceScan: "चेहरा स्कैन",
    assistant: "कल्याण सहायक",
    journey: "कल्याण यात्रा",
    record: "मेरा कल्याण रिकॉर्ड",
    findDoc: "पेशेवर खोजें",
    appointments: "मेरी नियुक्तियां",
    privacy: "गोपनीयता और सुरक्षा",
    settings: "सेटिंग्स",
    logout: "लॉगआउट",
    
    // Onboarding / Landing
    landingTitle1: "क्योंकि 'मैं ठीक हूँ'",
    landingTitle2: "हमेशा ठीक नहीं होता।",
    coreUsp: "मुख्य यूएसपी",
    uspText: "केवल यह न मापें कि कोई आज कैसा महसूस कर रहा है — समझें कि समय के साथ उनका कल्याण कैसे बदल रहा है।",
    dynamicMonitoring: "गतिशील निगरानी",
    dynamicMonitoringDesc: "समय के साथ कल्याण चेक-इन, नींद के स्तर, नींद की आदतों और भावनात्मक स्थिति के संकेतों को ट्रैक करें।",
    aiInsights: "एआई-सहायता प्राप्त अंतर्दृष्टि",
    aiInsightsDesc: "सुरक्षित रुझान आकलनों के माध्यम से संभावित चिंताजनक संकेतों और बढ़ते जोखिम चक्रों का जल्दी पता लगाएं।",
    privacyFirst: "गोपनीयता पहले",
    privacyFirstDesc: "सुरक्षित रिकॉर्ड पहचानकर्ताओं का उपयोग करके सहमति-संचालित भंडारण। सभी चिकित्सा निदान विशेष रूप से मानव पेशेवरों के पास रहते हैं।",
    disclaimerText: "महत्वपूर्ण चिकित्सा सूचना: सहाय एक नैदानिक उपकरण नहीं है और योग्य मनोरोगियों, मनोवैज्ञानिकों, डॉक्टरों या आपातकालीन देखभाल सेवाओं की जगह नहीं लेता है।",

    // Consent
    consentTitle: "आपकी गोपनीयता पहले आती है।",
    consentDesc: "प्लेटफ़ॉर्म में प्रवेश करने से पहले, हम यह सुनिश्चित करना चाहते हैं कि आप समझें कि सहाय आपके डेटा की सुरक्षा कैसे करता है। हम एक सख्त आघात-सूचित ढांचे के तहत काम करते हैं जो सुरक्षा और रोगी की एजेंसी को प्राथमिकता देता है।",
    consentCard1: "सहमति-आधारित डेटा संग्रह",
    consentCard1Desc: "हम केवल वही संकेतक एकत्र करते हैं जिन्हें आप स्पष्ट रूप से साझा करते हैं। आप सेटिंग्स में किसी भी समय अपने डेटा को अनुकूलित, डाउनलोड या रद्द कर सकते हैं।",
    consentCard2: "डेटा न्यूनतमकरण और गुमनामी",
    consentCard2Desc: "व्यक्तिगत पहचानकर्ता रिकॉर्ड कल्याण इतिहास से अलग किए जाते हैं। पेशेवर VT-1042 जैसे अज्ञात केस आईडी का उपयोग करके रिकॉर्ड तक पहुंचते हैं।",
    consentCard3: "मानव-इन-द-लूप निरीक्षण",
    consentCard3Desc: "सहाय का एआई-सहायता प्राप्त संकट स्कोरिंग विशेष रूप से एक प्रारंभिक संकेतक के रूप में कार्य करता है। सभी मनोरोग निदान और हस्तक्षेप निर्णय मानव नैदानिक पेशेवरों द्वारा किए जाते हैं।",
    consentCheckbox: "मैं समझता/समझती हूं कि मेरी जानकारी का उपयोग कैसे किया जा सकता है, और यह प्लेटफ़ॉर्म एक मनोरोग निदान सुविधा के बजाय एक निगरानी सहायता उपकरण है।",
    agreeContinue: "सहमत और जारी रखें",

    // Role Selection
    roleTitle: "सिमुलेशन भूमिका चुनें",
    roleDesc: "इंटरैक्टिव सुविधाओं का पता लगाने के लिए अपनी भूमिका चुनें। आप हेडर ड्रॉपडाउन का उपयोग करके किसी भी समय अपना चयन बदल सकते हैं।",
    roleInd: "व्यक्तिगत",
    roleIndDesc: "दैनिक कल्याण सर्वेक्षण पूरा करें, सूक्ष्म-अभिव्यक्ति स्कैन चलाएं, कल्याण स्कोर ट्रैक करें और कल्याण रिकॉर्ड प्रबंधित करें।",
    roleProf: "सलाहकार",
    roleProfDesc: "केस लॉग की निगरानी करें, नैदानिक प्रतिक्रियाओं का समन्वय करें, चिकित्सक फ़ाइलों को संपादित करें और परामर्श सत्र प्रबंधित करें।",
    roleAdmin: "कार्यकारी अधिकारी",
    roleAdminDesc: "सिस्टम ऑडिट रिकॉर्ड की निगरानी करें, संकट सीमा सीमाएं कॉन्फ़गिरे करें और अलर्ट प्रोटोकॉल प्रबंधित करें।",
    roleRights: "मूलभूत अधिकार सूचना प्रदाता",
    roleRightsDesc: "पीड़ित सुरक्षा योजनाओं को प्रकाशित करें, मुआवजा पैमानों को देखें और कानूनी सहायता दिशानिर्देशों की समीक्षा करें।",
    launchWorkspace: "वर्कस्पेस शुरू करें",

    // Individual Dashboard
    wellnessGreeting: "आइए आज आपके भावनात्मक स्वास्थ्य की जांच करें।",
    distressRiskEst: "गतिशील तनाव अनुमान",
    riskExplainText: "पिछले सप्ताह में आपकी नींद, तनाव और मूड के पैटर्न के आधार पर, हमारे स्थानीय एल्गोरिदम ने आपके वर्तमान संकट जोखिम का अनुमान लगाया है",
    supportEscalationBtn: "सहायता वृद्धि का अनुरोध करें",
    moodScore: "मूड स्कोर",
    stressScore: "तनाव स्कोर",
    sleepScore: "नींद स्कोर",
    functioningScore: "दैनिक कामकाज",
    sevenDayTrend: "7-दिवसीय कल्याण रुझान",
    sevenDaySub: "भावनात्मक स्थिति चर का सारांश।",
    aiInsightTitle: "एआई-सहायता प्राप्त अंतर्दृष्टि",
    aiInsightText: "आपके हालिया चेक-इन आपके पिछले प्रविष्टियों की तुलना में तनाव के बढ़ते पैटर्न को दर्शाते हैं।",
    aiInsightSub: "हमारे पैटर्न एल्गोरिदम ने पिछले सप्ताह में नींद में 20% की कमी और तनाव में 35% की वृद्धि का विश्लेषण किया।",
    upcomingSupport: "आगामी सहायता संपर्क",
    manageApt: "नियुक्तियां प्रबंधित करें",
    noApts: "कोई नियुक्ति बुक नहीं की गई है।",
    findDoctorBtn: "डॉक्टर खोजें",
    quickFaceScanBtn: "चेहरा स्कैन",
    
    // Wellness Assistant Multi-language translations
    // Checkin Questions Hindi
    backToDashboard: "डैशबोर्ड पर वापस जाएं",
    back: "पीछे",
    step: "चरण",
    of: "का",
    previous: "पिछला",
    nextQuestion: "अगला प्रश्न",
    submitCheckinBtn: "चेक-इन सबमिट करें",
    qMood: "आज आप कैसा महसूस कर रहे हैं?",
    qMoodOpt1: "बहुत कम",
    qMoodOpt2: "तनावग्रस्त",
    qMoodOpt3: "ठीक",
    qMoodOpt4: "अच्छा",
    qMoodOpt5: "बहुत अच्छा",
    qStress: "अपने तनाव के स्तर को रेट करें।",
    qStressRelaxed: "शांत",
    qStressSevere: "गंभीर",
    qStressCurrent: "वर्तमान",
    qSleep: "कल रात आपकी नींद कैसी थी?",
    qSleepOpt1: "बहुत खराब",
    qSleepOpt2: "खराब",
    qSleepOpt3: "सामान्य",
    qSleepOpt4: "अच्छा",
    qSleepOpt5: "बहुत अच्छा",
    qFunctioning: "अपनी सामान्य गतिविधियों को प्रबंधित करना कितना कठिन था?",
    qFuncOpt1: "कठिन नहीं",
    qFuncOpt2: "थोड़ा कठिन",
    qFuncOpt3: "मध्यम कठिन",
    qFuncOpt4: "बहुत कठिन",
    qJournal: "क्या आप कुछ साझा करना चाहेंगे?",
    qJournalOptional: "(वैकल्पिक)",
    qJournalPlaceholder: "आप कैसा महसूस कर रहे हैं, इसे व्यक्त करने या किसी भी संकट की घटनाओं को दर्ज करने के लिए स्वतंत्र महसूस करें। यह जर्नल निजी और सुरक्षित रूप से एन्क्रिप्टेड है...",

    // AI Analysis Hindi
    stepRetrieving: "दैनिक कल्याण संकेतकों को पुनः प्राप्त किया जा रहा है...",
    stepAnalyzing: "सूक्ष्म-अभिव्यक्ति संकेतों का विश्लेषण किया जा रहा है...",
    stepRunningTrend: "रुझान पहचान एल्गोरिदम चलाया जा रहा है...",
    stepExecuting: "सहाय संकट भविष्यवाणी v0.1 निष्पादित किया जा रहा है...",
    stepFinalizing: "आकस्मिक वृद्धि सुरक्षा सीमाओं को अंतिम रूप दिया जा रहा है...",
    calcDistressRisk: "संकट जोखिम गुणांक की गणना की जा रही है",
    aiDistressComplete: "एआई संकट अनुमान पूर्ण",
    aiAssistedReportTitle: "एआई-सहायता प्राप्त अनुमान रिपोर्ट",
    calcDistressRiskLabel: "परिकलित संकट जोखिम",
    aiTrendIndicator: "एआई रुझान संकेतक",
    elevatedTrend: "↑ बढ़ा हुआ संकट रुझान",
    unstableTrend: "→ अस्थिर तनाव स्तर",
    lowRiskBaseline: "↓ कम जोखिम बेसलाइन",
    contingentActivated: "विशेषता 4: आकस्मिक वृद्धि सक्रिय",
    contingentAlertDesc: "चूंकि आपका गणना किया गया जोखिम स्कोर {score}% तक पहुंच गया है, इसलिए आकस्मिक उपकरण ने स्वचालित रूप से मंच के अधिकारियों को एक अज्ञात चेतावनी भेज दी है और डॉ. अनन्या शर्मा (नैदानिक मनोवैज्ञानिक) के साथ एक प्राथमिकता नियुक्ति पूर्व-निर्धारित की है।",
    wellnessRecordUpdated: "कल्याण रिकॉर्ड अपडेट किया गया",
    dataLoggedDesc: "सभी डेटा आपके सुरक्षित रिकॉर्ड फ़ाइल में सुरक्षित रूप से लॉग किए गए हैं।",
    returnToDashboard: "डैशबोर्ड पर लौटें",
    viewSecureRecord: "सुरक्षित रिकॉर्ड देखें",
    scheduled: "अनुसूचित",
    riskText: "जोखिम",
    talkToAssistantBtn: "कल्याण सहायक से बात करें",

    // Face Scan Hindi
    faceScanTitle: "चेहरे की अभिव्यक्ति / भावनात्मक स्थिति का अनुमान",
    faceScanHeader: "अभिव्यक्ति संदर्भ स्कैन",
    faceScanDesc: "अपने वर्तमान दैनिक चेक-इन के लिए एक संदर्भ बिंदु स्थापित करने के लिए अपने चेहरे के भावों को स्कैन करें।",
    cameraRequired: "वास्तविक समय के अनुमान के लिए कैमरा एक्सेस आवश्यक है।",
    processedLocally: "छवियों को स्थानीय रूप से संसाधित किया जाता है और कभी अपलोड नहीं किया जाता है।",
    startScanBtn: "कैमरा सक्षम करें और स्कैन शुरू करें",
    analyzingExpressions: "चेहरे के वेक्टर मानचित्र का विश्लेषण किया जा रहा है...",
    scanProgressLabel: "प्रगति",
    scanComplete: "अनुमान पूर्ण",
    calculatedState: "तटस्थ / हल्के नकारात्मक संकेतक",
    estimatedStateDesc: "अनुमानित वर्तमान भावनात्मक स्थिति: तटस्थ / हल्का नकारात्मक",
    scanDisclaimer1: "यह विश्लेषण वर्तमान स्थिति का अनुमान लगाने के लिए चेहरे के आकार के विन्यास (सूक्ष्म-अभिव्यक्तियों) को पंजीकृत करता है। यह एक भावनात्मक पुष्टि या एक चिकित्सा निदान नहीं है।",
    scanDisclaimer2: "गैर-नैदानिक अस्वीकरण:",
    scanDisclaimer3: "यह परिणाम चेहरे के भावों पर आधारित एक एआई-जनरेटेड अनुमान है और इसे चिकित्सा निदान के रूप में नहीं समझा जाना चाहिए।",
    continueToCheckin: "कल्याण चेक-इन पर जारी रखें",
    retakeScan: "स्कैन फिर से लें",
    webcamSimulated: "वेब कैमरा सिमुलेशन शुरू किया गया...",
    captureFrameBtn: "फ़्रेम कैप्चर करें और स्कैन करें",
    exprHappy: "प्रसन्न",
    exprNeutral: "तटस्थ",
    exprSad: "उदास",
    exprFear: "भय",
    exprAngry: "गुस्सा",

    // Wellness Journey Hindi
    myWellnessJourney: "मेरी कल्याण यात्रा",
    visualizeLongitudinal: "अपने अनुदैर्ध्य भावनात्मक स्थिति के इतिहास और रुझान अलर्ट की कल्पना करें।",
    requestFollowupBtn: "पेशेवर फॉलो-अप का अनुरोध करें",
    longitudinalProgression: "अनुदैर्ध्य कल्याण प्रगति",
    caseloadBaseline: "केसलोड बेसलाइन",
    trendDetected: "रुझान का पता चला",
    trendDetectedDesc: "पिछले दो हफ्तों में आपके संकट से संबंधित संकेतक धीरे-धीरे बढ़े हैं। (नींद का स्तर 45% गिर गया, तनाव मूल्य 60% बढ़ गया)।",
    allIndicators: "सभी संकेतक",
    moodTrend: "मूड का रुझान",
    stressTrend: "तनाव का रुझान",
    sleepTrend: "नींद का रुझान",
    riskTrend: "जोखिम का रुझान",
    graphsDisplayDesc: "ग्राफ सामान्य अक्ष सीमाओं (0-10 चर, या 0-100% समग्र जोखिम सूचकांक) के लिए स्केल की गई ऐतिहासिक प्रविष्टियों को प्रदर्शित करते हैं। परिवर्तनों का मूल्यांकन एक अनुकूलित स्कोरिंग बेसलाइन का उपयोग करके अनुदैर्ध्य रूप से किया जाता है।",
    week: "सप्ताह",
    followupRequestedToast: "पेशेवर फॉलो-अप का अनुरोध किया गया। एक नैदानिक समन्वयक आपसे संपर्क करेगा।",

    // Secure Record Hindi
    secureRecordTitle: "रोगी सुरक्षित रिकॉर्ड और क्यूआर",
    secureRecordDesc: "एसआईएच विशिष्टता: चिकित्सा इतिहास, पिछले दर्दनाक अनुभवों के हाइलाइट्स और उपचारों वाला एन्क्रिप्टेड रिकॉर्ड।",
    authMedicalHistory: "अधिकृत चिकित्सा इतिहास और आघात लॉग",
    lockVisuals: "दृश्य लॉक करें",
    simulateUnlock: "अनलॉक सिमुलेट करें",
    pastHighlights: "महत्वपूर्ण पिछले अनुभवों के मुख्य बिंदु",
    incidentSummary: "📌 घटना सारांश विवरण:",
    incidentSummaryDesc: "विषय मध्य-2025 में रिपोर्ट की गई अत्याचार की घटना के बाद गंभीर तनाव दर्ज करता है। लगातार अति-सतर्कता, परिहार मुद्रा और नींद के विखंडन पैटर्न को व्यक्त करता है। समान सामाजिक वातावरण पर चर्चा करते समय उच्च ट्रिगर स्तर।",
    treatmentPrescriptions: "उपचार और थेरेपी नुस्खे",
    clinicalInterventions: "💊 नैदानिक हस्तक्षेप:",
    intervention1: "ग्राउंडिंग रूटीन की सिफारिश की गई (5-4-3-2-1 तकनीक)।",
    intervention2: "नींद की कमी के अंशों के दौरान प्रगतिशील मांसपेशी विश्राम (पीएमआर)।",
    intervention3: "डॉ. अनन्या शर्मा के साथ अनुसूचित साप्ताहिक आघात-सूचित संज्ञानात्मक-व्यवहार अनुवर्ती कार्रवाई।",
    medicalFilesEncrypted: "चिकित्सा इतिहास फ़ाइलें एन्क्रिप्टेड",
    recordsDecoupledDesc: "व्यक्तिगत रिकॉर्ड डीकपल किए गए हैं। एक मान्य नैदानिक सलाहकार दृश्य को अधिकृत करने के लिए दाईं ओर क्यूआर कोड कार्ड का उपयोग करें या पूर्वावलोकन मोड में परीक्षण करने के लिए \"अनलॉक सिमुलेट करें\" पर क्लिक करें।",
    identifierBaseline: "पहचानकर्ता बेसलाइन",
    uniqueTokenId: "अद्वितीय टोकन आईडी",
    recordKeyAlias: "रिकॉर्ड कुंजी उपनाम",
    consultationQrCard: "परामर्श क्यूआर कार्ड",
    generateLookupDesc: "अपने चिकित्सा इतिहास के विवरण युक्त एक अधिकृत एकल-उपयोग क्यूआर लुकअप कुंजी उत्पन्न करें।",
    lockingDetails: "रिकॉर्ड विवरण लॉक किया जा रहा है...",
    noQrActive: "कोई अधिकृत क्यूआर सक्रिय नहीं है",
    createSecureToken: "सुरक्षित टोकन बनाएं",
    downloadQrCard: "सुरक्षित क्यूआर कार्ड डाउनलोड करें",
    generateAuthQr: "अधिकृत क्यूआर उत्पन्न करें",
    securityNoticeDesc: "सुरक्षा सूचना: चिकित्सा इतिहास के मुख्य अंश सार्वजनिक-कुंजी क्रिप्टोग्राफी का उपयोग करके डीकपल और एन्क्रिप्ट किए गए हैं। सक्रिय अधिकृत क्रेडेंशियल्स का उपयोग करके चिकित्सकों द्वारा स्कैन किए जाने पर ही यह स्क्रीन पर डिक्रिप्ट किया जाता है।",
    qrAuthSuccessToast: "एन्क्रिप्टेड प्राधिकरण क्यूआर सफलतापूर्वक उत्पन्न हुआ।",
    fieldsLockedToast: "रिकॉर्ड फ़ील्ड लॉक कर दिए गए।",
    fieldsUnlockedToast: "सिम्युलेटर टोकन के माध्यम से रिकॉर्ड फ़ील्ड अनलॉक किए गए।",

    // Core Features Hindi
    dynamicDistressScoring: "गतिशील संकट स्कोरिंग",
    dynamicDistressScoringDesc: "संकट के स्तर में बदलाव की पहचान करने के लिए पीड़ित की मनोवैज्ञानिक भलाई का लगातार मूल्यांकन और ट्रैक करता है।",
    multiLevelMonitoring: "बहु-स्तरीय निगरानी",
    multiLevelMonitoringDesc: "संवेदनशील और उच्च जोखिम वाले मामलों की निगरानी के लिए जिला, राज्य और राष्ट्रीय स्तर के डैशबोर्ड प्रदान करता है।",
    autoCasePrioritisation: "स्वचालित मामला प्राथमिकता",
    autoCasePrioritisationDesc: "उच्च जोखिम वाले मामलों की पहचान करता है और समय पर हस्तक्षेप और सहायता के लिए उन्हें प्राथमिकता देता है।",
    multilingualConversationalAi: "बहुभाषी संवादात्मक एआई",
    multilingualConversationalAiDesc: "प्रभावी निगरानी और सहायता के लिए कई भाषाओं में पीड़ितों के साथ सुलभ और निरंतर बातचीत सक्षम बनाता है।",

    // Medical History Deletion Hindi
    historyDeletedToast: "चिकित्सा इतिहास और आघात लॉग स्थायी रूप से हटा दिए गए हैं।",
    checkinPendingTitle: "कल्याण चेक-इन आवश्यक है",
    checkinPendingDesc: "अपने संकट जोखिम प्रतिशत और कल्याण स्कोर की गणना करने के लिए कृपया आज का कल्याण चेक-इन पूरा करें।",
    startCheckinBtn: "दैनिक चेक-इन शुरू करें",
    lockedText: "लॉक किया गया",
    checkinRequiredText: "चेक-इन आवश्यक",
    calcAfterCheckin: "चेक-इन के बाद गणना", 
    dossierPurgedToast: "समेकित गतिविधि और कल्याण डोजियर पूरी तरह से हटा दिया गया है।",
    dossierTitle: "समेकित गतिविधि और कल्याण डोजियर",
    dossierDesc: "मंच पर आपकी गतिविधि के इतिहास का एक पूरा रिकॉर्ड, जिसमें नैदानिक चिकित्सा फाइलें, दैनिक चेक-इन इतिहास, परामर्श सूची और एआई चैट साथी लॉग शामिल हैं।",
    clinicalHeader: "नैदानिक रिकॉर्ड और उपचार योजनाएं",
    checkinsHeader: "दैनिक कल्याण चेक-इन इतिहास",
    apptsHeader: "परामर्श नियुक्तियाँ लॉग",
    chatLogsHeader: "एआई चैट साथी लॉग",
    purgeAllDossierBtn: "समेकित डोजियर को स्थायी रूप से हटाएँ",
    dossierPurgedNotice: "डोजियर उपयोगकर्ता द्वारा हटा दिया गया",
    emptyList: "कोई रिकॉर्ड नहीं मिला।",
    dayText: "दिन", 
    purgedHistoryNotice: "कोई चिकित्सा इतिहास सक्रिय नहीं है / उपयोगकर्ता द्वारा रिकॉर्ड हटा दिए गए हैं",
    deleteHistoryBtn: "चिकित्सा इतिहास को स्थायी रूप से हटाएँ",
    historyPurgedClinician: "कोई चिकित्सा इतिहास उपलब्ध नहीं है (उपयोगकर्ता द्वारा हटाया गया)",

    launchVisual: "🎥 विजुअल पूछताछ शुरू करें",
    routineTest: "📋 दैनिक कल्याण परीक्षण",
    quickCoping: "त्वरित मुकाबला चिंताएं",
    enableVoice: "आवाज मोड सक्षम करें",
    voiceActiveText: "आवाज साथी: सक्रिय",
    listeningText: "🎙️ सुन रहा हूँ...",
    streamTitle: "वीडियो पूछताछ स्ट्रीम",
    streamOffline: "पूछताछ स्ट्रीम वर्तमान में ऑफ़लाइन है।",
    initiateVideo: "वीडियो जांच शुरू करें",
    contingentTitle: "आकस्मिक वृद्धि मॉनिटर",
    contingentDesc: "यह बैकग्राउंड लिसनर विजुअल संकेतकों (नजर, सूक्ष्म-अभिव्यक्ति) और बातचीत के लॉग (तनाव, दर्दनाक स्मृति मार्कर) को स्कैन करता है। यदि स्कोर सुरक्षित सीमा पार करते हैं:",
    contingentOk1: "• सिस्टम अधिकारियों को अलर्ट भेजा गया: ठीक",
    contingentOk2: "• डॉक्टर शेड्यूल इंटरफेस कनेक्ट: ठीक",
    contingentOk3: "• स्थिति: निगरानी सक्रिय",
    feature1Specs: "फ़ीचर 1 विनिर्देश:",
    feature1SpecsDesc1: "• सूक्ष्म-अभिव्यक्तियाँ (मुंह की टिक, सिर का घूमना) स्कैन करता है।",
    feature1SpecsDesc2: "• शारीरिक मुद्रा पैटर्न और कंधे के संरेखण संकेतों की निगरानी करता है।",
    
    // Preset Concerns
    labelTrauma: "💔 आघात और संकट सहायता",
    promptTrauma: "मैं हाल ही की एक दर्दनाक घटना की यादों से जूझ रहा हूँ और परेशान हूँ।",
    responseTrauma: "दर्दनाक यादों से निपटना बेहद मुश्किल है। कृपया जानें कि आप यहाँ सुरक्षित हैं। मैंने इन हाइलाइट्स को आपके सुरक्षित रिकॉर्ड में सुरक्षित रूप से दर्ज कर लिया है। हमारा आकस्मिक वृद्धि उपकरण निर्देशित मुकाबला रणनीतियों के लिए डॉ. अनन्या शर्मा जैसे पेशेवर के साथ एक नियुक्ति बुक करने का सुझाव देता है।",
    
    labelAnxiety: "🧘 चिंता और घबराहट",
    promptAnxiety: "मुझे अचानक चिंता महसूस हो रही है, मेरी छाती में जकड़न है, और मेरा दिल तेजी से धड़क रहा है। मुझे क्या करना चाहिए?",
    responseAnxiety: "आइए अभी ग्राउंडिंग पर ध्यान केंद्रित करें। 4-7-8 सांस लेने की तकनीक का प्रयास करें: 4 सेकंड के लिए सांस लें, 7 सेकंड के लिए सांस रोकें, और 8 सेकंड के लिए धीरे-धीरे सांस छोड़ें। ऐसी 5 चीजों पर ध्यान केंद्रित करें जिन्हें आप देख सकते हैं और 4 जिन्हें आप छू सकते हैं। यदि ये हमले बार-बार होते हैं, तो एक पेशेवर मूल्यांकन मदद करेगा।",
    
    labelSleep: "😴 नींद की गंभीर कमी",
    promptSleep: "मैं कई रातों से ठीक से नहीं सोया हूँ और पूरी तरह से थका हुआ और बेचैन महसूस कर रहा हूँ।",
    responseSleep: "नींद की समस्याएं भावनात्मक नियमन को महत्वपूर्ण रूप से प्रभावित करती हैं। सोने से 1 घंटा पहले बिना स्क्रीन के शांत होने का प्रयास करें, अपने सोने के वातावरण को अंधेरा और शांत रखें, और गहरी सांस लेने का अभ्यास करें। आइए सुनिश्चित करें कि हम आपके दैनिक चेक-इन में इसे ट्रैक करते हैं।",
    
    labelBurnout: "⚡ शारीरिक थकावट और तनाव",
    promptBurnout: "मुझे शारीरिक थकान, कंधों में मांसपेशियों की जकड़न, और चिंता से लगातार सिरदर्द महसूस हो रहा है।",
    responseBurnout: "मानसिक तनाव अक्सर शारीरिक रूप से कंधे के तनाव और थकावट के रूप में प्रकट होता है। हमारा अभिव्यक्ति और शारीरिक भाषा पूछताछ स्कैनर सुरक्षात्मक मुद्रा की जांच करता है। प्रगतिशील मांसपेशियों के विश्राम का प्रयास करें, हाइड्रेटेड रहें, और उच्च-तनाव वाले कार्यों से छोटे ब्रेक लें।"
  },
  mr: {
    welcome: "शुभ सकाळ",
    tagline: "कारण 'मी ठीक आहे' नेहमीच ठीक नसते.",
    landingDesc: "एक एआय-सहाय्यित मानसिक आरोग्य देखरेख प्लॅटफॉर्म जो बदलत्या त्रास नमुन्यांची ओळख पटवतो आणि व्यक्तींना योग्य मानवी सहाय्याशी जोडण्यास मदत करतो।",
    getStarted: "सुरू करा",
    exploreDemo: "डेमो पोर्टल एक्सप्लोर करा",
    disclaimer: "महत्त्वाचे: सहाय हा एआय-सहाय्यित कल्याण देखरेख प्रोटोटाइप आहे. हे वैद्यकीय निदान, उपचार किंवा मानसोपचार काळजी प्रदान करत नाही.",
    riskEstimate: "एआय-सहाय्यित संकट-जोखिम अंदाज",
    needsReview: "पुनरावलोकन आवश्यक",
    moderate: "मध्यम जोखीम",
    low: "कमी जोखीम",
    completeCheckin: "आजचे चेक-इन पूर्ण करा",
    viewJourney: "माझा प्रवास पहा",
    dashboard: "डैशबोर्ड",
    checkin: "दैनिक चेक-इन",
    faceScan: "चेहरा स्कॅनिंग",
    assistant: "कल्याण सहाय्यक",
    journey: "कल्याण प्रवास",
    record: "माझा कल्याण रेकॉर्ड",
    findDoc: "तज्ञ शोधा",
    appointments: "माझ्या भेटी",
    privacy: "गोपनीयता आणि सुरक्षितता",
    settings: "सेटिंग्ज",
    logout: "लॉगआउट",
    
    // Onboarding / Landing
    landingTitle1: "कारण 'मी ठीक आहे'",
    landingTitle2: "नेहमीच ठीक नसते.",
    coreUsp: "मुख्य यूएसपी",
    uspText: "एखाद्याला आज कसे वाटते केवळ हे मोजू नका — काळानुसार त्यांचे कल्याण कसे बदलत आहे ते समजून घ्या.",
    dynamicMonitoring: "गतिशील देखरेख",
    dynamicMonitoringDesc: "कालावधीत कल्याण चेक-इन, झोपेची पातळी, झोपेच्या सवयी आणि भावनिक स्थितीचे संकेत ट्रॅक करा.",
    aiInsights: "एआय-सहाय्यित अंतर्दृष्टी",
    aiInsightsDesc: "सुरक्षित ट्रेंड मूल्यांकनांद्वारे संभाव्य चिंताजनक संकेत आणि वाढत्या जोखीम चक्रांचा लवकर शोध घ्या.",
    privacyFirst: "गोपनीयता प्रथम",
    privacyFirstDesc: "सुरक्षित रेकॉर्ड आयडेंटिफायर वापरून संमती-चालित स्टोरेज. सर्व वैद्यकीय निदान केवळ मानवी तज्ञांकडेच राहतात.",
    disclaimerText: "महत्त्वाची वैद्यकीय चेतावणी: सहाय हे निदान करण्याचे साधन नाही आणि ते पात्र मानसोपचारतज्ञ, मानसशास्त्रज्ञ, डॉक्टर किंवा आपत्कालीन काळजी सेवांची जागा घेत नाही.",

    // Consent
    consentTitle: "तुमची गोपनीयता प्रथम येते.",
    consentDesc: "प्लॅटफॉर्मवर प्रवेश करण्यापूर्वी, आम्ही हे सुनिश्चित करू इच्छितो की सहाय आपल्या डेटाचे संरक्षण कसे करते हे आपण समजून घ्यावे. आम्ही एका कडक आघात-सूचित संरचनेअंतर्गत काम करतो जे सुरक्षा आणि रुग्णाच्या अधिकाराला प्राधान्य देते.",
    consentCard1: "संमती-आधारित डेटा संकलन",
    consentCard1Desc: "आम्ही केवळ तेच संकेत गोळा करतो जे तुम्ही स्पष्टपणे सामायिक करता. तुम्ही सेटिंग्जमध्ये कोणत्याही वेळी तुमचा डेटा सानुकूलित करू शकता, डाउनलोड करू शकता किंवा रद्द करू शकता.",
    consentCard2: "डेटाचे न्यूनतमकरण आणि निनावीपणा",
    consentCard2Desc: "वैयक्तिक आयडेंटिफायर रेकॉर्ड कल्याण इतिहासापासून वेगळे केले जातात. व्यावसायिक VT-1042 सारख्या अनामित केस आयडी वापरून रेकॉर्डवर प्रवेश करतात.",
    consentCard3: "मानवी नियंत्रणाखालील निरीक्षण",
    consentCard3Desc: "सहायचे एआय-सहाय्यित संकट स्कोअरिंग केवळ एक प्रारंभिक संकेत म्हणून कार्य करते. सर्व मानसोपचार निदान आणि हस्तक्षेपाचे निर्णय मानवी वैद्यकीय तज्ञांद्वारे केले जातात.",
    consentCheckbox: "माझी माहिती कशी वापरली जाऊ शकते आणि हे प्लॅटफॉर्म मानसोपचार निदान केंद्राऐवजी देखरेख मदत साधन आहे, हे मी समजतो/समजते.",
    agreeContinue: "सहमत आणि पुढे जा",

    // Role Selection
    roleTitle: "सिमुलेशन भूमिका निवडा",
    roleDesc: "परस्परसंवादी वैशिष्ट्ये एक्सप्लोर करण्यासाठी तुमची भूमिका निवडा. तुम्ही हेडर ड्रॉपडाउन वापरून कधीही तुमची निवड बदलू शकता.",
    roleInd: "वैयक्तिक",
    roleIndDesc: "दैनिक कल्याण सर्वेक्षण पूर्ण करा, सूक्ष्म-अभिव्यक्ती स्कॅनिंग चालवा, कल्याण गुणसंख्या ट्रॅक करा आणि कल्याण रेकॉर्ड व्यवस्थापित करा.",
    roleProf: "सल्लागार",
    roleProfDesc: "केस लॉगचे निरीक्षण करा, वैद्यकीय प्रतिसादांचे समन्वय करा, थेरपिस्ट फाइल्स संपादित करा आणि सल्लामसलत सत्र व्यवस्थापित करा.",
    roleAdmin: "कार्यकारी अधिकारी",
    roleAdminDesc: "सिस्टम ऑडिट रेकॉर्डचे निरीक्षण करा, संकट मर्यादा कॉन्फिगर करा आणि चेतावणी प्रोटोकॉल व्यवस्थापित करा.",
    roleRights: "मूलभूत हक्क माहिती प्रदाता",
    roleRightsDesc: "पीड़ित सुरक्षा योजना प्रकाशित करा, नुकसान भरपाईचे प्रमाण पहा आणि कायदेशीर मदत मार्गदर्शक तत्त्वांचे पुनरावलोकन करा.",
    launchWorkspace: "वर्कस्पेस सुरू करा",

    // Individual Dashboard
    wellnessGreeting: "चला आज तुमच्या भावनिक आरोग्याची तपासणी करूया.",
    distressRiskEst: "गतिशील त्रास अंदाज",
    riskExplainText: "मागील आठवड्यातील तुमच्या झोप, ताण आणि मूडच्या पद्धतींवर आधारित, आमच्या स्थानिक अल्गोरिदमने तुमच्या सध्याच्या त्रासाच्या जोखमीचा अंदाज लावला आहे",
    supportEscalationBtn: "मदत वाढवण्याची विनंती करा",
    moodScore: "मूड स्कोर",
    stressScore: "ताण स्कोर",
    sleepScore: "झोप स्कोर",
    functioningScore: "दैनिक कामकाज",
    sevenDayTrend: "७-दिवसीय कल्याण कल",
    sevenDaySub: "भावनिक स्थिती घटकांचा सारांश.",
    aiInsightTitle: "एआय-सहाय्यित अंतर्दृष्टी",
    aiInsightText: "तुमचे अलीकडचे चेक-इन तुमच्या मागील नोंदींच्या तुलनेत वाढत्या ताणाचा नमुना दर्शवतात.",
    aiInsightSub: "आमच्या नमुना अल्गोरिदमने मागील आठवड्यात झोपेत २०% घट आणि ताणात ३५% वाढ झाल्याचे विश्लेषण केले.",
    upcomingSupport: "आगामी मदत संपर्क",
    manageApt: "भेटी व्यवस्थापित करा",
    noApts: "कोणतीही भेट बुक केलेली नाही.",
    findDoctorBtn: "डॉक्टर शोधा",
    quickFaceScanBtn: "चेहरा स्कॅनिंग",
    
    // Wellness Assistant Multi-language translations
    // Checkin Questions Marathi
    backToDashboard: "डॅशबोर्डवर परत जा",
    back: "मागे",
    step: "पायरी",
    of: "पैकी",
    previous: "मागील",
    nextQuestion: "पुढील प्रश्न",
    submitCheckinBtn: "चेक-इन सबमिट करा",
    qMood: "आज तुम्हाला कसे वाटत आहे?",
    qMoodOpt1: "खूप कमी",
    qMoodOpt2: "तणावग्रस्त",
    qMoodOpt3: "ठीक",
    qMoodOpt4: "चांगले",
    qMoodOpt5: "खूप चांगले",
    qStress: "तुमच्या ताणाची पातळी मोजा.",
    qStressRelaxed: "शांत",
    qStressSevere: "गंभीर",
    qStressCurrent: "सध्या",
    qSleep: "काल रात्री तुमची झोप कशी होती?",
    qSleepOpt1: "खूप वाईट",
    qSleepOpt2: "वाईट",
    qSleepOpt3: "सामान्य",
    qSleepOpt4: "चांगली",
    qSleepOpt5: "खूप चांगली",
    qFunctioning: "तुमच्या नेहमीच्या क्रियाकलाप व्यवस्थापित करणे किती कठीण होते?",
    qFuncOpt1: "कठीण नाही",
    qFuncOpt2: "थोडे कठीण",
    qFuncOpt3: "मध्यम कठीण",
    qFuncOpt4: "खूप कठीण",
    qJournal: "तुम्हाला काही सामायिक करायचे आहे का?",
    qJournalOptional: "(पर्यायी)",
    qJournalPlaceholder: "तुम्हाला कसे वाटते हे व्यक्त करण्यास किंवा कोणत्याही त्रासाच्या घटनांची नोंद करण्यास मोकळे व्हा. हे जर्नल खाजगी आणि सुरक्षितपणे कूटबद्ध केलेले आहे...",

    // AI Analysis Marathi
    stepRetrieving: "दैनिक कल्याण निर्देशक पुनर्प्राप्त करत आहे...",
    stepAnalyzing: "सूक्ष्म-अभिव्यक्ती संकेत विश्लेषण करत आहे...",
    stepRunningTrend: "कल ओळख अल्गोरिदम चालवत आहे...",
    stepExecuting: "सहाय त्रास अंदाज v0.1 चालवत आहे...",
    stepFinalizing: "आकस्मिक वाढ सुरक्षा मर्यादा अंतिम करत आहे...",
    calcDistressRisk: "त्रास जोखीम गुणांक मोजत आहे",
    aiDistressComplete: "एआय त्रास अंदाज पूर्ण",
    aiAssistedReportTitle: "एआय-सहाय्यित अंदाज अहवाल",
    calcDistressRiskLabel: "मोजलेली जोखीम",
    aiTrendIndicator: "एआय कल निर्देशक",
    elevatedTrend: "↑ वाढलेला त्रास कल",
    unstableTrend: "→ अस्थिर तणाव पातळी",
    lowRiskBaseline: "↓ कमी जोखीम बेसलाइन",
    contingentActivated: "वैशिष्ट्य 4: आकस्मिक वाढ सक्रिय",
    contingentAlertDesc: "तुमचा मोजलेला जोखीम स्कोअर {score}% वर पोहोचल्यामुळे, आकस्मिक उपकरणाने स्वयंचलितपणे प्लॅटफॉर्म अधिकार्‍यांना अनामित चेतावणी पाठवली आहे आणि डॉ. अनन्या शर्मा (क्लिनिकल सायकलॉजिस्ट) यांच्यासोबत प्राथमिकता भेट पूर्व-नियोजित केली आहे.",
    wellnessRecordUpdated: "कल्याण रेकॉर्ड अद्यतनित केले",
    dataLoggedDesc: "सर्व डेटा तुमच्या सुरक्षित रेकॉर्ड फाइलमध्ये सुरक्षितपणे लॉग केला आहे.",
    returnToDashboard: "डॅशबोर्डवर परत जा",
    viewSecureRecord: "सुरक्षित रेकॉर्ड पहा",
    scheduled: "नियोजित",
    riskText: "जोखीम",
    talkToAssistantBtn: "कल्याण सहाय्यकाशी बोला",

    // Face Scan Marathi
    faceScanTitle: "चेहऱ्यावरील हावभाव / भावनिक-स्थिती अंदाज",
    faceScanHeader: "हावभाव संदर्भ स्कॅन",
    faceScanDesc: "तुमच्या चालू असलेल्या दैनंदिन चेक-इनसाठी संदर्भ बिंदू स्थापित करण्यासाठी तुमच्या चेहऱ्याचे हावभाव स्कॅन करा.",
    cameraRequired: "रिअल-टाइम अंदाजासाठी कॅमेरा प्रवेश आवश्यक आहे.",
    processedLocally: "प्रतिमा स्थानिक पातळीवर प्रक्रिया केल्या जातात आणि कधीही अपलोड केल्या जात नाहीत.",
    startScanBtn: "कॅमेरा सक्षम करा आणि स्कॅन सुरू करा",
    analyzingExpressions: "चेहऱ्यावरील वेक्टर नकाशाचे विश्लेषण करत आहे...",
    scanProgressLabel: "प्रगती",
    scanComplete: "अंदाज पूर्ण",
    calculatedState: "तटस्थ / सौम्य नकारात्मक निर्देशक",
    estimatedStateDesc: "अंदाजित सध्याची भावनिक स्थिती: तटस्थ / सौम्य नकारात्मक",
    scanDisclaimer1: "हे विश्लेषण सध्याच्या स्थितीचा अंदाज घेण्यासाठी चेहऱ्याच्या आकाराचे कॉन्फिगरेशन (सूक्ष्म-अभिव्यक्ती) नोंदवते. हे भावनिक पुष्टीकरण किंवा वैद्यकीय निदान नाही.",
    scanDisclaimer2: "गैर-निदान अस्वीकरण:",
    scanDisclaimer3: "हा निकाल चेहऱ्यावरील हावभावांवर आधारित एआई-व्युत्पन्न अंदाज आहे आणि याचा वैद्यकीय निदान म्हणून अर्थ लावला जाऊ नये.",
    continueToCheckin: "कल्याण चेक-इन वर सुरू ठेवा",
    retakeScan: "स्कॅन पुन्हा घ्या",
    webcamSimulated: "वेब कॅमेरा सिम्युलेशन सुरू केले...",
    captureFrameBtn: "फ्रेम कॅप्चर करा आणि स्कॅन करा",
    exprHappy: "आनंदी",
    exprNeutral: "तटस्थ",
    exprSad: "दुःखी",
    exprFear: "भीती",
    exprAngry: "रागीट",

    // Wellness Journey Marathi
    myWellnessJourney: "माझा कल्याण प्रवास",
    visualizeLongitudinal: "तुमचा अनुदैर्ध्य भावनिक-स्थिती इतिहास आणि कल इशारे दृश्यमान करा.",
    requestFollowupBtn: "व्यावसायिक फॉलो-अपची विनंती करा",
    longitudinalProgression: "अनुदैर्ध्य कल्याण प्रगती",
    caseloadBaseline: "केसलोड बेसलाइन",
    trendDetected: "कल आढळला",
    trendDetectedDesc: "गेल्या दोन आठवड्यांत तुमच्या त्रासाशी संबंधित निर्देशकांमध्ये हळूहळू वाढ झाली आहे. (झोपेची पातळी ४५% ने घसरली, तणाव मूल्य ६०% ने वाढले).",
    allIndicators: "सर्व निर्देशक",
    moodTrend: "मूड कल",
    stressTrend: "तणाव कल",
    sleepTrend: "झोप कल",
    riskTrend: "जोखीम कल",
    graphsDisplayDesc: "आलेख सामान्य अक्ष मर्यादांवर (०-१० चल, किंवा ०-१००% एकत्रित जोखीम निर्देशांक) मोजलेल्या ऐतिहासिक नोंदी दर्शवतात. सानुकूलित स्कोअरिंग बेसलाइन वापरून बदलांचे अनुदैर्ध्य मूल्यमापन केले जाते.",
    week: "आठवडा",
    followupRequestedToast: "व्यावसायिक फॉलो-अपची विनंती केली. एक क्लिनिकल समन्वयक तुमच्याशी संपर्क साधेल.",

    // Secure Record Marathi
    secureRecordTitle: "रुग्ण सुरक्षित रेकॉर्ड आणि क्यूआर",
    secureRecordDesc: "एसआयएच तपशील: वैद्यकीय इतिहास, मागील क्लेशकारक अनुभवांचे हायलाइट्स आणि उपचार असलेले कूटबद्ध केलेले रेकॉर्ड.",
    authMedicalHistory: "अधिकृत वैद्यकीय इतिहास आणि आघात लॉग",
    lockVisuals: "दृश्य लॉक करा",
    simulateUnlock: "अनलॉक सिम्युलेट करा",
    pastHighlights: "मागील महत्त्वपूर्ण अनुभवांचे ठळक मुद्दे",
    incidentSummary: "📌 घटना सारांश तपशील:",
    incidentSummaryDesc: "विषय २०२५ च्या मध्यात नोंदवलेल्या अत्याचार घटनेनंतर गंभीर तणाव नोंदवतो. सततची अति-सतर्कता, टाळाटाळ करण्याची भूमिका आणि झोपेचे तुकडे होण्याचे नमुने व्यक्त करतो. समान सामाजिक वातावरणावर चर्चा करताना उच्च ट्रिगर पातळी.",
    treatmentPrescriptions: "उपचार आणि थेरेपी प्रिस्क्रिप्शन",
    clinicalInterventions: "💊 क्लिनिकल हस्तक्षेप:",
    intervention1: "ग्राउंडिंग दिनचर्या शिफारस केली (5-4-3-2-1 तंत्र).",
    intervention2: "झोपेच्या कमतरतेच्या दरम्यान प्रगतीशील स्नायू शिथिलता (PMR).",
    intervention3: "डॉ. अनन्या शर्मा यांच्यासोबत नियोजित साप्ताहिक आघात-माहितीपूर्ण संज्ञानात्मक-वर्तन फॉलो-अप.",
    medicalFilesEncrypted: "वैद्यकीय इतिहास फाइल्स कूटबद्ध केल्या",
    recordsDecoupledDesc: "वैयक्तिक रेकॉर्ड डीकपल केले आहेत. अधिकृत क्लिनिकल सल्लागार दृश्य अधिकृत करण्यासाठी उजवीकडील क्यूआर कोड कार्ड वापरा किंवा पूर्वावलोकन मोडमध्ये चाचणी करण्यासाठी \"अनलॉक सिम्युलेट करा\" वर क्लिक करा.",
    identifierBaseline: "पहचानकर्ता बेसलाइन",
    uniqueTokenId: "अद्वितीय टोकन आयडी",
    recordKeyAlias: "रेकॉर्ड की उपनाम",
    consultationQrCard: "सल्लामसलत क्यूआर कार्ड",
    generateLookupDesc: "तुमचा वैद्यकीय इतिहास तपशील असलेली अधिकृत एकल-वापर क्यूआर लुकअप की तयार करा.",
    lockingDetails: "रेकॉर्ड तपशील लॉक करत आहे...",
    noQrActive: "कोणताही अधिकृत क्यूआर सक्रिय नाही",
    createSecureToken: "सुरक्षित टोकन तयार करा",
    downloadQrCard: "सुरक्षित क्यूआर कार्ड डाउनलोड करा",
    generateAuthQr: "अधिकृत क्यूआर तयार करा",
    securityNoticeDesc: "सुरक्षा सूचना: वैद्यकीय इतिहास हायलाइट्स डीकपल आणि सार्वजनिक-की क्रिप्टोग्राफी वापरून कूटबद्ध केले आहेत. सक्रिय अधिकृत क्रेडेंशियल वापरून डॉक्टरांनी स्कॅन केल्यावरच ते स्क्रीनवर डिक्रिप्ट केले जाते.",
    qrAuthSuccessToast: "एनक्रिप्टेड ऑथरायझेशन क्यूआर यशस्वीरित्या तयार केले.",
    fieldsLockedToast: "रेकॉर्ड फील्ड लॉक केले.",
    fieldsUnlockedToast: "सिम्युलेटर टोकनद्वारे रेकॉर्ड फील्ड अनलॉक केले.",

    // Core Features Marathi
    dynamicDistressScoring: "डायनॅमिक संकट स्कोअरिंग",
    dynamicDistressScoringDesc: "त्रास पातळीतील बदल ओळखण्यासाठी पीडितेच्या मानसशास्त्रीय आरोग्याचे सतत मूल्यमापन आणि मागोवा घेते.",
    multiLevelMonitoring: "बहु-स्तरीय देखरेख",
    multiLevelMonitoringDesc: "अतिसंवेदनशील आणि उच्च-जोखीम प्रकरणांवर लक्ष ठेवण्यासाठी जिल्हा, राज्य आणि राष्ट्रीय स्तरावरील डॅशबोर्ड प्रदान करते.",
    autoCasePrioritisation: "स्वयंचलित प्रकरण प्राधान्यीकरण",
    autoCasePrioritisationDesc: "उच्च-जोखीम प्रकरणे ओळखते आणि वेळेवर हस्तक्षेप आणि समर्थनासाठी त्यांना प्राधान्य देते.",
    multilingualConversationalAi: "बहुभाषिक संभाषण एआय",
    multilingualConversationalAiDesc: "प्रभावी देखरेख आणि समर्थनासाठी अनेक भाषांमध्ये पीडितांशी सुलभ आणि सतत संवाद सक्षम करते.",

    // Medical History Deletion Marathi
    historyDeletedToast: "वैद्यकीय इतिहास आणि आघात लॉग कायमचे हटवले आहेत.",
    checkinPendingTitle: "कल्याण चेक-इन आवश्यक आहे",
    checkinPendingDesc: "तुमच्या संकट जोखीम टक्केवारीची आणि कल्याण गुणांची गणना करण्यासाठी कृपया आजचे कल्याण चेक-इन पूर्ण करा.",
    startCheckinBtn: "दैनिक चेक-इन सुरू करा",
    lockedText: "लॉक केलेले",
    checkinRequiredText: "चेक-इन आवश्यक",
    calcAfterCheckin: "चेक-इन नंतर मोजलेले", 
    dossierPurgedToast: "एकत्रित क्रियाकलाप आणि कल्याण दस्तऐवज पूर्णपणे हटवले गेले आहे.",
    dossierTitle: "एकत्रित क्रियाकलाप आणि कल्याण दस्तऐवज",
    dossierDesc: "प्लॅटफॉर्मवरील आपल्या क्रियाकलाप इतिहासाची संपूर्ण नोंद, ज्यामध्ये वैद्यकीय फाइल्स, दैनिक चेक-इन इतिहास, भेटींची यादी आणि एआय चॅट इतिहास समाविष्ट आहे.",
    clinicalHeader: "वैद्यकीय नोंदी आणि उपचार योजना",
    checkinsHeader: "दैनिक कल्याण चेक-इन इतिहास",
    apptsHeader: "सल्लामसलत भेटींचे लॉग",
    chatLogsHeader: "एआय चॅटचे लॉग",
    purgeAllDossierBtn: "एकत्रित दस्तऐवज कायमचा हटवा",
    dossierPurgedNotice: "दस्तऐवज वापरकर्त्याद्वारे हटविला गेला",
    emptyList: "कोणत्याही नोंदी आढळल्या नाहीत.",
    dayText: "दिवस", 
    purgedHistoryNotice: "कोणताही वैद्यकीय इतिहास सक्रिय नाही / वापरकर्त्याद्वारे रेकॉर्ड हटवले आहेत",
    deleteHistoryBtn: "वैद्यकीय इतिहास कायमचा हटवा",
    historyPurgedClinician: "कोणताही वैद्यकीय इतिहास उपलब्ध नाही (वापरकर्त्याद्वारे हटविला गेला)",

    launchVisual: "🎥 व्हिज्युअल चौकशी सुरू करा",
    routineTest: "📋 दैनिक कल्याण चाचणी",
    quickCoping: "त्वरित सामना काळजी",
    enableVoice: "आवाज मोड सक्षम करा",
    voiceActiveText: "आवाज साथीदार: सक्रिय",
    listeningText: "🎙️ ऐकत आहे...",
    streamTitle: "व्हिडिओ चौकशी प्रवाह",
    streamOffline: "चौकशी प्रवाह सध्या ऑफलाइन आहे.",
    initiateVideo: "व्हिडिओ तपासणी सुरू करा",
    contingentTitle: "आकस्मिक वाढ मॉनिटर",
    contingentDesc: "हा पार्श्वभूमी श्रोता व्हिज्युअल निर्देशक (नजर, सूक्ष्म-अभिव्यक्ती) आणि संभाषण लॉग (त्रास, अत्यंत क्लेशकारक स्मृती चिन्हक) स्कॅन करतो. गुण सुरक्षित सीमा ओलांडल्यास:",
    contingentOk1: "• सिस्टम अधिकार्‍यांना अलर्ट पाठवला: ठीक",
    contingentOk2: "• डॉक्टर शेड्युल इंटरफेस कनेक्ट: ठीक",
    contingentOk3: "• स्थिती: देखरेख सक्रिय",
    feature1Specs: "वैशिष्ट्य 1 तपशील:",
    feature1SpecsDesc1: "• सूक्ष्म-अभिव्यक्ती (तोंडाचे टिक, डोके फिरवणे) स्कॅन करते.",
    feature1SpecsDesc2: "• शारीरिक मुद्रा नमुने आणि खांद्याच्या संरेखनाचे संकेत यांचे निरीक्षण करते.",
    
    // Preset Concerns
    labelTrauma: "💔 आघात आणि संकट मदत",
    promptTrauma: "मी अलीकडच्या एका अत्यंत क्लेशकारक घटनेच्या आठवणींशी झगडत आहे आणि त्रस्त आहे.",
    responseTrauma: "अत्यंत क्लेशकारक आठवणींना सामोरे जाणे खूप कठीण आहे. कृपया लक्षात ठेवा की आपण येथे सुरक्षित आहात. मी हे महत्त्वाचे मुद्दे आपल्या सुरक्षित रेकॉर्डमध्ये सुरक्षितपणे नोंदवले आहेत. आमचे आकस्मिक वाढ साधन निर्देशित सामना धोरणांसाठी डॉ. अनन्या शर्मा सारख्या तज्ञासोबत अपॉइंटमेंट बुक करण्याचा सल्ला देते.",
    
    labelAnxiety: "🧘 चिंता आणि घबराट",
    promptAnxiety: "मला अचानक चिंता वाटत आहे, माझी छाती घट्ट झाली आहे आणि माझे हृदय वेगाने धडधडत आहे. मी काय करू?",
    responseAnxiety: "चला आत्ता ग्राउंडिंगवर लक्ष केंद्रित करूया. 4-7-8 श्वासोच्छ्वास तंत्राचा प्रयत्न करा: 4 सेकंद श्वास घ्या, 7 सेकंद धरून ठेवा आणि 8 सेकंद हळूहळू श्वास सोडा. आपण पाहू शकता अशा 5 गोष्टींवर आणि स्पर्श करू शकता अशा 4 गोष्टींवर लक्ष केंद्रित करा. हे हल्ले पुन्हा उद्भवल्यास, व्यावसायिक मूल्यमापन मदत करेल.",
    
    labelSleep: "😴 झोपेची गंभीर कमतरता",
    promptSleep: "मी काही रात्री नीट झोपलो नाही आणि पूर्णपणे थकल्यासारखे आणि अस्वस्थ वाटत आहे.",
    responseSleep: "झोपेच्या समस्या भावनिक नियंत्रणावर लक्षणीय परिणाम करतात. झोपण्यापूर्वी 1 तास स्क्रीनशिवाय शांत होण्याचा प्रयत्न करा, तुमची झोपण्याची जागा गडद आणि शांत ठेवा आणि दीर्घ श्वास घेण्याचा सराव करा. आम्ही आमच्या दैनिक चेक-इनमध्ये याचा मागोवा घेत असल्याची खात्री करूया.",
    
    labelBurnout: "⚡ शारीरिक थकवा आणि ताण",
    promptBurnout: "मला शारीरिक थकवा, खांद्यामध्ये स्नायूंची घट्टपणा आणि चिंतेमुळे सतत डोकेदुखी जाणवत आहे.",
    responseBurnout: "मानसिक ताण अनेकदा शारीरिकदृष्ट्या खांद्याच्या तणावाच्या आणि थकव्याच्या स्वरूपात प्रकट होतो. आमचा अभिव्यक्ती आणि शारीरिक भाषा चौकशी स्कॅनर संरक्षणात्मक पवित्रा तपासतो. पुरोगामी स्नायू शिथिलतेचा प्रयत्न करा, हायड्रेटेड रहा आणि उच्च-तणावाच्या कामांमधून लहान विश्रांती घ्या."
  }
};

const initialMedicalHistory = {
  incidentSummary: "Subject registers severe stress following an atrocity event reported in mid-2025. Expresses persistent hyper-vigilance, avoidant posturing, and sleep fragmentation patterns. High trigger levels when discussing similar social environments.",
  interventions: [
    "Grounding routines recommended (5-4-3-2-1 technique).",
    "Progressive Muscle Relaxation (PMR) during fragments of sleep deprivation.",
    "Scheduled weekly trauma-informed cognitive-behavioral follow-ups with Dr. Ananya Sharma."
  ]
};

export const AppProvider = ({ children }) => {
  const [role, setRole] = useState(() => localStorage.getItem('sih_role') || 'user');
  const [userConsent, setUserConsent] = useState(() => localStorage.getItem('sih_consent') === 'true');
  const [language, setLanguage] = useState(() => localStorage.getItem('sih_lang') || 'en');
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('sih_dark') === 'true');
  const [userName, setUserName] = useState(() => localStorage.getItem('sih_user_name') || '');
  const [userEmail, setUserEmail] = useState(() => localStorage.getItem('sih_user_email') || '');
  const [isLoggedIn, setIsLoggedIn] = useState(() => localStorage.getItem('sih_logged_in') === 'true');

  const [checkins, setCheckins] = useState(() => {
    const saved = localStorage.getItem('sih_checkins');
    return saved ? JSON.parse(saved) : initialCheckins;
  });
  const [cases, setCases] = useState(() => {
    const saved = localStorage.getItem('sih_cases');
    return saved ? JSON.parse(saved) : initialCases;
  });
  const [appointments, setAppointments] = useState(() => {
    const saved = localStorage.getItem('sih_appointments');
    return saved ? JSON.parse(saved) : initialAppointments;
  });
  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem('sih_notifications');
    return saved ? JSON.parse(saved) : initialNotifications;
  });

  const [toasts, setToasts] = useState([]);
  const [hasCompletedCheckinToday, setHasCompletedCheckinToday] = useState(() => {
    return localStorage.getItem('sih_checkin_done_today') === 'true';
  });
  const [isRecordUnlocked, setIsRecordUnlocked] = useState(() => {
    return localStorage.getItem('sih_record_unlocked') === 'true';
  });
  const [chatMessages, setChatMessages] = useState(() => {
    const saved = localStorage.getItem('sih_chat_messages');
    return saved ? JSON.parse(saved) : [
      { 
        id: 1, 
        sender: 'assistant', 
        text: "Hello. I'm your Dynamic AI Wellness Assistant. I noticed it is time for your routine test to evaluate your physical and mental health. \n\nWould you like to initiate the **Expression & Body Language Video Interrogation** to analyze current well-being?",
        time: 'Just now'
      }
    ];
  });
  const [medicalHistory, setMedicalHistory] = useState(() => {
    const saved = localStorage.getItem('sih_medical_history');
    if (saved === 'null') return null;
    return saved ? JSON.parse(saved) : initialMedicalHistory;
  });
  const [currentFaceScan, setCurrentFaceScan] = useState(null);

  useEffect(() => {
    localStorage.setItem('sih_logged_in', isLoggedIn);
  }, [isLoggedIn]);

  useEffect(() => {
    localStorage.setItem('sih_role', role);
  }, [role]);

  useEffect(() => {
    localStorage.setItem('sih_consent', userConsent);
  }, [userConsent]);

  useEffect(() => {
    if (language) {
      localStorage.setItem('sih_lang', language);
    } else {
      localStorage.removeItem('sih_lang');
    }
  }, [language]);

  useEffect(() => {
    if (role !== 'user' && language !== 'en') {
      setLanguage('en');
    }
  }, [role, language]);

  useEffect(() => {
    localStorage.setItem('sih_dark', darkMode);
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('sih_user_name', userName);
    if (userName) {
      setCases(prev => prev.map(c => {
        if (c.id === 'VT-1042') {
          return { ...c, name: userName };
        }
        return c;
      }));
    }
  }, [userName]);

  useEffect(() => {
    localStorage.setItem('sih_user_email', userEmail);
  }, [userEmail]);

  useEffect(() => {
    localStorage.setItem('sih_checkins', JSON.stringify(checkins));
    if (!checkins || checkins.length === 0) return;
    const lastCheck = checkins[checkins.length - 1];
    setCases(prev => prev.map(c => {
      if (c.id === 'VT-1042') {
        const stressDiff = checkins[checkins.length - 1].stress - checkins[0].stress;
        const trend = stressDiff > 1 ? 'Increasing' : stressDiff < -1 ? 'Improving' : 'Stable';
        return {
          ...c,
          risk: lastCheck.risk,
          riskValue: lastCheck.riskValue,
          trend: trend,
          lastCheckin: 'Today'
        };
      }
      return c;
    }));
  }, [checkins]);

  useEffect(() => {
    localStorage.setItem('sih_cases', JSON.stringify(cases));
  }, [cases]);

  useEffect(() => {
    localStorage.setItem('sih_appointments', JSON.stringify(appointments));
  }, [appointments]);

  useEffect(() => {
    localStorage.setItem('sih_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('sih_chat_messages', JSON.stringify(chatMessages));
  }, [chatMessages]);

  useEffect(() => {
    localStorage.setItem('sih_checkin_done_today', hasCompletedCheckinToday ? 'true' : 'false');
  }, [hasCompletedCheckinToday]);

  useEffect(() => {
    localStorage.setItem('sih_record_unlocked', isRecordUnlocked ? 'true' : 'false');
  }, [isRecordUnlocked]);

  useEffect(() => {
    if (medicalHistory === null) {
      localStorage.setItem('sih_medical_history', 'null');
    } else {
      localStorage.setItem('sih_medical_history', JSON.stringify(medicalHistory));
    }
  }, [medicalHistory]);

  // Translation Helper
  const t = (key) => {
    const lang = language || 'en';
    return translations[lang]?.[key] || translations['en']?.[key] || key;
  };

  const showToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  const addCheckin = (mood, stress, sleep, functioning, journal) => {
    const moodVal = (6 - mood) * 2;
    const stressVal = stress;
    const sleepVal = (6 - sleep) * 2;
    const functioningVal = functioning * 2.5;

    const score = Math.round((moodVal + stressVal + sleepVal + functioningVal) * 2.5);
    const riskScore = Math.min(Math.max(score, 5), 100);

    let riskCat = 'Low';
    if (riskScore > 60) riskCat = 'Needs Review';
    else if (riskScore > 30) riskCat = 'Moderate';

    const newCheck = {
      day: checkins.length + 1,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      mood: Math.round((mood * 2)),
      stress: stress,
      sleep: Math.round((sleep * 2)),
      functioning: Math.round((5 - functioning) * 2),
      risk: riskCat,
      riskValue: riskScore,
      journal: journal || 'No journal entry.'
    };

    setCheckins(prev => [...prev, newCheck]);
    setHasCompletedCheckinToday(true);
    showToast(t('checkin') + ' submitted.', 'success');
    return newCheck;
  };

  const bookAppointment = (doctorName, date, time) => {
    const newApt = {
      id: `apt-${Math.floor(100 + Math.random() * 900)}`,
      patientId: 'VT-1042',
      patientName: userName || 'VT-1042',
      doctorName: doctorName,
      date: date,
      time: time,
      status: 'Scheduled',
      meetingId: `meet-${Math.floor(100 + Math.random() * 900)}`
    };
    setAppointments(prev => [newApt, ...prev]);
    showToast(`Appointment booked with ${doctorName}.`, 'success');
    
    setNotifications(prev => [
      {
        id: `notif-${Date.now()}`,
        message: `Appointment scheduled with ${doctorName} on ${date} at ${time}.`,
        time: 'Just now',
        read: false
      },
      ...prev
    ]);
  };

  const addCaseNote = (caseId, noteText) => {
    setCases(prev => prev.map(c => {
      if (c.id === caseId) {
        return {
          ...c,
          notes: [...c.notes, noteText]
        };
      }
      return c;
    }));
    showToast('Intervention note added.', 'success');
  };

  const updateCaseStatus = (caseId, newStatus) => {
    setCases(prev => prev.map(c => {
      if (c.id === caseId) {
        return {
          ...c,
          status: newStatus
        };
      }
      return c;
    }));
    showToast(`Case status updated to ${newStatus}.`, 'success');
  };

  const deleteMedicalHistory = () => {
    setMedicalHistory(null);
    showToast(t('historyDeletedToast') || "Medical history and trauma logs have been permanently deleted.", "success");
  };

  const purgeEntireDossier = () => {
    setMedicalHistory(null);
    setCheckins([]);
    setAppointments([]);
    setChatMessages([
      { 
        id: 1, 
        sender: 'assistant', 
        text: "Hello. I'm your Dynamic AI Wellness Assistant. I noticed it is time for your routine test to evaluate your physical and mental health. \n\nWould you like to initiate the **Expression & Body Language Video Interrogation** to analyze current well-being?",
        time: 'Just now'
      }
    ]);
    // Clear cases logs to reflect empty history for clinician as well
    setCases([]);
    setIsRecordUnlocked(false);
    setHasCompletedCheckinToday(false);
    showToast(t('dossierPurgedToast') || "Consolidated activity and welfare dossier has been completely purged.", "success");
  };

  const clearDemoData = () => {
    localStorage.clear();
    setCheckins(initialCheckins);
    setCases(initialCases);
    setAppointments(initialAppointments);
    setNotifications(initialNotifications);
    setUserConsent(false);
    setLanguage('');
    setDarkMode(false);
    setUserName('');
    setUserEmail('');
    setRole('user');
    setIsLoggedIn(false);
    setHasCompletedCheckinToday(false);
    showToast('Sandbox session has been cleared.', 'info');
  };

  return (
    <AppContext.Provider value={{
      role, setRole,
      userConsent, setUserConsent,
      language, setLanguage,
      darkMode, setDarkMode,
      userName, setUserName,
      userEmail, setUserEmail,
      isLoggedIn, setIsLoggedIn,
      checkins, addCheckin,
      cases, addCaseNote, updateCaseStatus, setCases,
      appointments, bookAppointment, setAppointments,
      notifications, setNotifications,
      toasts, showToast,
      currentFaceScan, setCurrentFaceScan,
      professionals: initialProfessionals,
      clearDemoData,
      medicalHistory,
      deleteMedicalHistory,
      hasCompletedCheckinToday,
      setHasCompletedCheckinToday,
      isRecordUnlocked,
      setIsRecordUnlocked,
      chatMessages,
      setChatMessages,
      purgeEntireDossier,
      t
    }}>
      {children}
    </AppContext.Provider>
  );
};
