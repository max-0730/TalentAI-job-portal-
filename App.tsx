import React from 'react';
import { AuthProvider } from './context/AuthContext';
import { JobProvider, useJobs } from './context/JobContext';
import { Navbar } from './components/Navbar';
import { JobSearch } from './components/JobSearch';
import { ResumeAnalyzer } from './components/ResumeAnalyzer';
import { JobRecommendations } from './components/JobRecommendations';
import { CoverLetterGenerator } from './components/CoverLetterGenerator';
import { InterviewPrep } from './components/InterviewPrep';
import { ApplicationTracker } from './components/ApplicationTracker';
import { JobDetailModal } from './components/JobDetailModal';
import { AuthModal } from './components/AuthModal';
import { ProfileModal } from './components/ProfileModal';
import { GoogleAccountChooser } from './components/GoogleAccountChooser';
import { Briefcase, Sparkles, Shield, ArrowUp } from 'lucide-react';

const MainContent: React.FC = () => {
  const { activeTab, setActiveTab } = useJobs();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {activeTab === 'search' && <JobSearch />}
        {activeTab === 'resume' && <ResumeAnalyzer />}
        {activeTab === 'recommendations' && <JobRecommendations />}
        {activeTab === 'coverletter' && <CoverLetterGenerator />}
        {activeTab === 'interview' && <InterviewPrep />}
        {activeTab === 'tracker' && <ApplicationTracker />}
      </main>

      {/* Global Modals */}
      <JobDetailModal />
      <AuthModal />
      <ProfileModal />
      <GoogleAccountChooser />

      {/* Minimal Enterprise Footer */}
      <footer className="mt-auto border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold text-xs">
                AI
              </div>
              <span className="font-bold text-sm text-slate-800">TalentAI Job Portal</span>
              <span className="text-xs text-slate-400">&bull; All 6 Core AI Career Modules</span>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-500">
              <button
                onClick={() => setActiveTab('search')}
                className="hover:text-indigo-600 transition-colors"
              >
                AI Job Search
              </button>
              <button
                onClick={() => setActiveTab('resume')}
                className="hover:text-indigo-600 transition-colors"
              >
                Resume Analyzer
              </button>
              <button
                onClick={() => setActiveTab('recommendations')}
                className="hover:text-indigo-600 transition-colors"
              >
                Recommendations
              </button>
              <button
                onClick={() => setActiveTab('coverletter')}
                className="hover:text-indigo-600 transition-colors"
              >
                Cover Letter
              </button>
              <button
                onClick={() => setActiveTab('interview')}
                className="hover:text-indigo-600 transition-colors"
              >
                Interview Prep
              </button>
              <button
                onClick={() => setActiveTab('tracker')}
                className="hover:text-indigo-600 transition-colors"
              >
                Application Tracker
              </button>
            </div>

            <p className="text-xs text-slate-400">
              &copy; {new Date().getFullYear()} TalentAI. Powered by Gemini.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <JobProvider>
        <MainContent />
      </JobProvider>
    </AuthProvider>
  );
}
