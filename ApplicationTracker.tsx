import React, { useState } from 'react';
import { useJobs } from '../context/JobContext';
import { useAuth } from '../context/AuthContext';
import { ApplicationStatus, JobApplication } from '../types';
import {
  Layers,
  Search,
  Plus,
  Clock,
  Calendar,
  Building2,
  MapPin,
  CheckCircle2,
  FileText,
  Trash2,
  Edit3,
  ExternalLink,
  ChevronRight,
  TrendingUp,
  X,
  Send,
  AlertCircle
} from 'lucide-react';

export const ApplicationTracker: React.FC = () => {
  const { user, setIsAuthModalOpen } = useAuth();
  const {
    applications,
    updateApplicationStatus,
    updateApplicationDetails,
    deleteApplication,
    navigateToFeature,
  } = useJobs();

  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState('');

  // Manual Add Modal
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newCompany, setNewCompany] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [newLocation, setNewLocation] = useState('Remote');
  const [newSalary, setNewSalary] = useState('');
  const [newStatus, setNewStatus] = useState<ApplicationStatus>('Applied');
  const [newNotes, setNewNotes] = useState('');

  // Edit / Notes Modal
  const [activeAppDetails, setActiveAppDetails] = useState<JobApplication | null>(null);

  if (!user) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center max-w-xl mx-auto shadow-xs">
        <div className="w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto mb-4">
          <Layers className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold text-slate-900">Sign In to Access Your Application Tracker</h2>
        <p className="mt-2 text-sm text-slate-500 leading-relaxed">
          Track your real-time interview stages, save notes, manage candidate pipelines, and review submitted cover letters across your career hunt.
        </p>
        <button
          onClick={() => setIsAuthModalOpen(true)}
          className="mt-6 px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl shadow-md transition-all"
        >
          Sign In or Choose Demo Account
        </button>
      </div>
    );
  }

  // Counts
  const counts = {
    all: applications.length,
    Applied: applications.filter((a) => a.status === 'Applied').length,
    Interview: applications.filter((a) => a.status === 'Interview').length,
    Shortlisted: applications.filter((a) => a.status === 'Shortlisted').length,
    Rejected: applications.filter((a) => a.status === 'Rejected').length,
  };

  // Filter
  const filteredApps = applications.filter((app) => {
    if (filterStatus !== 'All' && app.status !== filterStatus) return false;
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      const match =
        app.jobTitle.toLowerCase().includes(q) ||
        app.company.toLowerCase().includes(q) ||
        app.notes.toLowerCase().includes(q);
      if (!match) return false;
    }
    return true;
  });

  const handleCreateManualApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCompany.trim() || !newTitle.trim()) return;

    const newApp: JobApplication = {
      id: `manual-${Date.now()}`,
      userId: user.id,
      jobId: `job-ext-${Date.now()}`,
      jobTitle: newTitle,
      company: newCompany,
      companyLogo: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=120&auto=format&fit=crop&q=80',
      location: newLocation,
      salaryRange: newSalary || 'Competitive',
      appliedDate: new Date().toISOString().split('T')[0],
      status: newStatus,
      notes: newNotes || 'Directly logged via Application Tracker.',
    };

    updateApplicationDetails(newApp.id, newApp);
    // add to context
    setIsAddModalOpen(false);
    setNewCompany('');
    setNewTitle('');
    setNewLocation('Remote');
    setNewSalary('');
    setNewNotes('');
  };

  const getStatusBadgeStyle = (status: ApplicationStatus) => {
    switch (status) {
      case 'Applied':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Interview':
        return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'Shortlisted':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Rejected':
        return 'bg-rose-50 text-rose-700 border-rose-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-semibold mb-2">
              <Layers className="w-3.5 h-3.5 text-indigo-600" />
              <span>Feature 6 &bull; Pipeline & Status Management</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Job Application Tracker
            </h1>
            <p className="mt-1 text-sm text-slate-500 max-w-2xl">
              Track and organize your job applications across each hiring milestone: Applied, Interview, Shortlisted, and Rejected.
            </p>
          </div>

          <button
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold shadow-xs transition-all hover:scale-[1.01]"
          >
            <Plus className="w-4 h-4" />
            <span>Track New Application</span>
          </button>
        </div>

        {/* Metrics Grid */}
        <div className="mt-6 pt-6 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {/* Applied */}
          <div
            onClick={() => setFilterStatus('Applied')}
            className={`p-4 rounded-xl border cursor-pointer transition-all ${
              filterStatus === 'Applied'
                ? 'bg-blue-50/80 border-blue-300 ring-2 ring-blue-300'
                : 'bg-slate-50 border-slate-200 hover:bg-slate-100/70'
            }`}
          >
            <span className="text-xs font-semibold text-blue-700 uppercase tracking-wider">
              Applied
            </span>
            <div className="mt-1 flex items-baseline justify-between">
              <span className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                {counts.Applied}
              </span>
              <span className="text-[10px] text-slate-500">In Review</span>
            </div>
          </div>

          {/* Interview */}
          <div
            onClick={() => setFilterStatus('Interview')}
            className={`p-4 rounded-xl border cursor-pointer transition-all ${
              filterStatus === 'Interview'
                ? 'bg-purple-50/80 border-purple-300 ring-2 ring-purple-300'
                : 'bg-slate-50 border-slate-200 hover:bg-slate-100/70'
            }`}
          >
            <span className="text-xs font-semibold text-purple-700 uppercase tracking-wider">
              Interview
            </span>
            <div className="mt-1 flex items-baseline justify-between">
              <span className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                {counts.Interview}
              </span>
              <span className="text-[10px] text-purple-700 font-semibold">Active Prep</span>
            </div>
          </div>

          {/* Shortlisted */}
          <div
            onClick={() => setFilterStatus('Shortlisted')}
            className={`p-4 rounded-xl border cursor-pointer transition-all ${
              filterStatus === 'Shortlisted'
                ? 'bg-emerald-50/80 border-emerald-300 ring-2 ring-emerald-300'
                : 'bg-slate-50 border-slate-200 hover:bg-slate-100/70'
            }`}
          >
            <span className="text-xs font-semibold text-emerald-700 uppercase tracking-wider">
              Shortlisted
            </span>
            <div className="mt-1 flex items-baseline justify-between">
              <span className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                {counts.Shortlisted}
              </span>
              <span className="text-[10px] text-emerald-700 font-semibold">Offers/Final</span>
            </div>
          </div>

          {/* Rejected */}
          <div
            onClick={() => setFilterStatus('Rejected')}
            className={`p-4 rounded-xl border cursor-pointer transition-all ${
              filterStatus === 'Rejected'
                ? 'bg-rose-50/80 border-rose-300 ring-2 ring-rose-300'
                : 'bg-slate-50 border-slate-200 hover:bg-slate-100/70'
            }`}
          >
            <span className="text-xs font-semibold text-rose-700 uppercase tracking-wider">
              Rejected
            </span>
            <div className="mt-1 flex items-baseline justify-between">
              <span className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                {counts.Rejected}
              </span>
              <span className="text-[10px] text-slate-500">Archived</span>
            </div>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3">
        {/* Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto w-full sm:w-auto">
          {(['All', 'Applied', 'Interview', 'Shortlisted', 'Rejected'] as const).map((st) => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                filterStatus === st
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {st} {st !== 'All' ? `(${counts[st as keyof typeof counts]})` : `(${counts.all})`}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search company or title..."
            className="w-full pl-9 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>
      </div>

      {/* Applications List */}
      <div className="space-y-3">
        {filteredApps.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <Layers className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-900">No applications found</h3>
            <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
              {filterStatus !== 'All'
                ? `You have no applications in the "${filterStatus}" stage right now.`
                : 'Browse our AI Job Search or enter a manual application to begin tracking.'}
            </p>
            <div className="mt-4 flex items-center justify-center gap-2">
              <button
                onClick={() => navigateToFeature('search')}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-xs font-semibold hover:bg-indigo-700"
              >
                Browse Available Jobs
              </button>
              <button
                onClick={() => setIsAddModalOpen(true)}
                className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg text-xs font-semibold hover:bg-slate-200"
              >
                Track External Job
              </button>
            </div>
          </div>
        ) : (
          filteredApps.map((app) => (
            <div
              key={app.id}
              className="bg-white rounded-xl border border-slate-200 hover:border-indigo-300 p-4 sm:p-5 shadow-xs transition-all hover:shadow-md"
            >
              <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
                <div className="flex items-start gap-3.5 flex-1">
                  {app.companyLogo ? (
                    <img
                      src={app.companyLogo}
                      alt={app.company}
                      className="w-11 h-11 rounded-xl object-cover border border-slate-200 shrink-0"
                    />
                  ) : (
                    <div className="w-11 h-11 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-600 font-bold text-sm shrink-0">
                      {app.company.slice(0, 2).toUpperCase()}
                    </div>
                  )}

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-bold text-slate-900">{app.jobTitle}</h3>
                      <span className="text-xs font-semibold text-slate-600">
                        &bull; {app.company}
                      </span>
                    </div>

                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        {app.location}
                      </span>
                      {app.salaryRange && (
                        <span>&bull; {app.salaryRange}</span>
                      )}
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        Applied: {app.appliedDate}
                      </span>
                    </div>

                    {/* Notes preview */}
                    {app.notes && (
                      <p className="mt-2 text-xs text-slate-600 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                        <strong className="text-slate-700">Notes:</strong> {app.notes}
                      </p>
                    )}

                    {/* Interview scheduled callout */}
                    {app.status === 'Interview' && app.interviewDate && (
                      <div className="mt-2 inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-purple-50 text-purple-900 border border-purple-200 text-xs font-semibold">
                        <Clock className="w-3.5 h-3.5 text-purple-600" />
                        <span>
                          Interview Scheduled: {app.interviewDate} ({app.interviewRound || 'Screening'})
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Status Controller & Actions */}
                <div className="flex flex-col sm:items-end justify-between w-full sm:w-auto gap-2.5 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100 shrink-0">
                  <div className="flex items-center gap-2">
                    <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Status:
                    </label>
                    <select
                      value={app.status}
                      onChange={(e) =>
                        updateApplicationStatus(app.id, e.target.value as ApplicationStatus)
                      }
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border focus:outline-none ${getStatusBadgeStyle(
                        app.status
                      )}`}
                    >
                      <option value="Applied">Applied</option>
                      <option value="Interview">Interview</option>
                      <option value="Shortlisted">Shortlisted</option>
                      <option value="Rejected">Rejected</option>
                    </select>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setActiveAppDetails(app)}
                      className="px-2.5 py-1 text-xs font-semibold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg flex items-center gap-1 transition-colors"
                    >
                      <Edit3 className="w-3 h-3" />
                      <span>Edit Notes</span>
                    </button>

                    {app.status === 'Interview' && (
                      <button
                        onClick={() =>
                          navigateToFeature('interview', {
                            id: app.jobId,
                            title: app.jobTitle,
                            company: app.company,
                            location: app.location,
                            area: app.location,
                            state: 'India',
                            type: 'Full-time',
                            salaryRange: app.salaryRange || '₹18 - ₹28 LPA',
                            postedDate: 'Recent',
                            experienceLevel: 'Mid',
                            department: 'Engineering',
                            itRoleCategory: 'Full Stack',
                            description: app.notes,
                            requirements: [],
                            skills: ['Software Engineering'],
                            benefits: [],
                            companyLogo: app.companyLogo || '',
                          })
                        }
                        className="px-2.5 py-1 text-xs font-semibold text-purple-700 bg-purple-50 hover:bg-purple-100 rounded-lg flex items-center gap-1 transition-colors"
                      >
                        <span>Prep Interview &rarr;</span>
                      </button>
                    )}

                    <button
                      onClick={() => deleteApplication(app.id)}
                      title="Delete application"
                      className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Manual Application Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900">Track New Job Application</h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateManualApp} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Company Name *</label>
                <input
                  type="text"
                  required
                  value={newCompany}
                  onChange={(e) => setNewCompany(e.target.value)}
                  placeholder="e.g. OpenAI, Stripe, Google"
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Job Title *</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Senior Frontend Engineer"
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Nearest Location (India)</label>
                  <input
                    type="text"
                    value={newLocation}
                    onChange={(e) => setNewLocation(e.target.value)}
                    placeholder="e.g. Bengaluru, Hyderabad, Pune"
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Salary Range (LPA)</label>
                  <input
                    type="text"
                    value={newSalary}
                    onChange={(e) => setNewSalary(e.target.value)}
                    placeholder="e.g. ₹18 - ₹26 LPA"
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Initial Status</label>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value as ApplicationStatus)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="Applied">Applied</option>
                  <option value="Interview">Interview</option>
                  <option value="Shortlisted">Shortlisted</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Notes / Link</label>
                <textarea
                  rows={3}
                  value={newNotes}
                  onChange={(e) => setNewNotes(e.target.value)}
                  placeholder="Add details, recruiter name, or application link..."
                  className="w-full p-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold"
                >
                  Save Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Notes / Interview details Modal */}
      {activeAppDetails && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Edit Application Details
                </h3>
                <p className="text-xs text-slate-500">{activeAppDetails.jobTitle} at {activeAppDetails.company}</p>
              </div>
              <button
                onClick={() => setActiveAppDetails(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Status</label>
                <select
                  value={activeAppDetails.status}
                  onChange={(e) =>
                    setActiveAppDetails({
                      ...activeAppDetails,
                      status: e.target.value as ApplicationStatus,
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="Applied">Applied</option>
                  <option value="Interview">Interview</option>
                  <option value="Shortlisted">Shortlisted</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>

              {activeAppDetails.status === 'Interview' && (
                <div className="grid grid-cols-2 gap-3 p-3 bg-purple-50/50 rounded-xl border border-purple-100">
                  <div>
                    <label className="block font-bold text-purple-900 mb-1">Interview Date</label>
                    <input
                      type="date"
                      value={activeAppDetails.interviewDate || ''}
                      onChange={(e) =>
                        setActiveAppDetails({
                          ...activeAppDetails,
                          interviewDate: e.target.value,
                        })
                      }
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs bg-white"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-purple-900 mb-1">Interview Round</label>
                    <input
                      type="text"
                      placeholder="e.g. Technical Screen"
                      value={activeAppDetails.interviewRound || ''}
                      onChange={(e) =>
                        setActiveAppDetails({
                          ...activeAppDetails,
                          interviewRound: e.target.value,
                        })
                      }
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs bg-white"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block font-bold text-slate-700 mb-1">Notes & Follow-ups</label>
                <textarea
                  rows={4}
                  value={activeAppDetails.notes}
                  onChange={(e) =>
                    setActiveAppDetails({
                      ...activeAppDetails,
                      notes: e.target.value,
                    })
                  }
                  className="w-full p-2.5 rounded-lg border border-slate-200 text-xs leading-relaxed focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              {activeAppDetails.coverLetter && (
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Attached Cover Letter</label>
                  <div className="max-h-32 overflow-y-auto p-2.5 rounded-lg bg-slate-50 border border-slate-200 font-mono text-[11px] text-slate-700 whitespace-pre-wrap">
                    {activeAppDetails.coverLetter}
                  </div>
                </div>
              )}

              <div className="pt-3 flex items-center justify-end gap-2 border-t border-slate-100">
                <button
                  onClick={() => setActiveAppDetails(null)}
                  className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-semibold"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    updateApplicationDetails(activeAppDetails.id, activeAppDetails);
                    setActiveAppDetails(null);
                  }}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
