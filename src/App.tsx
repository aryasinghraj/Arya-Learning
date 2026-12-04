import React, { Suspense, lazy } from 'react';
import { BookOpen, CheckSquare, FlaskConical, Home, User } from 'lucide-react';
import { AppProvider, useApp } from './context/AppContext';
import { OnboardingFlow } from './components/onboarding/OnboardingFlow';
import { StudentDashboard } from './components/dashboard/StudentDashboard';
import { LearningPlanView } from './components/dashboard/LearningPlanView';
import { BottomPillNav } from './components/ui/DesignPrimitives';
import { AssetIcon } from './components/ui/AssetIcon';
import { AITutorModal } from './components/ai/AITutorModal';
import { CompetitionsModal } from './components/gamification/CompetitionsModal';
import { MainTab } from './types';

const LearnSection = lazy(() => import('./components/learn/LearnSection').then((m) => ({ default: m.LearnSection })));
const VirtualLabSection = lazy(() => import('./components/lab/VirtualLabSection').then((m) => ({ default: m.VirtualLabSection })));
const ExamsSection = lazy(() => import('./components/exams/ExamsSection').then((m) => ({ default: m.ExamsSection })));
const ProfileAndAnalytics = lazy(() => import('./components/profile/ProfileAndAnalytics').then((m) => ({ default: m.ProfileAndAnalytics })));
const TeacherDashboard = lazy(() => import('./components/teacher/TeacherDashboard').then((m) => ({ default: m.TeacherDashboard })));
const AdminCMS = lazy(() => import('./components/admin/AdminCMS').then((m) => ({ default: m.AdminCMS })));

const ModuleFallback = () => (
  <div className="rounded-[28px] bg-white p-10 text-center shadow-soft text-xs font-bold text-[#6E6D7A]">
    Loading Arya Learning module...
  </div>
);

const MainWorkspace: React.FC = () => {
  const {
    stage,
    profile,
    activeTab,
    setActiveTab,
    showLearningPlan,
    setShowLearningPlan,
    setShowAITutor,
    setShowCompetitions
  } = useApp();

  if (stage !== 'ready') {
    return <OnboardingFlow />;
  }

  if (profile.role === 'teacher') {
    return (
      <Suspense fallback={<ModuleFallback />}>
        <TeacherDashboard />
      </Suspense>
    );
  }

  if (profile.role === 'admin') {
    return (
      <Suspense fallback={<ModuleFallback />}>
        <AdminCMS />
      </Suspense>
    );
  }

  const navItems: { id: MainTab; label: string; hi: string; icon: React.ReactNode }[] = [
    { id: 'home', label: 'Home', hi: 'होम', icon: <Home className="h-4 w-4" /> },
    { id: 'learn', label: 'Learn', hi: 'अध्ययन', icon: <BookOpen className="h-4 w-4" /> },
    { id: 'lab', label: 'Virtual Lab', hi: 'वर्चुअल लैब', icon: <FlaskConical className="h-4 w-4" /> },
    { id: 'exams', label: 'Exams', hi: 'परीक्षा', icon: <CheckSquare className="h-4 w-4" /> },
    { id: 'profile', label: 'Profile', hi: 'प्रोफ़ाइल', icon: <User className="h-4 w-4" /> }
  ];

  const handleTabSelect = (t: MainTab) => {
    setShowLearningPlan(false);
    setActiveTab(t);
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row max-w-7xl mx-auto md:gap-5 md:p-5">
      {/* Dark #0C0910 Desktop / Tablet Sidebar matching P7_01_Desktop_Dashboard */}
      <aside className="hidden md:flex md:w-60 shrink-0 flex-col justify-between rounded-[32px] bg-[#0C0910] p-4 text-white shadow-pill h-[calc(100vh-2.5rem)] sticky top-5">
        <div className="space-y-6">
          <div className="px-3 pt-3 text-center">
            <div className="text-base font-extrabold tracking-tight">✦ Arya</div>
            <div className="text-base font-extrabold tracking-tight">Learning</div>
          </div>

          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const active = activeTab === item.id && !showLearningPlan;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleTabSelect(item.id)}
                  className={`w-full flex items-center gap-3 rounded-full px-4 py-2.5 text-xs font-bold transition ${
                    active ? 'bg-[#EA9BFB] text-[#0C0910] shadow' : 'text-white/85 hover:bg-white/10'
                  }`}
                >
                  {item.icon}
                  <span>{profile.language === 'hi' ? item.hi : item.label}</span>
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setShowAITutor(true)}
              className="w-full flex items-center gap-3 rounded-full px-4 py-2.5 text-xs font-bold text-white/85 hover:bg-white/10 transition"
            >
              <AssetIcon name="robot" className="w-4 h-4 object-contain" />
              <span>{profile.language === 'hi' ? 'AI ट्यूटर' : 'AI Tutor'}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowCompetitions(true)}
              className="w-full flex items-center gap-3 rounded-full px-4 py-2.5 text-xs font-bold text-white/85 hover:bg-white/10 transition"
            >
              <AssetIcon name="trophy" className="w-4 h-4 object-contain" />
              <span>{profile.language === 'hi' ? 'प्रतियोगिता' : 'Compete'}</span>
            </button>
          </nav>
        </div>

        <div className="rounded-2xl bg-white/10 p-3 text-[11px] text-white/80">
          <strong className="text-white">{profile.activeBoard} · Class {profile.classLevel}</strong>
          <div>Mode: {profile.qualityMode}</div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 px-4 pt-4 md:px-0 md:pt-0">
        {activeTab === 'home' && (showLearningPlan ? <LearningPlanView /> : <StudentDashboard />)}

        {activeTab === 'learn' && (
          <Suspense fallback={<ModuleFallback />}>
            <LearnSection />
          </Suspense>
        )}

        {activeTab === 'lab' && (
          <Suspense fallback={<ModuleFallback />}>
            <VirtualLabSection />
          </Suspense>
        )}

        {activeTab === 'exams' && (
          <Suspense fallback={<ModuleFallback />}>
            <ExamsSection />
          </Suspense>
        )}

        {activeTab === 'profile' && (
          <Suspense fallback={<ModuleFallback />}>
            <ProfileAndAnalytics />
          </Suspense>
        )}
      </main>

      {/* Mobile Floating Black Pill Bottom Navigation with Raised Pink Active Tab */}
      <BottomPillNav activeTab={activeTab} onSelect={handleTabSelect} language={profile.language} />

      {/* Global Modals */}
      <AITutorModal />
      <CompetitionsModal />
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <MainWorkspace />
    </AppProvider>
  );
}

export default App;
