import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useJobs } from '../context/JobContext';
import { Job } from '../types';
import {
  PenTool,
  Sparkles,
  Copy,
  Download,
  Send,
  Check,
  Loader2,
  FileText,
  Briefcase,
  Building2,
  Sparkle
} from 'lucide-react';

export const CoverLetterGenerator: React.FC = () => {
  const { user } = useAuth();
  const { jobs, selectedJobForAction, applyToJob, isApplied, navigateToFeature } = useJobs();

  // Selected job
  const [selectedJobId, setSelectedJobId] = useState<string>(
    selectedJobForAction ? selectedJobForAction.id : jobs[0]?.id || ''
  );
  const [customJobTitle, setCustomJobTitle] = useState('');
  const [customCompany, setCustomCompany] = useState('');
  const [customDescription, setCustomDescription] = useState('');
  const [useCustomJob, setUseCustomJob] = useState(false);

  // Resume source
  const [resumeText, setResumeText] = useState(user?.resumeText || '');
  const [tone, setTone] = useState('Professional & Confident');

  // Generation state
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedLetter, setGeneratedLetter] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [appliedSuccess, setAppliedSuccess] = useState(false);

  // Sync selected job if changed in context
  useEffect(() => {
    if (selectedJobForAction) {
      setSelectedJobId(selectedJobForAction.id);
      setUseCustomJob(false);
    }
  }, [selectedJobForAction]);

  // Sync resume when user changes
  useEffect(() => {
    if (user?.resumeText && !resumeText) {
      setResumeText(user.resumeText);
    }
  }, [user]);

  const activeJob = jobs.find((j) => j.id === selectedJobId) || jobs[0];

  const handleGenerate = async () => {
    const jobTitle = useCustomJob ? customJobTitle : activeJob?.title;
    const company = useCustomJob ? customCompany : activeJob?.company;
    const jobDescription = useCustomJob ? customDescription : activeJob?.description;

    if (!jobTitle || !company) {
      alert('Please select or specify a target job title and company.');
      return;
    }

    setIsGenerating(true);
    setAppliedSuccess(false);

    try {
      const res = await fetch('/api/ai/cover-letter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resumeText,
          userProfile: user,
          jobTitle,
          company,
          jobDescription,
          tone,
        }),
      });
      const data = await res.json();
      if (data.success && data.coverLetter) {
        setGeneratedLetter(data.coverLetter);
      }
    } catch (err) {
      console.error('Cover letter generation error:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = () => {
    if (!generatedLetter) return;
    navigator.clipboard.writeText(generatedLetter);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (!generatedLetter) return;
    const blob = new Blob([generatedLetter], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const company = useCustomJob ? customCompany : activeJob?.company;
    link.download = `Cover_Letter_${(company || 'Application').replace(/\s+/g, '_')}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleApplyWithCoverLetter = () => {
    if (!activeJob || useCustomJob) return;
    const success = applyToJob(
      activeJob,
      'Applied with AI-generated tailored cover letter.',
      generatedLetter
    );
    if (success) {
      setAppliedSuccess(true);
      setTimeout(() => setAppliedSuccess(false), 3000);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-semibold mb-2">
          <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
          <span>Feature 4 &bull; Tailored Cover Letter Generator</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          AI Cover Letter Generator
        </h1>
        <p className="mt-1 text-sm text-slate-500 max-w-2xl">
          Instantly generate a tailored, persuasive cover letter matching your resume and concrete achievements to the specific job description and company mission.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Config Panel */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-indigo-600" />
              <span>Target Role Details</span>
            </h3>

            {/* Job selector toggle */}
            <div className="flex rounded-lg bg-slate-100 p-1 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setUseCustomJob(false)}
                className={`flex-1 py-1.5 rounded-md transition-all ${
                  !useCustomJob
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Select from Portal Jobs
              </button>
              <button
                type="button"
                onClick={() => setUseCustomJob(true)}
                className={`flex-1 py-1.5 rounded-md transition-all ${
                  useCustomJob
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Enter Custom Job
              </button>
            </div>

            {!useCustomJob ? (
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                  Choose Job Opening
                </label>
                <select
                  value={selectedJobId}
                  onChange={(e) => setSelectedJobId(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs sm:text-sm font-medium text-slate-800 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  {jobs.map((j) => (
                    <option key={j.id} value={j.id}>
                      {j.title} &mdash; {j.company} ({j.location})
                    </option>
                  ))}
                </select>

                {activeJob && (
                  <div className="mt-2.5 p-3 rounded-lg bg-slate-50 border border-slate-200/80 text-xs text-slate-600">
                    <p className="font-semibold text-slate-900">{activeJob.title} at {activeJob.company}</p>
                    <p className="mt-1 line-clamp-2 text-slate-500">{activeJob.description}</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                    Job Title
                  </label>
                  <input
                    type="text"
                    value={customJobTitle}
                    onChange={(e) => setCustomJobTitle(e.target.value)}
                    placeholder="e.g. Senior Machine Learning Engineer"
                    className="w-full px-3 py-2 text-xs sm:text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                    Company Name
                  </label>
                  <input
                    type="text"
                    value={customCompany}
                    onChange={(e) => setCustomCompany(e.target.value)}
                    placeholder="e.g. OpenAI / Google / Stripe"
                    className="w-full px-3 py-2 text-xs sm:text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                    Job Description (Paste Summary)
                  </label>
                  <textarea
                    rows={3}
                    value={customDescription}
                    onChange={(e) => setCustomDescription(e.target.value)}
                    placeholder="Paste key responsibilities or required technologies..."
                    className="w-full p-2.5 text-xs rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>
            )}

            {/* Tone selector */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
                Writing Tone
              </label>
              <select
                value={tone}
                onChange={(e) => setTone(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs sm:text-sm font-medium text-slate-800 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="Professional & Confident">Professional & Confident (Standard)</option>
                <option value="Executive & Strategic">Executive & Strategic</option>
                <option value="Creative & Engaging">Creative & Engaging</option>
                <option value="Concise & Data-Driven">Concise & Data-Driven</option>
              </select>
            </div>

            {/* Resume input */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                  Applicant Resume / Background
                </label>
                <span className="text-[11px] text-indigo-600 font-medium">
                  {user ? 'Linked from Profile' : 'Custom'}
                </span>
              </div>
              <textarea
                rows={6}
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
                placeholder="Paste or confirm your resume excerpt..."
                className="w-full p-2.5 text-xs font-mono rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-800"
              />
            </div>

            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-sky-600 hover:from-indigo-700 hover:to-sky-700 text-white font-semibold text-sm shadow-md shadow-indigo-600/20 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Drafting Custom Cover Letter...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Generate AI Cover Letter</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Output Panel */}
        <div className="lg:col-span-7">
          {!generatedLetter && !isGenerating && (
            <div className="bg-white rounded-xl border border-slate-200 p-12 text-center h-full flex flex-col items-center justify-center shadow-xs">
              <div className="w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4">
                <PenTool className="w-8 h-8" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Customized Cover Letter Output</h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-sm">
                Select your target role and resume, then generate a personalized letter highlighting your strengths and cultural fit.
              </p>
              <button
                onClick={handleGenerate}
                className="mt-5 px-4 py-2 bg-slate-900 text-white rounded-lg text-xs font-semibold hover:bg-slate-800"
              >
                Draft Sample Cover Letter
              </button>
            </div>
          )}

          {isGenerating && (
            <div className="bg-white rounded-xl border border-slate-200 p-12 text-center h-full flex flex-col items-center justify-center shadow-xs">
              <Loader2 className="w-10 h-10 animate-spin text-indigo-600 mb-4" />
              <h3 className="text-base font-bold text-slate-900">AI Is Crafting Your Cover Letter...</h3>
              <p className="text-xs text-slate-500 mt-1 max-w-xs">
                Aligning your projects and achievements with the employer's needs in a compelling narrative.
              </p>
            </div>
          )}

          {generatedLetter && !isGenerating && (
            <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4 animate-in fade-in duration-200">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                <div>
                  <h3 className="text-base font-bold text-slate-900">
                    Cover Letter for {!useCustomJob ? activeJob?.company : customCompany}
                  </h3>
                  <p className="text-xs text-slate-500">
                    Role: {!useCustomJob ? activeJob?.title : customJobTitle} &bull; Tone: {tone}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={handleCopy}
                    className="px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg flex items-center gap-1.5 transition-colors"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>

                  <button
                    onClick={handleDownload}
                    className="px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg flex items-center gap-1.5 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download</span>
                  </button>

                  {!useCustomJob && activeJob && (
                    <button
                      onClick={handleApplyWithCoverLetter}
                      className="px-3.5 py-1.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg flex items-center gap-1.5 shadow-xs transition-colors"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>{isApplied(activeJob.id) ? 'Update Application' : 'Apply With This Letter'}</span>
                    </button>
                  )}
                </div>
              </div>

              {appliedSuccess && (
                <div className="p-2.5 rounded-lg bg-emerald-100 text-emerald-900 text-xs font-semibold flex items-center gap-2 animate-in fade-in">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Cover letter saved and application logged in Application Tracker!</span>
                </div>
              )}

              {/* Editable letter body */}
              <div className="relative">
                <textarea
                  rows={16}
                  value={generatedLetter}
                  onChange={(e) => setGeneratedLetter(e.target.value)}
                  className="w-full p-4 rounded-xl border border-slate-200 text-slate-800 text-sm leading-relaxed font-sans focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-slate-50/50 resize-y"
                />
                <span className="text-[11px] text-slate-400 block mt-1 text-right">
                  {generatedLetter.split(/\s+/).filter(Boolean).length} words &bull; Click anywhere in the text to make quick edits
                </span>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span>Ready for the interview stage?</span>
                <button
                  onClick={() => navigateToFeature('interview', activeJob)}
                  className="font-semibold text-indigo-600 hover:text-indigo-800 hover:underline"
                >
                  Prepare Interview Questions &rarr;
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
