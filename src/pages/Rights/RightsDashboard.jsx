import React, { useState, useContext } from 'react';
import { AppContext } from '../../context/AppContext';
import { 
  FileText, ShieldCheck, Scale, AlertTriangle, Plus, 
  Trash2, Globe, Send, PhoneCall, BookOpen, Download
} from 'lucide-react';

export default function RightsDashboard() {
  const { showToast, language } = useContext(AppContext);
  
  // Simulated list of legal guidelines
  const [guidelines, setGuidelines] = useState([
    {
      id: 'guide-1',
      category: 'Legal Protection',
      title: 'Mandatory FIR Registration (Section 4 of POA Act)',
      desc: 'Officer-in-charge is legally required to record information regarding atrocities immediately. Any willful neglect of duty by public servants leads to imprisonment of 6 to 12 months.',
      publishedDate: '2026-08-28',
      downloads: 412
    },
    {
      id: 'guide-2',
      category: 'Compensation Scale',
      title: 'Victim Relief Scales (Annexure-I of Rules)',
      desc: 'Relief amounts vary from ₹1,00,000 to ₹8,25,000 depending on the nature of the atrocity. 25% is released upon FIR registration, 50% after chargesheeting, and 25% upon court conviction.',
      publishedDate: '2026-08-27',
      downloads: 689
    },
    {
      id: 'guide-3',
      category: 'Legal Aid & Protection',
      title: 'Witness & Victim Protection Protocols',
      desc: 'Victims and witnesses are entitled to free travel allowance, food expenses, and security details during investigation and trials. Relocation assistance and weapon licenses are provided upon risk assessment.',
      publishedDate: '2026-08-25',
      downloads: 245
    }
  ]);

  // Form states
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newCategory, setNewCategory] = useState('Legal Protection');

  const handlePublish = (e) => {
    e.preventDefault();
    if (!newTitle.trim() || !newDesc.trim()) {
      showToast('Please fill in all fields.', 'error');
      return;
    }

    const newGuide = {
      id: `guide-${Date.now()}`,
      category: newCategory,
      title: newTitle,
      desc: newDesc,
      publishedDate: new Date().toISOString().split('T')[0],
      downloads: 0
    };

    setGuidelines([newGuide, ...guidelines]);
    setNewTitle('');
    setNewDesc('');
    showToast('Guidance resource published successfully to all portals.', 'success');
  };

  const handleDelete = (id) => {
    setGuidelines(guidelines.filter(g => g.id !== id));
    showToast('Resource removed.', 'info');
  };

  return (
    <div className="space-y-6">
      
      {/* Title Header */}
      <div>
        <h2 className="text-xl md:text-2xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight flex items-center gap-2">
          <Scale className="w-6 h-6 text-teal-600 dark:text-teal-400" />
          {language === 'hi' ? 'मूलभूत अधिकार एवं कानूनी सहायता प्रदाता' : language === 'mr' ? 'मूलभूत हक्क आणि कायदेशीर मदत प्रदाता' : 'Basic Rights & Legal Aid Portal'}
        </h2>
        <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5">
          Publish legal protections, victim compensation scales, and safety guidelines for victims of atrocities.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Guidelines Manager */}
        <div className="lg:col-span-2 space-y-6">
          
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-205 flex items-center justify-between">
              <span>Published Protective Guidelines</span>
              <span className="px-2.5 py-0.5 bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-400 border border-teal-100 dark:border-teal-900 text-[10px] rounded-full font-bold">
                {guidelines.length} Active Resources
              </span>
            </h3>

            <div className="space-y-4">
              {guidelines.map((guide) => (
                <div 
                  key={guide.id} 
                  className="p-5 bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 rounded-xl relative hover:shadow-xs transition-shadow"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider ${
                      guide.category === 'Compensation Scale'
                        ? 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-450 border border-emerald-100 dark:border-emerald-900/60'
                        : 'bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-400 border border-teal-100 dark:border-teal-900/60'
                    }`}>
                      {guide.category}
                    </span>
                    <span className="text-[9px] text-slate-400 dark:text-slate-500">Published: {guide.publishedDate}</span>
                  </div>

                  <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">{guide.title}</h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">{guide.desc}</p>
                  
                  <div className="flex items-center gap-4 mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/60 text-[9px] font-bold text-slate-400 dark:text-slate-500">
                    <span className="flex items-center gap-1">
                      <Download className="w-3.5 h-3.5" />
                      {guide.downloads} Downloads
                    </span>
                    <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                      <Globe className="w-3.5 h-3.5" />
                      Visible Platform-Wide
                    </span>
                  </div>

                  <button 
                    onClick={() => handleDelete(guide.id)}
                    className="absolute top-4 right-4 p-2 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-lg cursor-pointer transition-all"
                    title="Remove resource"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: Publish Form & Schemes overview */}
        <div className="space-y-6">
          
          {/* Publish Form */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-teal-600 dark:text-teal-400">
              <Plus className="w-5 h-5" />
              <h4 className="font-bold text-slate-800 dark:text-slate-200 text-xs">Publish New Resource</h4>
            </div>

            <form onSubmit={handlePublish} className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Category</label>
                <select 
                  value={newCategory}
                  onChange={e => setNewCategory(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 rounded-xl text-xs focus:outline-none"
                >
                  <option value="Legal Protection">Legal Protection</option>
                  <option value="Compensation Scale">Compensation Scale</option>
                  <option value="Legal Aid & Contact">Legal Aid & Contact</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Resource Title</label>
                <input 
                  type="text" 
                  value={newTitle}
                  onChange={e => setNewTitle(e.target.value)}
                  placeholder="e.g. Special Courts for Speed Trials"
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-teal-500"
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Description Guidelines</label>
                <textarea 
                  value={newDesc}
                  onChange={e => setNewDesc(e.target.value)}
                  placeholder="Explain legal provisions or steps to apply for compensation..."
                  className="w-full h-24 px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-teal-500"
                  required
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs rounded-xl shadow-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                Publish to Directory
              </button>
            </form>
          </div>

          {/* Quick Legal Help Contacts Directory */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-3">
            <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
              <BookOpen className="w-5 h-5 animate-pulse" />
              <h4 className="text-[10px] font-bold uppercase tracking-wider">Rights Assistance Directory</h4>
            </div>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-relaxed">
              Maintain active listings for legal protection cells and witness welfare units:
            </p>
            <div className="bg-slate-50 dark:bg-slate-800 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-[9px] font-bold font-mono text-slate-600 dark:text-slate-350 space-y-2">
              <div>
                <p className="text-teal-600 dark:text-teal-400">🚨 National Helpline for SC/ST</p>
                <p>• Phone: 14566 (24/7 Helpline)</p>
              </div>
              <div className="border-t border-slate-200 dark:border-slate-700 pt-1.5">
                <p className="text-teal-600 dark:text-teal-400">⚖️ District Legal Services (DLSA)</p>
                <p>• Free legal aid and advice panels.</p>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
