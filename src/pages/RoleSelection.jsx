import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { User, ShieldAlert, Cpu, ChevronRight, Scale } from 'lucide-react';

export default function RoleSelection() {
  const { setRole, showToast, t } = useContext(AppContext);
  const navigate = useNavigate();

  const handleRoleSelection = (selectedRole) => {
    setRole(selectedRole);
    showToast(`Simulation loaded in ${selectedRole.toUpperCase()} view.`, 'success');
    if (selectedRole === 'user') {
      navigate('/user/dashboard');
    } else if (selectedRole === 'professional') {
      navigate('/prof/dashboard');
    } else if (selectedRole === 'rights') {
      navigate('/rights/dashboard');
    } else {
      navigate('/admin/dashboard');
    }
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-[80vh] flex flex-col justify-center px-4 py-8 transition-colors duration-200">
      <div className="max-w-7xl mx-auto w-full text-center space-y-8 animate-slide-in">
        
        <div className="space-y-3">
          <h2 className="text-xl md:text-2xl font-black text-slate-800 dark:text-slate-100 tracking-tight">{t('roleTitle')}</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-lg mx-auto leading-relaxed">
            {t('roleDesc')}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4 text-left">
          
          {/* INDIVIDUAL CARD */}
          <div 
            onClick={() => handleRoleSelection('user')}
            className="group bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-teal-200 dark:hover:border-teal-900 transition-all duration-300 cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-teal-50 dark:bg-teal-950/40 text-teal-600 dark:text-teal-400 flex items-center justify-center mb-6 group-hover:bg-teal-500 group-hover:text-white transition-colors duration-300">
                <User className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 mb-2">{t('roleInd')}</h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
                {t('roleIndDesc')}
              </p>
            </div>
            <div className="flex items-center text-xs font-bold text-teal-600 dark:text-teal-400 group-hover:text-teal-700 dark:group-hover:text-teal-300 mt-auto">
              {t('launchWorkspace')} <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* CONSULTANTS CARD */}
          <div 
            onClick={() => handleRoleSelection('professional')}
            className="group bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-teal-200 dark:hover:border-teal-900 transition-all duration-300 cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-teal-50 dark:bg-teal-950/40 text-teal-600 dark:text-teal-400 flex items-center justify-center mb-6 group-hover:bg-teal-500 group-hover:text-white transition-colors duration-300">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 mb-2">{t('roleProf')}</h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
                {t('roleProfDesc')}
              </p>
            </div>
            <div className="flex items-center text-xs font-bold text-teal-600 dark:text-teal-400 group-hover:text-teal-700 dark:group-hover:text-teal-300 mt-auto">
              {t('launchWorkspace')} <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* EXECUTIVES CARD */}
          <div 
            onClick={() => handleRoleSelection('admin')}
            className="group bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-teal-200 dark:hover:border-teal-900 transition-all duration-300 cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-teal-50 dark:bg-teal-950/40 text-teal-600 dark:text-teal-400 flex items-center justify-center mb-6 group-hover:bg-teal-500 group-hover:text-white transition-colors duration-300">
                <Cpu className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 mb-2">{t('roleAdmin')}</h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
                {t('roleAdminDesc')}
              </p>
            </div>
            <div className="flex items-center text-xs font-bold text-teal-600 dark:text-teal-400 group-hover:text-teal-700 dark:group-hover:text-teal-300 mt-auto">
              {t('launchWorkspace')} <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* RIGHTS PROVIDER CARD */}
          <div 
            onClick={() => handleRoleSelection('rights')}
            className="group bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-teal-200 dark:hover:border-teal-900 transition-all duration-300 cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-teal-50 dark:bg-teal-950/40 text-teal-600 dark:text-teal-400 flex items-center justify-center mb-6 group-hover:bg-teal-500 group-hover:text-white transition-colors duration-300">
                <Scale className="w-6 h-6" />
              </div>
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 mb-2">{t('roleRights')}</h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
                {t('roleRightsDesc')}
              </p>
            </div>
            <div className="flex items-center text-xs font-bold text-teal-600 dark:text-teal-400 group-hover:text-teal-700 dark:group-hover:text-teal-300 mt-auto">
              {t('launchWorkspace')} <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
