import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useJobs } from '../context/JobContext';
import { ResumeAnalysisResult } from '../types';
import { SAMPLE_RESUMES } from '../data/mockData';
import {
  FileText,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  ArrowUpRight,
  TrendingUp,
  Tag,
  Loader2,
  Award,
  Layers,
  Check,
  RefreshCw,
  Copy
} from 'lucide-react';

export const ResumeAnalyzer: React.FC = () => {
  const { user, updateProfile } = useAuth();
  const { jobs, navigateToFeature } = useJobs();

  const [resumeText, setResumeText] = useState(user?.resumeText || SAMPLE_RESUMES.developer);
  const [targetRole, setTargetRole] = useState(user?.title || 'Senior Full Stack Engineer');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<ResumeAnalysisResult | null>(null);
  const [skillsSaved, setSkillsSaved] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleAnalyze = async () => {
    if (!resumeText.trim()) return;
    setIsAnalyzing(true);
    setSkillsSaved(false);

    try {
      const res = await fetch('/api/ai/resume-analyzer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resumeText,
          targetRole,
        }),
      });
      const data = await res.json();
      if (data.success && data.analysis) {
        setAnalysis(data.analysis);
      }
    } catch (err) {
      console.error('Resume analyzer error:', err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSyncSkillsToProfile = () => {
    if (!analysis || !user) return;
    const combined = Array.from(new Set([...user.skills, ...analysis.extractedSkills]));
    updateProfile({ skills: combined, resumeText });
    setSkillsSaved(true);
    setTimeout(() => setSkillsSaved(false), 3000);
  };

  const handleCopyAnalysis = () => {
    if (!analysis) return;
    const text = `ATS Score: ${analysis.atsScore}/100 (${analysis.overallRating})\n\nSummary:\n${analysis.summary}\n\nKey Strengths:\n${analysis.strengths.map((s) => `• ${s}`).join('\n')}\n\nMissing Keywords:\n${analysis.missingKeywords.join(', ')}\n\nImprovement Suggestions:\n${analysis.improvementSuggestions.map((tip) => `[${tip.priority}] ${tip.category}: ${tip.tip}`).join('\n')}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getScoreColor = (score: number) => {
    if (score >= 85) return 'text-emerald-600 bg-emerald-50 border-emerald-200';
    if (score >= 70) return 'text-sky-600 bg-sky-50 border-sky-200';
    if (score >= 55) return 'text-amber-600 bg-amber-50 border-amber-200';
    return 'text-rose-600 bg-rose-50 border-rose-200';
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold mb-2">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              <span>Feature 2 &bull; ATS & Skill Extraction Engine</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              AI Resume Analyzer
            </h1>
            <p className="mt-1 text-sm text-slate-500 max-w-2xl">
              Upload or paste your resume. Our AI evaluates ATS keyword coverage, detects hard & soft skills, benchmarks strengths, and highlights targeted areas to improve.
            </p>
          </div>

          {/* Quick Sample Selector */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-400 font-medium">Load sample:</span>
            <button
              onClick={() => {
                setResumeText(SAMPLE_RESUMES.developer);
                setTargetRole('Senior Full Stack Engineer');
              }}
              className="px-2.5 py-1 text-xs rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium"
            >
              Full Stack
            </button>
            <button
              onClick={() => {
                setResumeText(SAMPLE_RESUMES.aiml);
                setTargetRole('Machine Learning & NLP Specialist');
              }}
              className="px-2.5 py-1 text-xs rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium"
            >
              AI / ML
            </button>
            <button
              onClick={() => {
                setResumeText(SAMPLE_RESUMES.junior);
                setTargetRole('Junior Web Developer');
              }}
              className="px-2.5 py-1 text-xs rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium"
            >
              Junior
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Input Form */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Target Job Role
              </label>
              <input
                type="text"
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                placeholder="e.g. Senior React Developer, ML Engineer"
                className="w-full px-3.5 py-2 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                  Resume Content (Paste Text)
                </label>
                <span className="text-[11px] text-slate-400">
                  {resumeText.split(/\s+/).filter(Boolean).length} words
                </span>
              </div>
              <textarea
                rows={14}
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
                placeholder="Paste your resume here (Summary, Experience, Education, Skills)..."
                className="w-full p-3.5 rounded-lg border border-slate-200 text-xs sm:text-sm font-mono focus:ring-2 focus:ring-indigo-500 focus:outline-none text-slate-800 leading-relaxed resize-y"
              />
            </div>

            <button
              onClick={handleAnalyze}
              disabled={isAnalyzing || !resumeText.trim()}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-semibold text-sm shadow-md shadow-emerald-600/20 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Analyzing Resume with Gemini AI...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Analyze Resume Now</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Column: AI Analysis Output */}
        <div className="lg:col-span-7">
          {!analysis && !isAnalyzing && (
            <div className="bg-white rounded-xl border border-slate-200 p-12 text-center h-full flex flex-col items-center justify-center">
              <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
                <FileText className="w-8 h-8" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Ready to Analyze Your Resume</h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-sm">
                Paste your resume on the left or select a sample, then click "Analyze Resume Now" to view your ATS score, detected skills, strengths, and areas to improve.
              </p>
              <button
                onClick={handleAnalyze}
                className="mt-5 px-4 py-2 bg-slate-900 text-white rounded-lg text-xs font-semibold hover:bg-slate-800"
              >
                Run Quick Demo Analysis
              </button>
            </div>
          )}

          {isAnalyzing && (
            <div className="bg-white rounded-xl border border-slate-200 p-12 text-center h-full flex flex-col items-center justify-center">
              <Loader2 className="w-10 h-10 animate-spin text-emerald-600 mb-4" />
              <h3 className="text-base font-bold text-slate-900">AI Is Inspecting Your Resume...</h3>
              <p className="text-xs text-slate-500 mt-1 max-w-xs">
                Scanning keywords, evaluating ATS compatibility, extracting skills, and formulating targeted recommendations.
              </p>
            </div>
          )}

          {analysis && !isAnalyzing && (
            <div className="space-y-5 animate-in fade-in duration-200">
              {/* Score Card Banner */}
              <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-20 h-20 rounded-2xl border-2 flex flex-col items-center justify-center shrink-0 ${getScoreColor(
                        analysis.atsScore
                      )}`}
                    >
                      <span className="text-2xl font-black">{analysis.atsScore}</span>
                      <span className="text-[10px] font-bold uppercase tracking-wider -mt-1">
                        / 100 ATS
                      </span>
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                          Overall Rating
                        </span>
                        <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-slate-100 text-slate-800">
                          {analysis.overallRating}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 mt-0.5">
                        {analysis.atsScore >= 80 ? 'ATS-Optimized Resume' : 'Good Foundation with Optimization Needs'}
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Targeted for: <strong className="text-slate-700">{targetRole}</strong>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                    <button
                      onClick={handleCopyAnalysis}
                      className="px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg flex items-center gap-1.5"
                    >
                      {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copied ? 'Copied!' : 'Copy Summary'}</span>
                    </button>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-slate-100">
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {analysis.summary}
                  </p>
                </div>
              </div>

              {/* Extracted Skills */}
              <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Tag className="w-4 h-4 text-indigo-600" />
                    <h4 className="text-sm font-bold text-slate-900">
                      Identified Skills ({analysis.extractedSkills.length})
                    </h4>
                  </div>

                  {user && (
                    <button
                      onClick={handleSyncSkillsToProfile}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-800"
                    >
                      {skillsSaved ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Saved to Profile!</span>
                        </>
                      ) : (
                        <>
                          <RefreshCw className="w-3.5 h-3.5" />
                          <span>Sync to My Profile</span>
                        </>
                      )}
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {analysis.extractedSkills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-lg text-xs font-medium bg-indigo-50 text-indigo-800 border border-indigo-100"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Strengths & Missing Keywords Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Strengths */}
                <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
                  <div className="flex items-center gap-2 mb-3 text-emerald-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <h4 className="text-sm font-bold text-slate-900">Key Strengths</h4>
                  </div>
                  <ul className="space-y-2">
                    {analysis.strengths.map((str, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-600">
                        <span className="text-emerald-500 font-bold shrink-0 mt-0.5">✓</span>
                        <span>{str}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Missing Keywords */}
                <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
                  <div className="flex items-center gap-2 mb-3 text-amber-700">
                    <AlertTriangle className="w-4 h-4 text-amber-500" />
                    <h4 className="text-sm font-bold text-slate-900">Missing ATS Keywords</h4>
                  </div>
                  <p className="text-[11px] text-slate-500 mb-2.5">
                    Adding these recommended terms will improve resume screening pass rates:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {analysis.missingKeywords.map((kw, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded-md text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200"
                      >
                        + {kw}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Areas to Improve */}
              <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
                <div className="flex items-center gap-2 mb-3">
                  <TrendingUp className="w-4 h-4 text-indigo-600" />
                  <h4 className="text-sm font-bold text-slate-900">
                    Priority Improvement Recommendations
                  </h4>
                </div>

                <div className="space-y-3">
                  {analysis.improvementSuggestions.map((item, idx) => {
                    const priorityBadge =
                      item.priority === 'High'
                        ? 'bg-rose-50 text-rose-700 border-rose-200'
                        : item.priority === 'Medium'
                        ? 'bg-amber-50 text-amber-700 border-amber-200'
                        : 'bg-slate-100 text-slate-700 border-slate-200';

                    return (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl bg-slate-50/80 border border-slate-200/80 text-xs flex items-start gap-3"
                      >
                        <span
                          className={`px-2 py-0.5 rounded-md font-bold uppercase tracking-wider text-[10px] border shrink-0 ${priorityBadge}`}
                        >
                          {item.priority} Priority
                        </span>
                        <div>
                          <p className="font-bold text-slate-800">{item.category}</p>
                          <p className="text-slate-600 mt-0.5 leading-relaxed">{item.tip}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-slate-500">
                    Satisfied with your resume? Find customized roles.
                  </span>
                  <button
                    onClick={() => navigateToFeature('recommendations')}
                    className="flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold transition-colors"
                  >
                    <span>View Personalized Recommendations</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
