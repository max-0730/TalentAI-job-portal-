export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  avatar: string;
  title: string;
  experienceYears: number;
  education: string;
  location: string; // Indian city e.g. 'Bengaluru', 'Hyderabad', 'Pune', 'Delhi-NCR', 'Chennai', 'Mumbai'
  state?: string;
  preferredWorkType: 'Remote' | 'Hybrid' | 'Onsite' | 'Any';
  skills: string[];
  resumeText: string;
  createdAt: string;
  authProvider?: 'google' | 'email';
}

export interface Job {
  id: string;
  title: string;
  company: string;
  companyLogo: string;
  location: string; // Indian city / tech hub
  area: string; // Specific tech park / area e.g. 'Whitefield, Bengaluru'
  state: string;
  type: 'Full-time' | 'Contract' | 'Part-time' | 'Remote' | 'Hybrid';
  salaryRange: string; // e.g. '₹16 - ₹24 LPA'
  postedDate: string;
  experienceLevel: 'Fresher' | 'Junior' | 'Mid' | 'Senior' | 'Lead';
  department: string;
  itRoleCategory:
    | 'Frontend'
    | 'Backend'
    | 'Full Stack'
    | 'AI & Machine Learning'
    | 'Cloud & DevOps'
    | 'Data Science & Big Data'
    | 'QA & Automation'
    | 'Mobile Development'
    | 'Cybersecurity'
    | 'UI/UX & Product Design'
    | 'Product & Agile'
    | 'IT Systems & Database';
  description: string;
  requirements: string[];
  skills: string[];
  benefits: string[];
  indeedReference?: {
    isIndeedVerified: boolean;
    urgentlyHiring: boolean;
    rating: number;
    reviewCount: number;
    jobSource: 'Indeed India';
  };
}

export type ApplicationStatus = 'Applied' | 'Interview' | 'Shortlisted' | 'Rejected';

export interface JobApplication {
  id: string;
  userId: string;
  jobId: string;
  jobTitle: string;
  company: string;
  companyLogo?: string;
  location: string;
  salaryRange?: string;
  appliedDate: string;
  status: ApplicationStatus;
  notes: string;
  coverLetter?: string;
  interviewDate?: string;
  interviewRound?: string;
}

export interface ResumeAnalysisResult {
  atsScore: number;
  overallRating: string;
  summary: string;
  extractedSkills: string[];
  strengths: string[];
  missingKeywords: string[];
  improvementSuggestions: {
    category: string;
    tip: string;
    priority: 'High' | 'Medium' | 'Low';
  }[];
}

export interface JobMatchRecommendation {
  job: Job;
  matchScore: number;
  matchReason: string;
  matchedSkills: string[];
  missingSkills: string[];
  proximityNote?: string;
  fitLevel: 'Strong Match' | 'Good Match' | 'Potential Match';
}

export type InterviewRoundType = 'Technical' | 'HR';

export interface InterviewQuestion {
  id: string;
  question: string;
  roundType: InterviewRoundType;
  category: 'Technical' | 'HR' | 'System Design' | 'Coding Fundamentals' | 'Culture & Behavioral';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  suggestedFocus: string;
  sampleAnswer?: string;
}

export interface InterviewFeedback {
  score: number; // 1-10
  roundType?: InterviewRoundType;
  summary: string;
  technicalFeedback?: string;
  hrFeedback?: string;
  strengths: string[];
  areasForImprovement: string[];
  betterAnswerExample: string;
}
