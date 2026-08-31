# Sahaay: SIH Project Workflow Outline

This document outlines the end-to-end technical and user workflow of the **Sahaay** platform (designed for the *AI-Powered Dynamic Mental Health Monitoring and Distress Prediction System for Victims of Atrocities*). You can copy these sections directly into your presentation slides.

---

## Slide 1: System Architecture & Core Flow
```mermaid
graph TD
    A[Onboarding & Gate] -->|Language Select & Consent| B[User Workspace]
    B -->|Daily Surveys| C[AI Pattern Analyzer]
    B -->|Video Scanner| D[Visual & Posture Interrogation]
    B -->|AI Chatbot| E[Voice & Dialogue Assistant]
    
    C & D & E -->|Distress Score & Alerts| F[Contingent Escalation Monitor]
    
    F -->|Critical Alerts| G[Executives Portal]
    F -->|Pre-scheduled Slots| H[Consultants Portal]
    F -->|Trauma Logs| I[Decoupled Secure Record & QR Code]
    
    J[Basic Rights Info Provider] -->|Publish Protective Guidelines| B
```

---

## Slide 2: Step-by-Step User Journey

### Step 1: Multilingual Onboarding & Consent
* **Language Selection**: Users select their preferred language (English, Hindi, Marathi) at the entry gate.
* **Informed Consent**: A transparency screen explains data collection, human-in-the-loop limits, and decoupling policies.
* **Secure Registration**: Accounts are registered under one of 4 roles: *Individual*, *Consultants*, *Executives*, or *Basic Rights Info*.

### Step 2: Daily Wellness Profiling
* **Daily Check-ins**: Individuals log mood levels, stress indices, sleep duration, and daily functioning scores.
* **Pattern Assessment**: A local algorithm processes 7-day wellness trends to detect gradual declines in sleep or increases in tension.

### Step 3: Interactive Video Interrogation
* **Visual Calibration**: Users launch a simulation scanning visual indicators.
* **Feature Detection**: Analyzes gaze patterns (downward, avoidant), facial micro-expressions (sadness, fear), and somatic posture configurations (protective posturing, shoulder tension).

---

## Slide 3: Voice Interaction & Contingent Safeguards

### Step 4: AI Voice Companion & Coping
* **Voice Transcription**: Web Speech STT translates voice inputs into conversational dialog.
* **Quick Concern Diagnostics**: Predefined concern cards (Trauma, Anxiety, Burnout, Sleep) trigger immediate coping guidelines (4-7-8 breathing, sensory grounding).
* **Voice Synthesis**: Web Speech TTS reads coping guidelines aloud in the chosen language.

### Step 5: Contingent Escalation & Security
* **Risk Scans**: The system scans conversation logs for distress markers, self-harm signals, or traumatic details.
* **Secure Records**: Key event highlights are logged to an encrypted **Secure Wellness Record** protected by an authorized QR code authorization check.
* **Immediate Escalation**: If risks cross safe boundaries:
  1. Urgent notification is routed to **Executives**.
  2. The system pre-registers/suggests appointment slots with clinical **Consultants**.

---

## Slide 4: Supporting Portal Workflows

### Portal 1: Consultants (Clinicians)
* Review dynamic case files (de-identified under anonymous IDs like `VT-1042`).
* Coordinate treatment notes and conduct secure video consults with priority individuals.

### Portal 2: Executives (Admins)
* Audit system logs, review critical warning statuses, and tune default distress scoring ranges.

### Portal 3: Basic Rights Info Provider
* Publishes SC/ST Prevention of Atrocities (POA) Act legal protections, state-sponsored witness safety guidelines, and victim compensation scales.
* These resources dynamically update the directory accessible by individuals.
