import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Layout from './components/Layout';

// Core Pages
import Landing from './pages/Landing';
import Consent from './pages/Consent';
import RoleSelection from './pages/RoleSelection';
import Auth from './pages/Auth';
import HowItWorks from './pages/HowItWorks';

// Individual Pages
import UserDashboard from './pages/Individual/Dashboard';
import DailyCheckIn from './pages/Individual/DailyCheckIn';
import AIAnalysis from './pages/Individual/AIAnalysis';
import WellnessJourney from './pages/Individual/WellnessJourney';
import FaceScan from './pages/Individual/FaceScan';
import WellnessAssistant from './pages/Individual/WellnessAssistant';
import FindProfessional from './pages/Individual/FindProfessional';
import SecureRecord from './pages/Individual/SecureRecord';
import Appointments from './pages/Individual/Appointments';
import PrivacySafety from './pages/Individual/PrivacySafety';
import UserSettings from './pages/Individual/Settings';

// Professional Pages
import ProfessionalDashboard from './pages/Professional/Dashboard';
import CaseDetail from './pages/Professional/CaseDetail';
import FollowUps from './pages/Professional/FollowUps';
import VideoConsult from './pages/Professional/VideoConsult';
import ProfessionalSettings from './pages/Professional/Settings';

// Admin Pages
import AdminDashboard from './pages/Admin/AdminDashboard';
import AdminSettings from './pages/Admin/Settings';

// Basic Rights Info Pages
import RightsDashboard from './pages/Rights/RightsDashboard';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            {/* Open / Auth routes */}
            <Route path="/" element={<Landing />} />
            <Route path="/consent" element={<Consent />} />
            <Route path="/role-selection" element={<RoleSelection />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/how-it-works" element={<HowItWorks />} />

            {/* Individual Patient routes */}
            <Route path="/user/dashboard" element={<UserDashboard />} />
            <Route path="/user/checkin" element={<DailyCheckIn />} />
            <Route path="/user/ai-analysis" element={<AIAnalysis />} />
            <Route path="/user/journey" element={<WellnessJourney />} />
            <Route path="/user/facescan" element={<FaceScan />} />
            <Route path="/user/assistant" element={<WellnessAssistant />} />
            <Route path="/user/find-professional" element={<FindProfessional />} />
            <Route path="/user/record" element={<SecureRecord />} />
            <Route path="/user/appointments" element={<Appointments />} />
            <Route path="/user/privacy" element={<PrivacySafety />} />
            <Route path="/user/settings" element={<UserSettings />} />

            {/* Professional Therapist routes */}
            <Route path="/prof/dashboard" element={<ProfessionalDashboard />} />
            <Route path="/prof/case/:id" element={<CaseDetail />} />
            <Route path="/prof/appointments" element={<FollowUps />} />
            <Route path="/prof/video" element={<VideoConsult />} />
            <Route path="/prof/settings" element={<ProfessionalSettings />} />

            {/* Admin Management routes */}
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/settings" element={<AdminSettings />} />

            {/* Basic Rights Info Provider routes */}
            <Route path="/rights/dashboard" element={<RightsDashboard />} />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </AppProvider>
  );
}
