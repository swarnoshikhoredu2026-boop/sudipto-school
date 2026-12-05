import React, { useState } from 'react';
import { ShieldCheck, GraduationCap, Users, X, Sparkles, ArrowRight } from 'lucide-react';
import { PortalTab, UserRole } from './types/school';
import { useSchool } from './context/SchoolContext';

// Public Website Components (owned by public-ui)
import { SchoolHomepage } from './components/public/SchoolHomepage';
import { OnlineAdmissionModal } from './components/public/OnlineAdmissionModal';
import { PublicResultModal } from './components/public/PublicResultModal';

// Admin & Operations Portal Components (owned by portal-admin)
import { PortalLayout } from './components/admin/PortalLayout';
import { DashboardOverview } from './components/admin/DashboardOverview';
import { AdmissionsManager } from './components/admin/AdmissionsManager';
import { FeesManager } from './components/admin/FeesManager';
import { LibraryManager } from './components/admin/LibraryManager';
import { AdminCmsPanel } from './components/admin/AdminCmsPanel';
import { AutomationCenter } from './components/admin/AutomationCenter';

// Academic Portal Components (owned by portal-academic)
import { StudentsView } from './components/academic/StudentsView';
import { AttendanceView } from './components/academic/AttendanceView';
import { GradingView } from './components/academic/GradingView';
import { RoutineView } from './components/academic/RoutineView';
import { StudentIdCardsView } from './components/academic/StudentIdCardsView';

export function App() {
  const { settings } = useSchool();
  const [viewMode, setViewMode] = useState<'public' | 'portal'>('public');
  const [role, setRole] = useState<UserRole>('admin');
  const [activeTab, setActiveTab] = useState<PortalTab>('dashboard');

  // Public Modals
  const [admissionOpen, setAdmissionOpen] = useState(false);
  const [resultOpen, setResultOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);

  const handleLoginAs = (selectedRole: UserRole) => {
    setRole(selectedRole);
    setActiveTab(selectedRole === 'student' ? 'routine' : 'dashboard');
    setLoginOpen(false);
    setViewMode('portal');
  };

  const handleLogout = () => {
    setViewMode('public');
    setActiveTab('dashboard');
  };

  const renderPortalTab = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardOverview onNavigate={setActiveTab} />;
      case 'admissions':
        return <AdmissionsManager />;
      case 'students':
        return <StudentsView />;
      case 'attendance':
        return <AttendanceView />;
      case 'grading':
        return <GradingView />;
      case 'fees':
        return <FeesManager />;
      case 'routine':
        return <RoutineView />;
      case 'idcards':
        return <StudentIdCardsView />;
      case 'library':
        return <LibraryManager />;
      case 'cms':
        return <AdminCmsPanel />;
      case 'automation':
        return <AutomationCenter />;
      default:
        return <DashboardOverview onNavigate={setActiveTab} />;
    }
  };

  if (viewMode === 'portal') {
    return (
      <PortalLayout
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        role={role}
        onChangeRole={setRole}
        onLogout={handleLogout}
        onBackToWebsite={() => setViewMode('public')}
      >
        {renderPortalTab()}
      </PortalLayout>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <SchoolHomepage
        onOpenAdmission={() => setAdmissionOpen(true)}
        onOpenResult={() => setResultOpen(true)}
        onOpenLogin={() => setLoginOpen(true)}
      />

      <OnlineAdmissionModal
        isOpen={admissionOpen}
        onClose={() => setAdmissionOpen(false)}
      />

      <PublicResultModal
        isOpen={resultOpen}
        onClose={() => setResultOpen(false)}
      />

      {/* Portal / Staff Demo Login Modal */}
      {loginOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-lg rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden">
            <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-800 px-6 py-5 text-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/20 border border-amber-300/30 text-amber-300">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold leading-tight">
                      ডিজিটাল পোর্টাল লগইন
                    </h2>
                    <p className="text-xs text-emerald-100">
                      {settings.nameBn} — অটোমেটেড ERP সিস্টেম
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setLoginOpen(false)}
                  className="rounded-lg p-1.5 text-emerald-100 hover:bg-white/10 hover:text-white transition"
                  aria-label="বন্ধ করুন"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-3">
              <p className="text-sm text-slate-600 mb-4">
                ডেমো অ্যাক্সেসের জন্য নিচের যেকোনো একটি ভূমিকা (Role) নির্বাচন করে এক ক্লিকে পোর্টালে প্রবেশ করুন:
              </p>

              <button
                onClick={() => handleLoginAs('admin')}
                className="w-full group flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-left hover:border-emerald-500 hover:bg-emerald-50/60 transition"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800 group-hover:bg-emerald-700 group-hover:text-white transition">
                    <ShieldCheck className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900">
                      প্রধান শিক্ষক / অ্যাডমিন
                    </div>
                    <div className="text-xs text-slate-600">
                      সম্পূর্ণ নিয়ন্ত্রণ: ভর্তি অনুমোদন, ব্যাচ ফি, লাইব্রেরি, CMS ও অটোমেশন সেন্টার
                    </div>
                  </div>
                </div>
                <ArrowRight className="h-5 w-5 text-slate-400 group-hover:text-emerald-700 group-hover:translate-x-0.5 transition" />
              </button>

              <button
                onClick={() => handleLoginAs('teacher')}
                className="w-full group flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-left hover:border-amber-500 hover:bg-amber-50/60 transition"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-800 group-hover:bg-amber-600 group-hover:text-white transition">
                    <GraduationCap className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900">
                      শ্রেণিশিক্ষক পোর্টাল
                    </div>
                    <div className="text-xs text-slate-600">
                      ডিজিটাল হাজিরা, NCTB গ্রেডিং, মার্কশিট তৈরি ও ক্লাস রুটিন ব্যবস্থাপনা
                    </div>
                  </div>
                </div>
                <ArrowRight className="h-5 w-5 text-slate-400 group-hover:text-amber-700 group-hover:translate-x-0.5 transition" />
              </button>

              <button
                onClick={() => handleLoginAs('student')}
                className="w-full group flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-left hover:border-teal-500 hover:bg-teal-50/60 transition"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-800 group-hover:bg-teal-700 group-hover:text-white transition">
                    <Users className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900">
                      শিক্ষার্থী ও অভিভাবক পোর্টাল
                    </div>
                    <div className="text-xs text-slate-600">
                      ক্লাস রুটিন, আইডি কার্ড, পরীক্ষার ফলাফল, ফি স্ট্যাটাস ও লাইব্রেরি তথ্য
                    </div>
                  </div>
                </div>
                <ArrowRight className="h-5 w-5 text-slate-400 group-hover:text-teal-700 group-hover:translate-x-0.5 transition" />
              </button>
            </div>

            <div className="bg-slate-50 px-6 py-3 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
              <span>সকল ডেটা ব্রাউজারের LocalStorage-এ সংরক্ষিত হয়</span>
              <button
                onClick={() => setLoginOpen(false)}
                className="font-medium text-slate-700 hover:text-slate-900"
              >
                বাতিল করুন
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
