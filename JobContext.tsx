import React, { createContext, useContext, useState, useEffect } from 'react';
import { Job, JobApplication, ApplicationStatus } from '../types';
import { INITIAL_JOBS, INITIAL_APPLICATIONS } from '../data/mockData';
import { useAuth } from './AuthContext';

export type NavTab = 'search' | 'recommendations' | 'resume' | 'coverletter' | 'interview' | 'tracker';

interface JobContextType {
  jobs: Job[];
  applications: JobApplication[];
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
  selectedJobDetail: Job | null;
  setSelectedJobDetail: (job: Job | null) => void;
  selectedJobForAction: Job | null;
  setSelectedJobForAction: (job: Job | null) => void;
  applyToJob: (job: Job, notes?: string, coverLetter?: string) => boolean;
  updateApplicationStatus: (appId: string, status: ApplicationStatus) => void;
  updateApplicationDetails: (appId: string, updates: Partial<JobApplication>) => void;
  deleteApplication: (appId: string) => void;
  isApplied: (jobId: string) => boolean;
  getApplicationByJobId: (jobId: string) => JobApplication | undefined;
  navigateToFeature: (tab: NavTab, job?: Job) => void;
  savedJobIds: string[];
  toggleSaveJob: (jobId: string) => void;
}

const JobContext = createContext<JobContextType | undefined>(undefined);

const APPLICATIONS_KEY = 'talentai_applications';
const SAVED_JOBS_KEY = 'talentai_saved_jobs';

export const JobProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, setIsAuthModalOpen } = useAuth();
  const [jobs] = useState<Job[]>(INITIAL_JOBS);
  const [activeTab, setActiveTab] = useState<NavTab>('search');
  const [selectedJobDetail, setSelectedJobDetail] = useState<Job | null>(null);
  const [selectedJobForAction, setSelectedJobForAction] = useState<Job | null>(INITIAL_JOBS[0]);

  const [applications, setApplications] = useState<JobApplication[]>(() => {
    try {
      const saved = localStorage.getItem(APPLICATIONS_KEY);
      return saved ? JSON.parse(saved) : INITIAL_APPLICATIONS;
    } catch {
      return INITIAL_APPLICATIONS;
    }
  });

  const [savedJobIds, setSavedJobIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(SAVED_JOBS_KEY);
      return saved ? JSON.parse(saved) : ['job-1', 'job-2'];
    } catch {
      return ['job-1', 'job-2'];
    }
  });

  useEffect(() => {
    localStorage.setItem(APPLICATIONS_KEY, JSON.stringify(applications));
  }, [applications]);

  useEffect(() => {
    localStorage.setItem(SAVED_JOBS_KEY, JSON.stringify(savedJobIds));
  }, [savedJobIds]);

  const toggleSaveJob = (jobId: string) => {
    setSavedJobIds((prev) =>
      prev.includes(jobId) ? prev.filter((id) => id !== jobId) : [...prev, jobId]
    );
  };

  const isApplied = (jobId: string) => {
    if (!user) return false;
    return applications.some((app) => app.jobId === jobId && app.userId === user.id);
  };

  const getApplicationByJobId = (jobId: string) => {
    if (!user) return undefined;
    return applications.find((app) => app.jobId === jobId && app.userId === user.id);
  };

  const applyToJob = (job: Job, notes?: string, coverLetter?: string) => {
    if (!user) {
      setIsAuthModalOpen(true);
      return false;
    }

    if (isApplied(job.id)) {
      return false;
    }

    const newApp: JobApplication = {
      id: `app-${Date.now()}`,
      userId: user.id,
      jobId: job.id,
      jobTitle: job.title,
      company: job.company,
      companyLogo: job.companyLogo,
      location: job.location,
      salaryRange: job.salaryRange,
      appliedDate: new Date().toISOString().split('T')[0],
      status: 'Applied',
      notes: notes || 'Applied via TalentAI job portal.',
      coverLetter: coverLetter || '',
    };

    setApplications((prev) => [newApp, ...prev]);
    return true;
  };

  const updateApplicationStatus = (appId: string, status: ApplicationStatus) => {
    setApplications((prev) =>
      prev.map((app) => (app.id === appId ? { ...app, status } : app))
    );
  };

  const updateApplicationDetails = (appId: string, updates: Partial<JobApplication>) => {
    setApplications((prev) =>
      prev.map((app) => (app.id === appId ? { ...app, ...updates } : app))
    );
  };

  const deleteApplication = (appId: string) => {
    setApplications((prev) => prev.filter((app) => app.id !== appId));
  };

  const navigateToFeature = (tab: NavTab, job?: Job) => {
    if (job) {
      setSelectedJobForAction(job);
    }
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <JobContext.Provider
      value={{
        jobs,
        applications: user ? applications.filter((a) => a.userId === user.id) : [],
        activeTab,
        setActiveTab,
        selectedJobDetail,
        setSelectedJobDetail,
        selectedJobForAction,
        setSelectedJobForAction,
        applyToJob,
        updateApplicationStatus,
        updateApplicationDetails,
        deleteApplication,
        isApplied,
        getApplicationByJobId,
        navigateToFeature,
        savedJobIds,
        toggleSaveJob,
      }}
    >
      {children}
    </JobContext.Provider>
  );
};

export const useJobs = () => {
  const context = useContext(JobContext);
  if (!context) {
    throw new Error('useJobs must be used within a JobProvider');
  }
  return context;
};
