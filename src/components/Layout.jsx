import React, { useContext, useState } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import ToastStack from './Toast';
import { 
  Heart, Menu, X, Bell, User as UserIcon, LogOut, Shield, 
  Activity, Calendar, HelpCircle, Key, FileText, Brain, Video,
  Search, Users, Settings, Smartphone, Award, AlertTriangle,
  Sun, Moon, Globe
} from 'lucide-react';

export default function Layout({ children }) {
  const { 
    role, setRole, userConsent, notifications, setNotifications, 
    showToast, language, setLanguage, darkMode, setDarkMode, userName, t,
    isLoggedIn, setIsLoggedIn
  } = useContext(AppContext);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Authentication Route Guard
  React.useEffect(() => {
    const isPublicPage = ['/', '/consent', '/role-selection', '/auth', '/how-it-works'].includes(location.pathname);
    if (language && !isLoggedIn && !isPublicPage) {
      showToast('Authentication required. Please sign in.', 'error');
      navigate('/auth');
    }
  }, [location.pathname, isLoggedIn, language]);

  const isFullscreenPage = ['/', '/consent', '/role-selection', '/auth'].includes(location.pathname);

  const handleRoleChange = (newRole) => {
    setRole(newRole);
    setShowUserDropdown(false);
    showToast(`Switched view to ${newRole.toUpperCase()} Dashboard.`, 'info');
    if (newRole === 'user') navigate('/user/dashboard');
    else if (newRole === 'professional') navigate('/prof/dashboard');
    else if (newRole === 'rights') navigate('/rights/dashboard');
    else navigate('/admin/dashboard');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    showToast('Logged out of session.', 'info');
    navigate('/auth');
  };

  // Language selection handler
  const handleSelectLanguage = (lang) => {
    setLanguage(lang);
    showToast(`Language updated / भाषा बदली गई: ${lang.toUpperCase()}`, 'success');
  };

  // Dynamic Sidebar items based on role (Translated labels)
  const userNavigation = [
    { name: t('dashboard'), path: '/user/dashboard', icon: Activity },
    { name: t('checkin'), path: '/user/checkin', icon: FileText },
    { name: t('faceScan'), path: '/user/facescan', icon: Smartphone },
    { name: t('assistant'), path: '/user/assistant', icon: Brain },
    { name: t('journey'), path: '/user/journey', icon: Award },
    { name: t('record'), path: '/user/record', icon: Key },
    { name: t('findDoc'), path: '/user/find-professional', icon: Search },
    { name: t('appointments'), path: '/user/appointments', icon: Calendar },
    { name: t('privacy'), path: '/user/privacy', icon: Shield },
    { name: t('settings'), path: '/user/settings', icon: Settings },
  ];

  const profNavigation = [
    { name: 'Monitoring Dashboard', path: '/prof/dashboard', icon: Activity },
    { name: 'Case Details (VT-1042)', path: '/prof/case/VT-1042', icon: FileText },
    { name: 'Appointments Manager', path: '/prof/appointments', icon: Calendar },
    { name: 'Video Consultation', path: '/prof/video', icon: Video },
    { name: 'Portal Settings', path: '/prof/settings', icon: Settings },
  ];

  const adminNavigation = [
    { name: 'System Overview', path: '/admin/dashboard', icon: Activity },
    { name: 'Access Control & Audit', path: '/admin/settings', icon: Settings },
  ];

  const rightsNavigation = [
    { name: language === 'hi' ? 'अधिकार सूचना डैशबोर्ड' : language === 'mr' ? 'हक्क माहिती डॅशबोर्ड' : 'Rights Info Dashboard', path: '/rights/dashboard', icon: FileText },
    { name: language === 'hi' ? 'कानूनी सहायता निर्देशिका' : language === 'mr' ? 'कायदेशीर मदत निर्देशिका' : 'Legal Aid Directory', path: '/user/find-professional', icon: Search },
    { name: language === 'hi' ? 'दस्तावेज़ नीति' : language === 'mr' ? 'दस्तऐवज धोरण' : 'Documentation Policy', path: '/user/privacy', icon: Shield }
  ];

  const getNavigationList = () => {
    if (role === 'professional') return profNavigation;
    if (role === 'admin') return adminNavigation;
    if (role === 'rights') return rightsNavigation;
    return userNavigation;
  };

  const navItems = getNavigationList();
  const unreadNotificationsCount = notifications.filter(n => !n.read).length;

  const markAllNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    showToast('Notifications marked as read.', 'success');
  };



  // Full Screen layout template (Landing, Consent, Role selection, Auth)
  if (isFullscreenPage) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 transition-colors duration-200">
        <header className="bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 py-4 px-6 sticky top-0 z-30 transition-colors duration-200">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
              <Heart className="w-7 h-7 text-teal-600 fill-teal-600" />
              <span className="text-xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">Sahaay</span>
            </div>
            
            {/* Header controls for language selection and dark mode */}
            <div className="flex items-center gap-4">
              


              {/* Theme switcher */}
              <button 
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl"
              >
                {darkMode ? <Sun className="w-4 h-4 text-amber-500" /> : <Moon className="w-4 h-4" />}
              </button>

              <button 
                onClick={() => navigate('/auth')} 
                className="text-xs font-semibold text-slate-600 hover:text-teal-600 dark:text-slate-300 dark:hover:text-teal-400 transition-colors"
              >
                Sign In
              </button>
            </div>
          </div>
        </header>
        <main className="flex-1 flex flex-col justify-center bg-slate-50 dark:bg-slate-950 transition-colors duration-200">
          {children}
        </main>
        <footer className="bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 py-6 text-center text-xs text-slate-400 transition-colors duration-200">
          <p>© 2026 Sahaay. Secure & Trauma-Informed Wellness Platform. Smart India Hackathon Prototype.</p>
        </footer>
        <ToastStack />
      </div>
    );
  }

  // Dashboard Sidebar Navigation layout template
  return (
    <div className={`min-h-screen flex flex-col ${darkMode ? 'dark bg-slate-950' : 'bg-slate-50'}`}>
      
      {/* Top Header Navbar */}
      <header className="bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 h-16 sticky top-0 z-40 px-4 flex items-center justify-between transition-colors duration-200">
        <div className="flex items-center gap-4">
          <button 
            className="md:hidden p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
          
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
            <Heart className="w-6 h-6 text-teal-600 fill-teal-600" />
            <span className="text-lg font-bold text-slate-800 dark:text-slate-100 tracking-tight">Sahaay</span>
          </div>

          <div className="hidden md:flex items-center gap-2 ml-4">
            <span className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 px-2 py-0.5 rounded font-mono font-semibold">
              Role: {role.toUpperCase()}
            </span>
          </div>
        </div>

        {/* Global Controls */}
        <div className="flex items-center gap-3">
          
          {/* Header language switcher */}
          {role === 'user' && (
            <div className="hidden sm:flex items-center gap-1 text-slate-500 dark:text-slate-400 text-xs">
              <Globe className="w-3.5 h-3.5" />
              <select 
                value={language} 
                onChange={(e) => handleSelectLanguage(e.target.value)}
                className="bg-transparent font-semibold border-none focus:outline-none cursor-pointer"
              >
                <option className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100" value="en">EN</option>
                <option className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100" value="hi">हिंदी</option>
                <option className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100" value="mr">मराठी</option>
              </select>
            </div>
          )}

          {/* Theme switcher button */}
          <button 
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-all"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-500" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Notifications bell */}
          <div className="relative">
            <button 
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg relative"
            >
              <Bell className="w-5 h-5" />
              {unreadNotificationsCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-rose-500 text-[10px] text-white font-bold rounded-full flex items-center justify-center">
                  {unreadNotificationsCount}
                </span>
              )}
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl shadow-xl z-50 py-2">
                <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <span className="font-semibold text-slate-700 dark:text-slate-200 text-sm">Notifications</span>
                  <button onClick={markAllNotificationsAsRead} className="text-xs text-teal-600 dark:text-teal-400 hover:underline">Mark read</button>
                </div>
                <div className="max-h-60 overflow-y-auto">
                  {notifications.length === 0 ? (
                    <div className="px-4 py-6 text-center text-xs text-slate-400">No new notifications</div>
                  ) : (
                    notifications.map(n => (
                      <div key={n.id} className={`px-4 py-3 border-b border-slate-50 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors ${!n.read ? 'bg-teal-50/10' : ''}`}>
                        <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{n.message}</p>
                        <span className="text-[10px] text-slate-400 mt-1 block">{n.time}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* User selector portal */}
          <div className="relative">
            <button 
              onClick={() => setShowUserDropdown(!showUserDropdown)}
              className="flex items-center gap-2 p-1.5 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg border border-slate-100 dark:border-slate-800 text-slate-700 dark:text-slate-300"
            >
              <div className="w-7 h-7 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center font-bold text-sm">
                {role[0].toUpperCase()}
              </div>
              <span className="hidden md:inline text-xs font-semibold">
                {role === 'user' ? (userName || 'Individual') : role === 'professional' ? (userName || 'Consultant') : role === 'rights' ? (userName || 'Rights Provider') : 'Executive'}
              </span>
            </button>

            {showUserDropdown && (
              <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl shadow-xl z-50 py-2">
                <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-800">
                  <p className="text-xs text-slate-400 font-medium">Switch Active Role</p>
                </div>
                <button 
                  onClick={() => handleRoleChange('user')} 
                  className={`w-full text-left px-4 py-2 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center justify-between ${role === 'user' ? 'text-teal-600 dark:text-teal-400 bg-teal-50/20' : 'text-slate-600 dark:text-slate-400'}`}
                >
                  Individual Portal
                  {role === 'user' && <span className="w-1.5 h-1.5 rounded-full bg-teal-500"></span>}
                </button>
                <button 
                  onClick={() => handleRoleChange('professional')} 
                  className={`w-full text-left px-4 py-2 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center justify-between ${role === 'professional' ? 'text-teal-600 dark:text-teal-400 bg-teal-50/20' : 'text-slate-600 dark:text-slate-400'}`}
                >
                  Consultants Portal
                  {role === 'professional' && <span className="w-1.5 h-1.5 rounded-full bg-teal-500"></span>}
                </button>
                <button 
                  onClick={() => handleRoleChange('admin')} 
                  className={`w-full text-left px-4 py-2 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center justify-between ${role === 'admin' ? 'text-teal-600 dark:text-teal-400 bg-teal-50/20' : 'text-slate-600 dark:text-slate-400'}`}
                >
                  Executives Portal
                  {role === 'admin' && <span className="w-1.5 h-1.5 rounded-full bg-teal-500"></span>}
                </button>
                <button 
                  onClick={() => handleRoleChange('rights')} 
                  className={`w-full text-left px-4 py-2 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center justify-between ${role === 'rights' ? 'text-teal-600 dark:text-teal-400 bg-teal-50/20' : 'text-slate-600 dark:text-slate-400'}`}
                >
                  Basic Rights Info Portal
                  {role === 'rights' && <span className="w-1.5 h-1.5 rounded-full bg-teal-500"></span>}
                </button>
                <div className="border-t border-slate-100 dark:border-slate-800 my-1"></div>
                <button 
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 flex items-center gap-2"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Logout to Landing
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Primary body frame */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* Desktop Sidebar */}
        <aside className="hidden md:flex flex-col w-64 border-r border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shrink-0 justify-between transition-colors duration-200">
          <div className="flex flex-col gap-1">
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider px-3 mb-2">Navigation</span>
            {navItems.map((item, idx) => {
              const IconComponent = item.icon;
              return (
                <NavLink
                  key={idx}
                  to={item.path}
                  className={({ isActive }) => `flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive 
                      ? 'bg-teal-600 text-white shadow-xs' 
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-teal-600 dark:hover:text-teal-400'
                  }`}
                >
                  <IconComponent className="w-4 h-4" />
                  {item.name}
                </NavLink>
              );
            })}
          </div>
          
          <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-100 dark:border-slate-800 mt-auto">
            <p className="text-[10px] font-bold text-slate-400">Sahaay v0.1 Prototype</p>
            <p className="text-[9px] text-slate-400 dark:text-slate-500 mt-1 leading-normal font-semibold">Non-diagnostic system. Clinical oversight required.</p>
          </div>
        </aside>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden fixed inset-0 z-50 flex">
            <div className="fixed inset-0 bg-black/40" onClick={() => setMobileMenuOpen(false)}></div>
            <aside className="relative flex flex-col w-64 bg-white dark:bg-slate-900 p-4 h-full border-r border-slate-100 dark:border-slate-800 z-50 transition-colors duration-200">
              <div className="flex items-center justify-between mb-6">
                <span className="text-sm font-bold text-slate-800 dark:text-slate-100">Menu</span>
                <button onClick={() => setMobileMenuOpen(false)} className="p-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg">
                  <X className="w-5 h-5 text-slate-500" />
                </button>
              </div>
              <div className="flex flex-col gap-1">
                {navItems.map((item, idx) => {
                  const IconComponent = item.icon;
                  return (
                    <NavLink
                      key={idx}
                      to={item.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={({ isActive }) => `flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                        isActive 
                          ? 'bg-teal-600 text-white' 
                          : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-teal-600 dark:hover:text-teal-400'
                      }`}
                    >
                      <IconComponent className="w-4 h-4" />
                      {item.name}
                    </NavLink>
                  );
                })}
              </div>
            </aside>
          </div>
        )}

        {/* Main Content Pane */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 dark:text-slate-200">
          <div className="max-w-7xl mx-auto space-y-6">
            
            {/* Multilingual clinical disclaimer alert on User view */}
            {role === 'user' && (
              <div className="p-3 bg-amber-50/50 dark:bg-amber-950/20 rounded-xl border border-amber-100/50 dark:border-amber-900/40 flex items-start gap-2.5 text-amber-800 dark:text-amber-300 text-xs">
                <AlertTriangle className="w-4 h-4 shrink-0 text-amber-600 dark:text-amber-500 mt-0.5" />
                <div>
                  <span className="font-semibold">{t('disclaimer').split(':')[0]}:</span> {t('disclaimer').split(':').slice(1).join(':')}
                </div>
              </div>
            )}
            
            {children}
          </div>
        </main>
      </div>
      <ToastStack />
    </div>
  );
}
