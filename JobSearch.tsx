import React, { useState } from 'react';
import { useJobs } from '../context/JobContext';
import { useAuth } from '../context/AuthContext';
import { Job } from '../types';
import { INDIAN_TECH_CITIES } from '../data/mockData';
import {
  Search,
  Sparkles,
  MapPin,
  Clock,
  Briefcase,
  CheckCircle,
  Filter,
  Bookmark,
  BookmarkCheck,
  Send,
  Loader2,
  Bot,
  ShieldCheck,
  Zap,
  Building2
} from 'lucide-react';

const IT_ROLE_CATEGORIES = [
  'All Roles',
  'Full Stack',
  'Frontend',
  'Backend',
  'AI & Machine Learning',
  'Cloud & DevOps',
  'Data Science & Big Data',
  'QA & Automation',
  'Mobile Development',
  'Cybersecurity',
  'UI/UX & Product Design',
  'IT Systems & Database',
];

export const JobSearch: React.FC = () => {
  const {
    jobs,
    setSelectedJobDetail,
    navigateToFeature,
    applyToJob,
    isApplied,
    savedJobIds,
    toggleSaveJob,
  } = useJobs();
  const { user } = useAuth();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState<string>('All');
  const [selectedRoleCategory, setSelectedRoleCategory] = useState<string>('All Roles');
  const [selectedExperience, setSelectedExperience] = useState<string>('All');
  const [selectedType, setSelectedType] = useState<string>('All');

  // AI-Powered search state
  const [isAiSearching, setIsAiSearching] = useState(false);
  const [aiIntent, setAiIntent] = useState<string | null>(null);
  const [aiScores, setAiScores] = useState<Record<string, { score: number; rationale: string }>>({});
  const [appliedJobSuccessId, setAppliedJobSuccessId] = useState<string | null>(null);

  const sampleSearchQueries = [
    'React & Node.js Full Stack in Bengaluru',
    'Java Spring Boot Microservices in Hyderabad',
    'AI & Generative AI Engineer in India',
    'Cloud DevOps AWS Kubernetes in Pune',
    'QA Automation Playwright in Chennai',
    'Android Kotlin Mobile Developer in Gurugram',
  ];

  const handleAiSearch = async (queryText: string) => {
    if (!queryText.trim()) return;
    setIsAiSearching(true);
    setAiIntent(null);

    try {
      const res = await fetch('/api/ai/job-search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: `${queryText} (Location preference: ${user?.location || 'India Tech Hubs'})`,
          jobs,
        }),
      });
      const data = await res.json();
      if (data.success && Array.isArray(data.results)) {
        const scoreMap: Record<string, { score: number; rationale: string }> = {};
        data.results.forEach((r: { jobId: string; matchScore: number; matchRationale: string }) => {
          scoreMap[r.jobId] = {
            score: r.matchScore,
            rationale: r.matchRationale,
          };
        });
        setAiScores(scoreMap);
        setAiIntent(data.extractedIntent);
      }
    } catch (err) {
      console.error('Job search API error:', err);
    } finally {
      setIsAiSearching(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleAiSearch(searchQuery);
  };

  // Filter jobs
  const filteredJobs = jobs.filter((job) => {
    // City in India
    if (selectedCity !== 'All') {
      if (selectedCity === 'Remote') {
        if (job.type !== 'Remote' && !job.location.includes('Remote')) return false;
      } else {
        if (!job.location.toLowerCase().includes(selectedCity.toLowerCase())) return false;
      }
    }

    // IT Role category
    if (selectedRoleCategory !== 'All Roles' && job.itRoleCategory !== selectedRoleCategory) {
      return false;
    }

    // Experience
    if (selectedExperience !== 'All' && job.experienceLevel !== selectedExperience) return false;

    // Type
    if (selectedType !== 'All') {
      if (selectedType === 'Remote' && job.type !== 'Remote' && !job.location.includes('Remote')) return false;
      if (selectedType === 'Hybrid' && job.type !== 'Hybrid') return false;
      if (selectedType === 'Full-time' && job.type !== 'Full-time') return false;
    }

    // Text search query filter (when AI scores not active yet)
    if (searchQuery.trim() && Object.keys(aiScores).length === 0) {
      const q = searchQuery.toLowerCase();
      const match =
        job.title.toLowerCase().includes(q) ||
        job.company.toLowerCase().includes(q) ||
        job.location.toLowerCase().includes(q) ||
        job.skills.some((s) => s.toLowerCase().includes(q)) ||
        job.description.toLowerCase().includes(q);
      if (!match) return false;
    }

    return true;
  });

  // Sort by AI score if available, otherwise prioritize nearest user city
  const sortedJobs = [...filteredJobs].sort((a, b) => {
    const scoreA = aiScores[a.id]?.score ?? 0;
    const scoreB = aiScores[b.id]?.score ?? 0;
    if (scoreA !== scoreB) return scoreB - scoreA;

    // Proximity priority if user has a location
    if (user?.location) {
      const userCity = user.location.split(',')[0].toLowerCase();
      const aMatches = a.location.toLowerCase().includes(userCity);
      const bMatches = b.location.toLowerCase().includes(userCity);
      if (aMatches && !bMatches) return -1;
      if (!aMatches && bMatches) return 1;
    }
    return 0;
  });

  const handleQuickApply = (job: Job) => {
    const applied = applyToJob(job);
    if (applied) {
      setAppliedJobSuccessId(job.id);
      setTimeout(() => setAppliedJobSuccessId(null), 3000);
    }
  };

  const isJobNearUser = (job: Job) => {
    if (!user?.location) return false;
    const userCity = user.location.split(',')[0].toLowerCase();
    return job.location.toLowerCase().includes(userCity);
  };

  return (
    <div className="space-y-6">
      {/* Hero / AI Search Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-950 via-slate-900 to-blue-950 p-6 sm:p-8 text-white shadow-xl border border-indigo-900/50">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-80 h-80 rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 rounded-full bg-indigo-500/10 blur-2xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-200 border border-indigo-400/30 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-indigo-300 animate-pulse" />
              <span>AI Job Search &bull; Indian IT & Software Industry</span>
            </span>

            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-200 border border-blue-400/30 text-[11px] font-bold">
              <Building2 className="w-3 h-3 text-blue-300" />
              <span>Indeed India Sourced</span>
            </span>

            {user?.location && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-200 border border-emerald-400/30 text-[11px] font-semibold">
                <MapPin className="w-3 h-3 text-emerald-300" />
                <span>Your City: {user.location.split(',')[0]}</span>
              </span>
            )}
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
            Discover Software & IT Jobs in <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-indigo-300">India's Tech Hubs</span>
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
            Search roles across Bengaluru, Hyderabad, Pune, Chennai, Delhi-NCR, Mumbai, and all Indian IT locations with verified salary benchmarks in LPA.
          </p>

          {/* Search Input Form */}
          <form onSubmit={handleFormSubmit} className="mt-6 flex flex-col sm:flex-row gap-2.5">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search any IT role (e.g., Java, Full Stack, React, Cloud DevOps, AI/ML)..."
                className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 shadow-md font-medium"
              />
            </div>

            <button
              type="submit"
              disabled={isAiSearching}
              className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-500 via-indigo-600 to-blue-600 hover:from-indigo-600 hover:to-blue-700 text-white font-semibold text-sm shadow-lg shadow-indigo-500/25 transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-75 disabled:cursor-not-allowed whitespace-nowrap"
            >
              {isAiSearching ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Matching AI Roles...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>AI Search Jobs</span>
                </>
              )}
            </button>
          </form>

          {/* Quick suggestions */}
          <div className="mt-4 flex flex-wrap items-center gap-1.5 text-xs text-slate-300">
            <span className="text-slate-400 font-medium">Popular Indian IT searches:</span>
            {sampleSearchQueries.map((queryText, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setSearchQuery(queryText);
                  handleAiSearch(queryText);
                }}
                className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 border border-white/10 text-slate-200 transition-colors text-left"
              >
                {queryText}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* AI Intent Breakdown alert */}
      {aiIntent && (
        <div className="flex items-start gap-3 p-4 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-900 text-sm">
          <Bot className="w-5 h-5 text-indigo-600 mt-0.5 shrink-0" />
          <div className="flex-1">
            <p className="font-semibold text-xs uppercase tracking-wider text-indigo-700">AI Location & Role Intent</p>
            <p className="mt-0.5 text-indigo-900">{aiIntent}</p>
          </div>
          <button
            onClick={() => {
              setAiScores({});
              setAiIntent(null);
            }}
            className="text-xs text-indigo-600 hover:text-indigo-800 underline font-medium"
          >
            Clear AI Filter
          </button>
        </div>
      )}

      {/* IT Role Category Chips Carousel */}
      <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-xs">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-2 shrink-0">
            IT Roles:
          </span>
          {IT_ROLE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedRoleCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedRoleCategory === cat
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Filter Toolbar (Nearest Location, Experience, Work Mode) */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
          <Filter className="w-4 h-4 text-slate-400" />
          <span>India IT Job Filters ({sortedJobs.length} roles found)</span>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {/* Nearest Indian City */}
          <select
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            className="px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          >
            <option value="All">All Indian Cities</option>
            <option value="Bengaluru">Bengaluru, Karnataka</option>
            <option value="Hyderabad">Hyderabad, Telangana</option>
            <option value="Pune">Pune, Maharashtra</option>
            <option value="Chennai">Chennai, Tamil Nadu</option>
            <option value="Gurugram">Gurugram (Delhi-NCR)</option>
            <option value="Noida">Noida (Delhi-NCR)</option>
            <option value="Mumbai">Mumbai, Maharashtra</option>
            <option value="Kolkata">Kolkata, West Bengal</option>
            <option value="Kochi">Kochi, Kerala</option>
            <option value="Remote">Remote (India)</option>
          </select>

          {/* Experience level */}
          <select
            value={selectedExperience}
            onChange={(e) => setSelectedExperience(e.target.value)}
            className="px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-xs font-medium text-slate-700 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          >
            <option value="All">All Experience Levels</option>
            <option value="Fresher">Fresher / Trainee</option>
            <option value="Junior">Junior (1-3 yrs)</option>
            <option value="Mid">Mid-Level (3-6 yrs)</option>
            <option value="Senior">Senior (6-10 yrs)</option>
            <option value="Lead">Lead / Architect (10+ yrs)</option>
          </select>

          {/* Work Mode */}
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-xs font-medium text-slate-700 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          >
            <option value="All">All Work Modes</option>
            <option value="Hybrid">Hybrid Office</option>
            <option value="Remote">Remote</option>
            <option value="Full-time">Onsite (India)</option>
          </select>

          {(selectedCity !== 'All' || selectedRoleCategory !== 'All Roles' || selectedExperience !== 'All' || selectedType !== 'All' || searchQuery) && (
            <button
              onClick={() => {
                setSelectedCity('All');
                setSelectedRoleCategory('All Roles');
                setSelectedExperience('All');
                setSelectedType('All');
                setSearchQuery('');
                setAiScores({});
                setAiIntent(null);
              }}
              className="text-xs text-slate-500 hover:text-slate-800 font-medium px-2 py-1 underline"
            >
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* Jobs Grid / List */}
      <div className="space-y-4">
        {sortedJobs.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <Briefcase className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-900">No Indian IT roles match this criteria</h3>
            <p className="text-sm text-slate-500 mt-1 max-w-md mx-auto">
              Try selecting "All Indian Cities" or clearing specific category filters to view all software openings.
            </p>
            <button
              onClick={() => {
                setSelectedCity('All');
                setSelectedRoleCategory('All Roles');
                setSelectedExperience('All');
                setSelectedType('All');
                setSearchQuery('');
                setAiScores({});
              }}
              className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-lg text-xs font-semibold hover:bg-indigo-700"
            >
              View All Indian Tech Jobs
            </button>
          </div>
        ) : (
          sortedJobs.map((job) => {
            const hasAiScore = aiScores[job.id] !== undefined;
            const scoreInfo = aiScores[job.id];
            const applied = isApplied(job.id);
            const isSaved = savedJobIds.includes(job.id);
            const isNearest = isJobNearUser(job);

            return (
              <div
                key={job.id}
                className={`group relative bg-white rounded-xl border p-5 sm:p-6 transition-all hover:shadow-md ${
                  isNearest
                    ? 'border-indigo-300/80 bg-gradient-to-r from-white via-indigo-50/20 to-white'
                    : 'border-slate-200/90 hover:border-indigo-300'
                }`}
              >
                {/* Header Pills: AI Match + Nearest Location + Indeed Reference */}
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  {hasAiScore && (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
                      <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                      <span>AI Match: {scoreInfo.score}%</span>
                    </span>
                  )}

                  {isNearest && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-bold">
                      <MapPin className="w-3.5 h-3.5 text-indigo-600" />
                      <span>Nearest to Your Location ({user?.location.split(',')[0]})</span>
                    </span>
                  )}

                  {job.indeedReference && (
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-[11px] font-semibold">
                      <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
                      <span>Indeed Verified</span>
                      {job.indeedReference.urgentlyHiring && (
                        <span className="inline-flex items-center text-[10px] text-amber-700 font-bold bg-amber-100 px-1.5 rounded-sm">
                          Urgent Hiring
                        </span>
                      )}
                    </div>
                  )}

                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">
                    {job.itRoleCategory}
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
                  <div className="flex items-start gap-4 flex-1">
                    <img
                      src={job.companyLogo}
                      alt={job.company}
                      className="w-12 h-12 rounded-xl object-cover border border-slate-200 shrink-0 shadow-xs"
                    />

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2
                          onClick={() => setSelectedJobDetail(job)}
                          className="text-base sm:text-lg font-bold text-slate-900 hover:text-indigo-600 cursor-pointer transition-colors"
                        >
                          {job.title}
                        </h2>
                      </div>

                      <div className="flex items-center gap-2 mt-0.5">
                        <p className="text-xs font-bold text-slate-700">{job.company}</p>
                        {job.indeedReference && (
                          <span className="text-[11px] text-slate-500 flex items-center gap-1">
                            &bull; ★ {job.indeedReference.rating} ({job.indeedReference.reviewCount} reviews on Indeed)
                          </span>
                        )}
                      </div>

                      {/* Location & Salary in LPA */}
                      <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-500">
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
                        <span className="flex items-center gap-1 text-slate-400">
                          <Clock className="w-3.5 h-3.5" />
                          {job.postedDate}
                        </span>
                      </div>

                      {/* Brief description */}
                      <p className="mt-2.5 text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed">
                        {job.description}
                      </p>

                      {/* AI Match Rationale callout */}
                      {hasAiScore && scoreInfo.rationale && (
                        <div className="mt-2.5 p-2.5 rounded-lg bg-indigo-50/70 border border-indigo-100 text-xs text-indigo-900 flex items-start gap-2">
                          <Bot className="w-3.5 h-3.5 text-indigo-600 mt-0.5 shrink-0" />
                          <span className="italic">{scoreInfo.rationale}</span>
                        </div>
                      )}

                      {/* Skills Tags */}
                      <div className="mt-3 flex flex-wrap items-center gap-1.5">
                        {job.skills.map((skill, sIdx) => {
                          const isUserSkill = user?.skills.some(
                            (us) => us.toLowerCase() === skill.toLowerCase()
                          );
                          return (
                            <span
                              key={sIdx}
                              className={`text-[11px] font-medium px-2 py-0.5 rounded-md ${
                                isUserSkill
                                  ? 'bg-indigo-50 text-indigo-700 font-semibold border border-indigo-200'
                                  : 'bg-slate-100 text-slate-600'
                              }`}
                            >
                              {skill} {isUserSkill && '✓'}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Actions column */}
                  <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-2 sm:shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => toggleSaveJob(job.id)}
                        title={isSaved ? 'Remove from saved' : 'Save job'}
                        className={`p-2 rounded-lg border transition-colors ${
                          isSaved
                            ? 'bg-amber-50 border-amber-200 text-amber-600'
                            : 'border-slate-200 text-slate-400 hover:text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {isSaved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                      </button>

                      <button
                        onClick={() => setSelectedJobDetail(job)}
                        className="px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                      >
                        Details
                      </button>
                    </div>

                    {applied ? (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200">
                        <CheckCircle className="w-3.5 h-3.5" />
                        Applied
                      </span>
                    ) : (
                      <button
                        onClick={() => handleQuickApply(job)}
                        className="flex items-center gap-1.5 px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold shadow-xs transition-all hover:scale-[1.02]"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Easily Apply</span>
                      </button>
                    )}

                    {/* AI Feature Direct Shortcuts: Cover Letter & Interview Prep */}
                    <div className="flex items-center gap-1 pt-1">
                      <button
                        onClick={() => navigateToFeature('coverletter', job)}
                        title="Generate AI Cover Letter for this job"
                        className="text-[11px] font-semibold text-indigo-600 hover:text-indigo-800 hover:underline"
                      >
                        Cover Letter &rarr;
                      </button>
                      <span className="text-slate-300">&bull;</span>
                      <button
                        onClick={() => navigateToFeature('interview', job)}
                        title="Practice Technical & HR Interview Questions for this role"
                        className="text-[11px] font-semibold text-sky-600 hover:text-sky-800 hover:underline"
                      >
                        Prep Interview &rarr;
                      </button>
                    </div>
                  </div>
                </div>

                {appliedJobSuccessId === job.id && (
                  <div className="mt-3 p-2 bg-emerald-100 text-emerald-900 rounded-lg text-xs font-semibold flex items-center gap-2 animate-in fade-in">
                    <CheckCircle className="w-4 h-4 text-emerald-600" />
                    <span>Application recorded! Track it in the Application Tracker.</span>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
