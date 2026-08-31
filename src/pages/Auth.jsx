import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { ShieldCheck, Mail, User, ArrowRight, ArrowLeft } from 'lucide-react';

export default function Auth() {
  const { setRole, setUserName, setUserEmail, setIsLoggedIn, showToast, t } = useContext(AppContext);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedRole, setSelectedRole] = useState('user');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      showToast('Please enter your name.', 'error');
      return;
    }
    if (!email.trim()) {
      showToast('Please enter your email.', 'error');
      return;
    }

    setUserName(name);
    setUserEmail(email);
    setRole(selectedRole);
    setIsLoggedIn(true);

    showToast(`Welcome, ${name}! Signed in successfully.`, 'success');

    if (selectedRole === 'user') navigate('/user/dashboard');
    else if (selectedRole === 'professional') navigate('/prof/dashboard');
    else navigate('/admin/dashboard');
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-[80vh] flex flex-col justify-center px-4 py-8 transition-colors duration-200">
      <div className="max-w-md w-full mx-auto bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-md">
        
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-1 bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-400 px-3 py-1 rounded-full text-[10px] font-semibold mb-3 border border-teal-100 dark:border-teal-900">
            <ShieldCheck className="w-3.5 h-3.5" />
            Trauma-Informed Secure Portal
          </div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">Access Sahaay</h2>
          <p className="text-[11px] text-slate-400 mt-1">{t('tagline')}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          
          {/* Name Input */}
          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Your Name</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-450">
                <User className="w-4 h-4" />
              </span>
              <input 
                type="text" 
                value={name} 
                onChange={e => setName(e.target.value)}
                placeholder="e.g. Rajesh Kumar or Dr. Ananya Sharma" 
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-teal-500"
                required
              />
            </div>
          </div>

          {/* Email Input */}
          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Email Address</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-450">
                <Mail className="w-4 h-4" />
              </span>
              <input 
                type="email" 
                value={email} 
                onChange={e => setEmail(e.target.value)}
                placeholder="email@example.com" 
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-teal-500"
                required
              />
            </div>
          </div>

          {/* Role Selection Option */}
          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">Select Account Role</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                { id: 'user', label: 'Individual' },
                { id: 'professional', label: 'Consultant' },
                { id: 'admin', label: 'Executive' },
                { id: 'rights', label: 'Basic Rights Info' }
              ].map((roleOption) => (
                <button
                  key={roleOption.id}
                  type="button"
                  onClick={() => setSelectedRole(roleOption.id)}
                  className={`py-3 px-1 rounded-xl border text-center text-[9px] font-bold transition-all cursor-pointer ${
                    selectedRole === roleOption.id 
                      ? 'border-teal-500 bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-400' 
                      : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:border-teal-350'
                  }`}
                >
                  {roleOption.label}
                </button>
              ))}
            </div>
          </div>

          {/* Submit */}
          <button 
            type="submit" 
            className="w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold py-3 px-4 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 text-xs flex items-center justify-center gap-1.5 cursor-pointer"
          >
            Launch Session Workspace
            <ArrowRight className="w-4 h-4" />
          </button>

        </form>

        <button 
          onClick={() => navigate('/')} 
          className="w-full text-center text-[10px] font-bold text-slate-400 hover:underline mt-6 flex items-center justify-center gap-1"
        >
          <ArrowLeft className="w-3 h-3" />
          Back to landing
        </button>

      </div>
    </div>
  );
}
