import React from 'react';
import { useJobs } from '../context/JobContext';
import { useAuth } from '../context/AuthContext';
import {
  X,
  MapPin,
  DollarSign,
  Briefcase,
  Clock,
  CheckCircle,
  Building2,
  Sparkles,
  PenTool,
  HelpCircle,
  Send,
  Bookmark,
  BookmarkCheck,
  Gift
} from 'lucide-react';

export const JobDetailModal: React.FC = () => {
  const {
    selectedJobDetail,
    setSelectedJobDetail,
    applyToJob,
    isApplied,
    navigateToFeature,
    savedJobIds,
    toggleSaveJob,
  } = useJobs();
  const { user } = useAuth();

  if (!selectedJobDetail) return null;

  const job = selectedJobDetail;
  const applied = isApplied(job.id);
  const isSaved = savedJobIds.includes(job.id);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-md px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={job.companyLogo}
              alt={job.company}
              className="w-10 h-10 rounded-xl object-cover border border-slate-200"
            />
            <div>
              <h3 className="text-base font-bold text-slate-900 leading-tight">{job.title}</h3>
              <p className="text-xs font-semibold text-slate-500">{job.company}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => toggleSaveJob(job.id)}
              className={`p-2 rounded-xl border transition-colors ${
                isSaved
                  ? 'bg-amber-50 border-amber-200 text-amber-600'
                  : 'border-slate-200 text-slate-400 hover:text-slate-600 hover:bg-slate-50'
              }`}
            >
              {isSaved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setSelectedJobDetail(null)}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6">
          {/* Key Meta Badges */}
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="flex items-center gap-1 font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
              <span>₹</span>
              <span>{job.salaryRange}</span>
            </span>
            <span className="flex items-center gap-1 text-slate-700 bg-slate-100 px-2.5 py-1 rounded-lg font-medium">
              <MapPin className="w-3.5 h-3.5 text-indigo-500" />
              {job.area || job.location}
            </span>
            <span className="flex items-center gap-1 text-slate-600 bg-slate-100 px-2.5 py-1 rounded-lg">
              <Briefcase className="w-3.5 h-3.5 text-slate-400" />
              {job.experienceLevel} &bull; {job.type}
            </span>
            {job.indeedReference && (
              <span className="flex items-center gap-1 text-blue-700 bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-200 font-semibold">
                <Building2 className="w-3.5 h-3.5 text-blue-600" />
                Indeed Verified ({job.indeedReference.rating}★)
              </span>
            )}
            <span className="flex items-center gap-1 text-slate-500 bg-slate-100 px-2.5 py-1 rounded-lg">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              {job.postedDate}
            </span>
          </div>

          {/* Description */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              Job Description
            </h4>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              {job.description}
            </p>
          </div>

          {/* Requirements */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              Key Requirements
            </h4>
            <ul className="space-y-2">
              {job.requirements.map((req, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                  <span className="text-indigo-600 font-bold shrink-0 mt-0.5">&bull;</span>
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Skills Required */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              Target Technical Skills
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {job.skills.map((skill, idx) => {
                const userHasSkill = user?.skills.some(
                  (us) => us.toLowerCase() === skill.toLowerCase()
                );
                return (
                  <span
                    key={idx}
                    className={`text-xs px-2.5 py-1 rounded-lg font-medium ${
                      userHasSkill
                        ? 'bg-indigo-50 text-indigo-700 font-semibold border border-indigo-200'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {skill} {userHasSkill && '✓'}
                  </span>
                );
              })}
            </div>
          </div>

          {/* Benefits */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
              <Gift className="w-3.5 h-3.5 text-indigo-600" />
              <span>Compensation & Benefits</span>
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {job.benefits.map((benefit, idx) => (
                <li key={idx} className="flex items-center gap-2 text-xs text-slate-600 bg-slate-50 p-2 rounded-lg border border-slate-100">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="sticky bottom-0 bg-slate-50 px-6 py-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setSelectedJobDetail(null);
                navigateToFeature('coverletter', job);
              }}
              className="flex items-center gap-1.5 px-3 py-2 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-xl text-xs font-semibold transition-colors"
            >
              <PenTool className="w-3.5 h-3.5 text-indigo-600" />
              <span>Generate Cover Letter</span>
            </button>

            <button
              onClick={() => {
                setSelectedJobDetail(null);
                navigateToFeature('interview', job);
              }}
              className="flex items-center gap-1.5 px-3 py-2 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-xl text-xs font-semibold transition-colors"
            >
              <HelpCircle className="w-3.5 h-3.5 text-sky-600" />
              <span>Prep Interview</span>
            </button>
          </div>

          {applied ? (
            <span className="flex items-center gap-1.5 px-4 py-2 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-xl text-xs font-bold">
              <CheckCircle className="w-4 h-4 text-emerald-600" />
              <span>Application Submitted</span>
            </span>
          ) : (
            <button
              onClick={() => {
                applyToJob(job);
              }}
              className="flex items-center gap-1.5 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold shadow-md transition-all hover:scale-[1.01]"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Apply for this Position</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
