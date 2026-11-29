import React, { useState, useEffect } from 'react';
import { useJobs } from '../context/JobContext';
import { useAuth } from '../context/AuthContext';
import { InterviewQuestion, InterviewFeedback, InterviewRoundType } from '../types';
import {
  HelpCircle,
  Sparkles,
  Award,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
  Send,
  Loader2,
  ChevronRight,
  BookOpen,
  Briefcase,
  Lightbulb,
  RotateCcw,
  Code,
  Users,
  Building2,
  Check,
  Target
} from 'lucide-react';

const COMPREHENSIVE_IT_ROLES = [
  'Senior Full Stack Developer (React & Node.js)',
  'Frontend Engineer (React / TypeScript / Next.js)',
  'Backend Engineer (Java, Spring Boot & Microservices)',
  'Python Backend & FastAPI Developer',
  'Generative AI & LLM Solutions Engineer',
  'Machine Learning Engineer (PyTorch & NLP)',
  'Cloud DevOps & SRE Engineer (AWS / Kubernetes)',
  'Data Engineer (PySpark, Databricks & SQL)',
  'Data Scientist & Analytics Specialist',
  'QA Automation Test Engineer (Selenium / Playwright)',
  'Mobile App Developer (Android Kotlin & Flutter)',
  'Cybersecurity Analyst & SOC Specialist',
  'Lead UI/UX & Product Designer',
  'IT Systems & Database Administrator (PostgreSQL)',
  'Product Manager (IT & Agile Scrum)',
  'Fresher / Trainee Software Engineer',
];

export const InterviewPrep: React.FC = () => {
  const { user } = useAuth();
  const { jobs, selectedJobForAction } = useJobs();

  // Selected role
  const [targetTitle, setTargetTitle] = useState<string>(
    selectedJobForAction ? selectedJobForAction.title : COMPREHENSIVE_IT_ROLES[0]
  );
  const [targetCompany, setTargetCompany] = useState<string>(
    selectedJobForAction ? selectedJobForAction.company : 'Top Indian Tech Organization'
  );

  // Round filter tab: All, Technical, HR
  const [activeRoundFilter, setActiveRoundFilter] = useState<'All' | 'Technical' | 'HR'>('All');

  // Questions state
  const [questions, setQuestions] = useState<InterviewQuestion[]>([]);
  const [isGeneratingQuestions, setIsGeneratingQuestions] = useState(false);
  const [activeQuestionIndex, setActiveQuestionIndex] = useState(0);

  // User answer & evaluation
  const [userAnswer, setUserAnswer] = useState('');
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [feedback, setFeedback] = useState<InterviewFeedback | null>(null);

  // Stored feedback per question
  const [savedFeedbackMap, setSavedFeedbackMap] = useState<Record<string, InterviewFeedback>>({});

  useEffect(() => {
    if (selectedJobForAction) {
      setTargetTitle(selectedJobForAction.title);
      setTargetCompany(selectedJobForAction.company);
    }
  }, [selectedJobForAction]);

  const handleGenerateQuestions = async (roleOverride?: string) => {
    const roleToUse = roleOverride || targetTitle;
    setIsGeneratingQuestions(true);
    setFeedback(null);
    setUserAnswer('');
    setActiveQuestionIndex(0);

    const foundJob = jobs.find((j) => j.title === roleToUse);

    try {
      const res = await fetch('/api/ai/interview-prep/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jobTitle: roleToUse,
          company: targetCompany,
          experienceLevel: foundJob?.experienceLevel || 'Mid-Senior',
          skills: foundJob?.skills || user?.skills || ['Software Engineering'],
          roundType: 'Both',
        }),
      });

      const data = await res.json();
      if (data.success && Array.isArray(data.questions)) {
        setQuestions(data.questions);
      }
    } catch (err) {
      console.error('Interview questions error:', err);
    } finally {
      setIsGeneratingQuestions(false);
    }
  };

  useEffect(() => {
    if (questions.length === 0) {
      handleGenerateQuestions();
    }
  }, []);

  // Filter questions based on active round tab
  const filteredQuestions = questions.filter((q) => {
    if (activeRoundFilter === 'All') return true;
    return q.roundType === activeRoundFilter;
  });

  const activeQuestion = filteredQuestions[activeQuestionIndex] || filteredQuestions[0];

  const handleEvaluateAnswer = async () => {
    if (!activeQuestion || !userAnswer.trim()) return;
    setIsEvaluating(true);

    try {
      const res = await fetch('/api/ai/interview-prep/evaluate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: activeQuestion.question,
          answer: userAnswer,
          jobTitle: targetTitle,
          roundType: activeQuestion.roundType,
        }),
      });

      const data = await res.json();
      if (data.success && data.feedback) {
        setFeedback(data.feedback);
        setSavedFeedbackMap((prev) => ({
          ...prev,
          [activeQuestion.id]: data.feedback,
        }));
      }
    } catch (err) {
      console.error('Answer evaluation error:', err);
    } finally {
      setIsEvaluating(false);
    }
  };

  const handleSelectQuestion = (idx: number) => {
    setActiveQuestionIndex(idx);
    const q = filteredQuestions[idx];
    if (q && savedFeedbackMap[q.id]) {
      setFeedback(savedFeedbackMap[q.id]);
    } else {
      setFeedback(null);
      setUserAnswer('');
    }
  };

  const getDifficultyBadge = (diff: string) => {
    if (diff === 'Hard') return 'bg-rose-50 text-rose-700 border-rose-200';
    if (diff === 'Medium') return 'bg-amber-50 text-amber-700 border-amber-200';
    return 'bg-emerald-50 text-emerald-700 border-emerald-200';
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 text-sky-700 border border-sky-200 text-xs font-semibold mb-2">
              <Sparkles className="w-3.5 h-3.5 text-sky-600" />
              <span>Feature 5 &bull; Technical & HR Interview Preparation</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              AI Interview Preparation Arena
            </h1>
            <p className="mt-1 text-sm text-slate-500 max-w-2xl">
              Covers every role in the IT & software industry. Practice realistic <strong>Technical Round</strong> and <strong>HR Round</strong> questions and get instant AI scoring, feedback, and model answers.
            </p>
          </div>

          {/* Role selector dropdown */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 w-full lg:w-auto">
            <div className="w-full sm:w-auto">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                Select IT Role:
              </label>
              <select
                value={targetTitle}
                onChange={(e) => {
                  setTargetTitle(e.target.value);
                  handleGenerateQuestions(e.target.value);
                }}
                className="px-3.5 py-2 text-xs font-semibold rounded-xl border border-slate-200 bg-slate-50 text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500 w-full sm:w-72"
              >
                {COMPREHENSIVE_IT_ROLES.map((role) => (
                  <option key={role} value={role}>
                    {role}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={() => handleGenerateQuestions()}
              disabled={isGeneratingQuestions}
              className="mt-auto px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-semibold shadow-xs flex items-center justify-center gap-1.5 transition-all w-full sm:w-auto disabled:opacity-60"
            >
              <RotateCcw className={`w-3.5 h-3.5 ${isGeneratingQuestions ? 'animate-spin' : ''}`} />
              <span>{isGeneratingQuestions ? 'Generating...' : 'Refresh Questions'}</span>
            </button>
          </div>
        </div>

        {/* Round Filter Tabs */}
        <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl text-xs font-semibold">
            <button
              onClick={() => {
                setActiveRoundFilter('All');
                setActiveQuestionIndex(0);
              }}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg transition-all ${
                activeRoundFilter === 'All'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <span>All Questions ({questions.length})</span>
            </button>

            <button
              onClick={() => {
                setActiveRoundFilter('Technical');
                setActiveQuestionIndex(0);
              }}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg transition-all ${
                activeRoundFilter === 'Technical'
                  ? 'bg-white text-indigo-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Code className="w-3.5 h-3.5 text-indigo-600" />
              <span>Technical Round ({questions.filter((q) => q.roundType === 'Technical').length})</span>
            </button>

            <button
              onClick={() => {
                setActiveRoundFilter('HR');
                setActiveQuestionIndex(0);
              }}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg transition-all ${
                activeRoundFilter === 'HR'
                  ? 'bg-white text-purple-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Users className="w-3.5 h-3.5 text-purple-600" />
              <span>HR Round ({questions.filter((q) => q.roundType === 'HR').length})</span>
            </button>
          </div>

          <span className="text-xs text-slate-500 font-medium">
            Active Role: <strong className="text-slate-800">{targetTitle}</strong>
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Questions List */}
        <div className="lg:col-span-5 space-y-3">
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                {activeRoundFilter === 'All'
                  ? 'Technical & HR Questions'
                  : `${activeRoundFilter} Round Questions`} ({filteredQuestions.length})
              </h3>
              <span className="text-[11px] text-slate-400">
                Indian IT Curriculum
              </span>
            </div>

            {isGeneratingQuestions && (
              <div className="py-8 text-center">
                <Loader2 className="w-8 h-8 animate-spin text-sky-600 mx-auto mb-2" />
                <p className="text-xs text-slate-500">Generating tailored IT & HR questions...</p>
              </div>
            )}

            {!isGeneratingQuestions && (
              <div className="space-y-2">
                {filteredQuestions.map((q, idx) => {
                  const isCurrent = idx === activeQuestionIndex;
                  const hasAnswered = !!savedFeedbackMap[q.id];

                  const roundBadge =
                    q.roundType === 'Technical'
                      ? 'bg-indigo-50 text-indigo-700 border-indigo-200'
                      : 'bg-purple-50 text-purple-700 border-purple-200';

                  return (
                    <button
                      key={q.id || idx}
                      onClick={() => handleSelectQuestion(idx)}
                      className={`w-full text-left p-3 rounded-xl border transition-all ${
                        isCurrent
                          ? 'bg-sky-50/70 border-sky-300 shadow-xs ring-1 ring-sky-300'
                          : 'bg-white hover:bg-slate-50 border-slate-200'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border ${roundBadge}`}
                          >
                            {q.roundType} Round
                          </span>
                          <span className="text-[10px] font-semibold text-slate-500">
                            {q.category}
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <span
                            className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border ${getDifficultyBadge(
                              q.difficulty
                            )}`}
                          >
                            {q.difficulty}
                          </span>
                          {hasAnswered && (
                            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                              {savedFeedbackMap[q.id].score}/10
                            </span>
                          )}
                        </div>
                      </div>

                      <p
                        className={`text-xs font-medium line-clamp-2 leading-relaxed ${
                          isCurrent ? 'text-sky-950 font-semibold' : 'text-slate-800'
                        }`}
                      >
                        Q{idx + 1}. {q.question}
                      </p>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Question Details, Answer Input & Feedback */}
        <div className="lg:col-span-7 space-y-4">
          {activeQuestion && (
            <div className="bg-white rounded-xl border border-slate-200 p-5 sm:p-6 shadow-xs space-y-5">
              {/* Question Header */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-xs font-bold uppercase px-2.5 py-0.5 rounded-md border ${
                        activeQuestion.roundType === 'Technical'
                          ? 'bg-indigo-50 text-indigo-700 border-indigo-200'
                          : 'bg-purple-50 text-purple-700 border-purple-200'
                      }`}
                    >
                      {activeQuestion.roundType} Round
                    </span>
                    <span className="text-xs font-semibold text-slate-500">
                      {activeQuestion.category}
                    </span>
                  </div>

                  <span
                    className={`text-xs font-bold uppercase px-2 py-0.5 rounded-md border ${getDifficultyBadge(
                      activeQuestion.difficulty
                    )}`}
                  >
                    {activeQuestion.difficulty} Level
                  </span>
                </div>

                <h2 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                  {activeQuestion.question}
                </h2>

                {/* Interviewer evaluation focus */}
                {activeQuestion.suggestedFocus && (
                  <div className="mt-3 p-3 rounded-lg bg-slate-50 border border-slate-200/80 text-xs text-slate-600 flex items-start gap-2">
                    <Lightbulb className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                    <div>
                      <span className="font-semibold text-slate-800">
                        {activeQuestion.roundType === 'Technical' ? 'Technical Focus: ' : 'HR Evaluation Focus: '}
                      </span>
                      <span>{activeQuestion.suggestedFocus}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* User Answer Text Box */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Your Response
                  </label>
                  <span className="text-[11px] text-slate-400">
                    {userAnswer.split(/\s+/).filter(Boolean).length} words
                  </span>
                </div>

                <textarea
                  rows={6}
                  value={userAnswer}
                  onChange={(e) => setUserAnswer(e.target.value)}
                  placeholder={
                    activeQuestion.roundType === 'Technical'
                      ? 'Explain your technical approach, architecture trade-offs, algorithms, or framework mechanics...'
                      : 'Share your background, STAR situation, teamwork perspective, or professional expectations...'
                  }
                  className="w-full p-3.5 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-800 leading-relaxed focus:outline-none focus:ring-2 focus:ring-sky-500 resize-y"
                />

                <div className="mt-3 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      if (activeQuestion.roundType === 'Technical') {
                        setUserAnswer(
                          `Here is my architectural strategy for this:\n\n1. Analysis: Isolate latency bottlenecks and partition high-throughput traffic.\n2. Implementation: Utilize asynchronous workers with connection pool management and Redis caching.\n3. Outcome: Achieved 99.95% SLA with sub-50ms p99 latency.`
                        );
                      } else {
                        setUserAnswer(
                          `Throughout my IT career in fast-paced software environments, I prioritize clear stakeholder communication:\n\n- Situation: Tight sprint deadline with evolving feature scope.\n- Action: Facilitated a trade-off discussion focusing on critical MVP user paths first.\n- Result: Shipped successfully on time with zero production incidents.`
                        );
                      }
                    }}
                    className="text-xs text-sky-600 hover:text-sky-800 font-medium"
                  >
                    Load structured template
                  </button>

                  <button
                    onClick={handleEvaluateAnswer}
                    disabled={isEvaluating || !userAnswer.trim()}
                    className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-700 hover:to-indigo-700 text-white text-xs font-semibold rounded-xl shadow-md shadow-sky-600/20 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60"
                  >
                    {isEvaluating ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Evaluating with AI...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        <span>Evaluate {activeQuestion.roundType} Answer</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* AI Evaluation Feedback Card */}
              {feedback && (
                <div className="mt-6 pt-5 border-t border-slate-100 space-y-4 animate-in fade-in">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Award className="w-5 h-5 text-sky-600" />
                      <h4 className="text-sm font-bold text-slate-900">
                        AI {activeQuestion.roundType} Evaluation
                      </h4>
                    </div>
                    <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-100 text-sky-900 font-extrabold text-sm">
                      <span>Score: {feedback.score} / 10</span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium bg-sky-50/50 p-3 rounded-lg border border-sky-100">
                    {feedback.summary}
                  </p>

                  {/* Technical or HR specific critique callout */}
                  {feedback.technicalFeedback && (
                    <div className="p-3 rounded-xl bg-indigo-50 border border-indigo-100 text-xs text-indigo-950">
                      <span className="font-bold text-indigo-900">Technical Rigor Assessment: </span>
                      <span>{feedback.technicalFeedback}</span>
                    </div>
                  )}

                  {feedback.hrFeedback && (
                    <div className="p-3 rounded-xl bg-purple-50 border border-purple-100 text-xs text-purple-950">
                      <span className="font-bold text-purple-900">HR & Behavioral Assessment: </span>
                      <span>{feedback.hrFeedback}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {/* Strengths */}
                    <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-100 text-xs">
                      <p className="font-bold text-emerald-900 mb-2 flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        <span>What You Did Well</span>
                      </p>
                      <ul className="space-y-1.5 text-slate-700">
                        {feedback.strengths.map((str, sIdx) => (
                          <li key={sIdx} className="flex items-start gap-1.5">
                            <span className="text-emerald-500 font-bold shrink-0">&bull;</span>
                            <span>{str}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Improvements */}
                    <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-100 text-xs">
                      <p className="font-bold text-amber-900 mb-2 flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                        <span>Ways to Strengthen</span>
                      </p>
                      <ul className="space-y-1.5 text-slate-700">
                        {feedback.areasForImprovement.map((area, aIdx) => (
                          <li key={aIdx} className="flex items-start gap-1.5">
                            <span className="text-amber-500 font-bold shrink-0">&bull;</span>
                            <span>{area}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Better Answer Example */}
                  {feedback.betterAnswerExample && (
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1.5">
                      <p className="font-bold text-slate-900 flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5 text-indigo-600" />
                        <span>Top 1% Candidate Model Answer ({activeQuestion.roundType}):</span>
                      </p>
                      <p className="text-slate-600 italic leading-relaxed">
                        "{feedback.betterAnswerExample}"
                      </p>
                    </div>
                  )}

                  {/* Next Question Navigation */}
                  {activeQuestionIndex < filteredQuestions.length - 1 && (
                    <div className="pt-2 flex justify-end">
                      <button
                        onClick={() => handleSelectQuestion(activeQuestionIndex + 1)}
                        className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5"
                      >
                        <span>Next Question</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
