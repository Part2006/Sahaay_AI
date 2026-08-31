# Sahaay

### "Detect distress early. Support people sooner."

**AI-Powered Dynamic Mental Health Monitoring and Distress Prediction System for Victims of Atrocities**

---

## 1. Project Objective & Problem Statement
Victims of atrocities often undergo severe emotional distress, trauma, and anxiety. Typical mental health interventions are reactive—occurring only after a crisis has fully manifested.

**Sahaay** shifts the paradigm from static, one-time assessments to **dynamic longitudinal tracking**. By monitoring patterns in mood, sleep cycles, stress indicators, and daily functioning capabilities over time, the system estimates distress risk trajectories (LOW → MODERATE → NEEDS REVIEW) to flag potential emotional declines early, triggering timely professional review and support.

---

## 2. Core USP
> **"Don't just measure how someone feels today — understand how their wellbeing is changing over time."**

---

## 3. Technology Stack

### Frontend (Prototype Built)
* **React 19 + Vite 8** — Reactive UI framework with fast Hot Module Replacement.
* **Tailwind CSS v4** — High-performance, modern utility-first CSS styling.
* **React Router v7** — Client-side route controller for dashboards and pages.
* **Recharts v3** — Interactive SVG charting library for longitudinal trend visualization.
* **Lucide React** — SVG icon system for healthcare interfaces.

### Backend (Future Architecture)
* **Python + FastAPI** — Async, high-performance REST APIs.
* **OpenCV & DeepFace** — Real-time micro-expression estimation.
* **PostgreSQL / Firebase Firestore** — Secure database storage.

---

## 4. System Architecture

```mermaid
graph TD
    User[User Check-in] -->|1. Logging| DB[(Secure Database)]
    FaceScan[Face Expression Scan] -->|2. Score Vector| DB
    
    DB -->|3. Read History| Engine[Distress Prediction Engine]
    Engine -->|4. Trend Calculation| RiskScore[AI Distress-Risk Estimate]
    
    RiskScore -->|Low / Moderate| UserDashboard[User Dashboard]
    RiskScore -->|Needs Review| ProfAlert[Professional Priority caselog]
    
    ProfAlert -->|5. Clinician Action| Schedule[Appointment Scheduler]
    Schedule -->|6. Consult Session| VideoRoom[Confidential Video Room]
    VideoRoom -->|7. Clinician Entry| Notes[Intervention Notes Log]
```

---

## 5. Key Features

1. **Empathetic Wellness Check-in**: A 5-step questionnaire tracking Mood, Stress, Sleep, and Functioning, with a private journaling area.
2. **AI-Assisted Expression Scan**: Uses device cameras to scan facial shape configurations and estimate emotional states. Includes strict medical disclaimers.
3. **Longitudinal Trend Analytics**: Interactive Recharts area charts mapping variables over days and weeks.
4. **AI Explainability Panel**: Explains the rationale behind risk calculations (e.g. 45% sleep drop, 60% stress increase).
5. **Human-in-the-Loop Safeguard Timeline**: Ensures AI does not diagnose; it flags alerts for professional evaluation and follow-up.
6. **Encrypted Record QR Card**: Renders single-use authorization QR tokens pointing to index references, rather than embedding raw health data.
7. **Clinician caselog**: Priority queue table for professionals, filterable by alert levels (Needs Review, Increasing).
8. **Virtual Consultation Room**: Splitscreen mock WebRTC video room with real-time text chat console.

---

## 6. API Documentation (Future Backend Specification)

### `POST /api/checkin`
* **Purpose**: Submit daily check-in survey details.
* **Request**:
  ```json
  {
    "mood": 3,
    "stress": 7,
    "sleep": 4,
    "functioning": 2,
    "journal": "Work has been overwhelming since the incident."
  }
  ```

### `POST /api/emotion/analyze`
* **Purpose**: Capture face micro-expression vectors.
* **Response**:
  ```json
  {
    "happy": 48.0,
    "neutral": 27.0,
    "sad": 12.0,
    "fear": 8.0,
    "angry": 5.0,
    "estimation": "Neutral / Mild Negative Indicators"
  }
  ```

### `GET /api/wellness/trends`
* **Purpose**: Retrieve historical check-in data for Recharts rendering.

---

## 7. How to Run the Frontend Prototype

### Prerequisites
* **Node.js** (v18 or higher recommended)
* **npm** (v9 or higher)

### Installation
1. Navigate to the project folder:
   ```bash
   cd Sahaay_SIH
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Access the prototype at: `http://localhost:5173/`

### Compiling for Production
To build a optimized, compiled bundle:
```bash
npm run build
```

---

## 8. Simulation Credentials (Demo Mode)

To explore different workspaces, you can switch roles in the header dropdown or sign in using:

* **Individual User / Victim** (VT-1042): `user@demo.com`
* **Mental Health Professional**: `doctor@demo.com`
* **System Administrator**: `admin@demo.com`

---

## 9. Privacy, Safety & Limitations
* **No Diagnostic Claims**: The platform strictly estimates distress indicators to prioritize review. It never displays clinical terms such as "PTSD", "Depression", or confirmation labels.
* **Trauma-Informed Design**: Employs slate backgrounds, deep teals, and soft alerts instead of harsh red banners.
* **Data Minimization**: Clinical records are decoupled from user names, referencing only anonymous indices.
