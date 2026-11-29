import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useJobs } from '../context/JobContext';
import { JobMatchRecommendation, Job } from '../types';
import {
  Compass,
  Sparkles,
  MapPin,
  DollarSign,
  Briefcase,
  CheckCircle,
  Clock,
  ArrowRight,
  Loader2,
  RefreshCw,
  User,
  SlidersHorizontal,
  PenTool,
  HelpCircle,
  Send
} from 'lucide-react';

export const JobRecommendations: React.FC = () => {
  const { user, setIsAuthModalOpen, setIsProfileModalOpen } = useAuth();
  const {
    jobs,
    setSelectedJobDetail,
    navigateToFeature,
    applyToJob,
    isApplied,
  } = useJobs();

  const [isLoading, setIsLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<JobMatchRecommendation[]>([]);
  const [minMatchFilter, setMinMatchFilter] = useState<number>(0);
  const [appliedNoticeId, setAppliedNoticeId] = useState<string | null>(null);

  const fetchRecommendations = async () => {
    if (!user) return;
    setIsLoading(true);

    try {
      const res = await fetch('/api/ai/job-recommendations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          profile: user,
          jobs,
        }),
      });
      const data = await res.json();
      if (data.success && Array.isArray(data.recommendations)) {
        // Map jobId back to full job object
        const mapped: JobMatchRecommendation[] = data.recommendations
          .map((r: any) => {
            const foundJob = jobs.find((j) => j.id === r.jobId);
            if (!foundJob) return null;
            return {
              job: foundJob,
              matchScore: r.matchScore,
              fitLevel: r.fitLevel,
              matchReason: r.matchReason,
              matchedSkills: r.matchedSkills || [],
              missingSkills: r.missingSkills || [],
            };
          })
          .filter(Boolean) as JobMatchRecommendation[];

        setRecommendations(mapped);
      }
    } catch (err) {
      console.error('Recommendations error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchRecommendations();
    }
  }, [user]);

  if (!user) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center max-w-xl mx-auto shadow-xs">
        <div className="w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto mb-4">
          <User className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold text-slate-900">Sign In to See Personalized Recommendations</h2>
        <p className="mt-2 text-sm text-slate-500 leading-relaxed">
          AI recommendations analyze your unique skills, career experience, education, and location preferences to match you with top positions.
        </p>
        <button
          onClick={() => setIsAuthModalOpen(true)}
          className="mt-6 px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl shadow-md transition-all"
        >
          Sign In or Select Demo Profile
        </button>
      </div>
    );
  }

  const filteredRecommendations = recommendations.filter((r) => r.matchScore >= minMatchFilter);

  const handleApply = (job: Job) => {
    const success = applyToJob(job);
    if (success) {
      setAppliedNoticeId(job.id);
      setTimeout(() => setAppliedNoticeId(null), 3000);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-semibold mb-2">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
              <span>Feature 3 &bull; AI Profile-To-Job Matching</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Personalized Job Recommendations
            </h1>
            <p className="mt-1 text-sm text-slate-500 max-w-2xl">
              Deep machine matching aligned with your verified skills, {user.experienceYears} years experience, qualifications ({user.education}), and {user.location} location preferences.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsProfileModalOpen(true)}
              className="px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
            >
              Edit Profile
            </button>
            <button
              onClick={fetchRecommendations}
              disabled={isLoading}
              className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold shadow-xs transition-all disabled:opacity-60"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
              <span>{isLoading ? 'Recalculating...' : 'Refresh AI Matches'}</span>
            </button>
          </div>
        </div>

        {/* User Profile Summary Card */}
        <div className="mt-6 pt-5 border-t border-slate-100 bg-slate-50/80 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-11 h-11 rounded-full object-cover ring-2 ring-indigo-500/30"
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm text-slate-900">{user.name}</span>
                <span className="text-xs text-slate-500">&bull; {user.title}</span>
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 mt-0.5">
                <span>{user.experienceYears} Years Exp</span>
                <span>&bull;</span>
                <span>{user.location} ({user.preferredWorkType})</span>
                <span>&bull;</span>
                <span className="truncate max-w-[200px]">{user.education}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-slate-500">Filter by Score:</span>
            <select
              value={minMatchFilter}
              onChange={(e) => setMinMatchFilter(Number(e.target.value))}
              className="px-2.5 py-1 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-700 focus:outline-none"
            >
              <option value={0}>All Matches</option>
              <option value={80}>80%+ High Fit</option>
              <option value={90}>90%+ Top Fit</option>
            </select>
          </div>
        </div>
      </div>

      {/* Loading state */}
      {isLoading && (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
          <Loader2 className="w-10 h-10 animate-spin text-indigo-600 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-900">Comparing Profile to Available Roles...</h3>
          <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
            Evaluating skills synergy, experience requirements, work-type suitability, and long-term career growth.
          </p>
        </div>
      )}

      {/* Recommendations List */}
      {!isLoading && (
        <div className="space-y-4">
          {filteredRecommendations.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
              <Compass className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <h3 className="text-base font-bold text-slate-900">No matching jobs meet the threshold</h3>
              <p className="text-xs text-slate-500 mt-1">
                Try lowering the match filter or updating your skills in your profile.
              </p>
              <button
                onClick={() => setMinMatchFilter(0)}
                className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-lg text-xs font-semibold"
              >
                Show All Recommendations
              </button>
            </div>
          ) : (
            filteredRecommendations.map((rec) => {
              const { job, matchScore, fitLevel, matchReason, matchedSkills, missingSkills } = rec;
              const applied = isApplied(job.id);

              const scoreBadgeColor =
                matchScore >= 88
                  ? 'bg-emerald-500 text-white shadow-emerald-500/20'
                  : matchScore >= 75
                  ? 'bg-sky-500 text-white shadow-sky-500/20'
                  : 'bg-amber-500 text-white shadow-amber-500/20';

              return (
                <div
                  key={job.id}
                  className="bg-white rounded-xl border border-slate-200 hover:border-indigo-300 p-5 sm:p-6 transition-all hover:shadow-md"
                >
                  <div className="flex flex-col md:flex-row items-start justify-between gap-5">
                    {/* Left details */}
                    <div className="flex items-start gap-4 flex-1">
                      {/* Match Score Badge */}
                      <div className="flex flex-col items-center justify-center shrink-0">
                        <div
                          className={`w-14 h-14 rounded-2xl flex flex-col items-center justify-center font-black shadow-md ${scoreBadgeColor}`}
                        >
                          <span className="text-lg leading-none">{matchScore}%</span>
                          <span className="text-[9px] uppercase tracking-wider opacity-90">Match</span>
                        </div>
                        <span className="text-[10px] font-bold text-slate-600 mt-1.5 text-center">
                          {fitLevel}
                        </span>
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h2
                            onClick={() => setSelectedJobDetail(job)}
                            className="text-base sm:text-lg font-bold text-slate-900 hover:text-indigo-600 cursor-pointer transition-colors"
                          >
                            {job.title}
                          </h2>
                          <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">
                            {job.department}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 mt-0.5">
                          <p className="text-xs font-bold text-slate-700">{job.company}</p>
                          {job.indeedReference && (
                            <span className="text-[11px] text-blue-700 font-semibold bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200">
                              Indeed Verified ({job.indeedReference.rating}★)
                            </span>
                          )}
                          {user.location && job.location.toLowerCase().includes(user.location.split(',')[0].toLowerCase()) && (
                            <span className="text-[11px] text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                              📍 In Your City
                            </span>
                          )}
                        </div>

                        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                          <span className="flex items-center gap-1 font-semibold text-slate-800">
                            <MapPin className="w-3.5 h-3.5 text-indigo-500" />
                            {job.area || job.location}
                          </span>
                          <span className="flex items-center gap-1 font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100">
                            <span>₹</span>
                            <span>{job.salaryRange}</span>
                          </span>
                          <span className="flex items-center gap-1">
                            <Briefcase className="w-3.5 h-3.5 text-slate-400" />
                            {job.experienceLevel} &bull; {job.type}
                          </span>
                        </div>

                        {/* AI Match Reason */}
                        <div className="mt-3 p-3 rounded-xl bg-indigo-50/70 border border-indigo-100/80 text-xs text-indigo-950 flex items-start gap-2">
                          <Sparkles className="w-3.5 h-3.5 text-indigo-600 mt-0.5 shrink-0" />
                          <div>
                            <span className="font-semibold text-indigo-900">Why this matches: </span>
                            <span className="text-indigo-800">{matchReason}</span>
                          </div>
                        </div>

                        {/* Matched vs Missing Skills */}
                        <div className="mt-3.5 flex flex-col sm:flex-row gap-3">
                          {/* Matched */}
                          <div className="flex-1">
                            <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 mb-1 flex items-center gap-1">
                              <CheckCircle className="w-3 h-3 text-emerald-600" />
                              <span>Matched Skills ({matchedSkills.length})</span>
                            </p>
                            <div className="flex flex-wrap gap-1">
                              {matchedSkills.map((s, idx) => (
                                <span
                                  key={idx}
                                  className="text-[11px] px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200 font-medium"
                                >
                                  {s}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Missing / Growth */}
                          {missingSkills.length > 0 && (
                            <div className="flex-1">
                              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                                Skill Growth Areas
                              </p>
                              <div className="flex flex-wrap gap-1">
                                {missingSkills.map((s, idx) => (
                                  <span
                                    key={idx}
                                    className="text-[11px] px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 border border-slate-200"
                                  >
                                    + {s}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Right action column */}
                    <div className="flex flex-row md:flex-col items-center md:items-end justify-between w-full md:w-44 gap-2 pt-3 md:pt-0 border-t md:border-t-0 border-slate-100">
                      {applied ? (
                        <span className="w-full text-center py-2 text-xs font-semibold text-emerald-700 bg-emerald-50 rounded-xl border border-emerald-200 inline-flex items-center justify-center gap-1.5">
                          <CheckCircle className="w-3.5 h-3.5" />
                          Applied
                        </span>
                      ) : (
                        <button
                          onClick={() => handleApply(job)}
                          className="w-full flex items-center justify-center gap-1.5 py-2 px-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold shadow-xs transition-all hover:scale-[1.01]"
                        >
                          <Send className="w-3.5 h-3.5" />
                          <span>1-Click Apply</span>
                        </button>
                      )}

                      <button
                        onClick={() => navigateToFeature('coverletter', job)}
                        className="w-full flex items-center justify-center gap-1.5 py-1.5 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold transition-colors"
                      >
                        <PenTool className="w-3.5 h-3.5 text-indigo-600" />
                        <span>Cover Letter</span>
                      </button>

                      <button
                        onClick={() => navigateToFeature('interview', job)}
                        className="w-full flex items-center justify-center gap-1.5 py-1.5 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold transition-colors"
                      >
                        <HelpCircle className="w-3.5 h-3.5 text-sky-600" />
                        <span>Prep Interview</span>
                      </button>
                    </div>
                  </div>

                  {appliedNoticeId === job.id && (
                    <div className="mt-3 p-2 bg-emerald-100 text-emerald-900 rounded-lg text-xs font-semibold flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-600" />
                      <span>Application submitted! Tracked in your Applications tab.</span>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
};
