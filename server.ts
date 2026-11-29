import express, { Request, Response } from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '10mb' }));

// Initialize Google GenAI client
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey && apiKey !== 'MY_GEMINI_API_KEY') {
  ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// -------------------------------------------------------------
// FEATURE 1: AI-Powered Job Search
// -------------------------------------------------------------
app.post('/api/ai/job-search', async (req: Request, res: Response) => {
  const { query, jobs } = req.body;
  if (!query || !Array.isArray(jobs)) {
    return res.status(400).json({ error: 'Missing query or jobs array' });
  }

  if (ai) {
    try {
      const prompt = `You are an AI Job Matching Engine.
Candidate Search Query: "${query}"
Available Jobs:
${JSON.stringify(
  jobs.map((j: any) => ({
    id: j.id,
    title: j.title,
    company: j.company,
    location: j.location,
    type: j.type,
    skills: j.skills,
    experienceLevel: j.experienceLevel,
    description: j.description.slice(0, 200),
  })),
  null,
  2
)}

Task:
Analyze candidate query intent (roles, skills, work type, seniority, topics).
Score each job from 0 to 100 based on semantic relevance to the query.
Provide a concise 1-sentence match rationale for why the job matches or relates to the query.
Return JSON with ranked jobs.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              extractedIntent: {
                type: Type.STRING,
                description: 'Summary of what the candidate is looking for',
              },
              rankedJobIds: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    jobId: { type: Type.STRING },
                    matchScore: { type: Type.NUMBER },
                    matchRationale: { type: Type.STRING },
                  },
                  required: ['jobId', 'matchScore', 'matchRationale'],
                },
              },
            },
            required: ['extractedIntent', 'rankedJobIds'],
          },
        },
      });

      const parsed = JSON.parse(response.text || '{}');
      return res.json({
        success: true,
        extractedIntent: parsed.extractedIntent || 'Search analysis complete',
        results: parsed.rankedJobIds || [],
      });
    } catch (err: any) {
      console.error('AI Job Search error:', err?.message || err);
    }
  }

  // Fallback intelligent fuzzy search if AI is unavailable
  const qLower = query.toLowerCase();
  const qTokens = qLower.split(/\s+/).filter(Boolean);

  const fallbackResults = jobs.map((j: any) => {
    let score = 30;
    const titleMatch = qTokens.some((t: string) => j.title.toLowerCase().includes(t));
    const skillMatchCount = j.skills.filter((s: string) => qTokens.some((t: string) => s.toLowerCase().includes(t))).length;
    const locMatch = qTokens.some((t: string) => j.location.toLowerCase().includes(t) || j.type.toLowerCase().includes(t));

    if (titleMatch) score += 35;
    score += Math.min(skillMatchCount * 15, 30);
    if (locMatch) score += 10;
    if (score > 98) score = 98;

    return {
      jobId: j.id,
      matchScore: Math.min(100, score),
      matchRationale: `Matches skills (${j.skills.slice(0, 3).join(', ')}) and role requirements.`,
    };
  }).sort((a: any, b: any) => b.matchScore - a.matchScore);

  return res.json({
    success: true,
    extractedIntent: `Keywords matching "${query}"`,
    results: fallbackResults,
  });
});

// -------------------------------------------------------------
// FEATURE 2: AI Resume Analyzer
// -------------------------------------------------------------
app.post('/api/ai/resume-analyzer', async (req: Request, res: Response) => {
  const { resumeText, targetRole } = req.body;
  if (!resumeText) {
    return res.status(400).json({ error: 'Resume text is required' });
  }

  if (ai) {
    try {
      const prompt = `You are an expert ATS (Applicant Tracking System) and Senior Technical Recruiter.
Analyze this resume ${targetRole ? `for a target role of "${targetRole}"` : 'for modern tech and engineering roles'}:

RESUME:
"""
${resumeText}
"""

Provide an honest, in-depth evaluation:
1. ATS compatibility score (0-100)
2. Overall rating ("Exceptional", "Strong", "Good", "Needs Improvement")
3. Executive summary of applicant profile
4. Extracted technical & soft skills
5. Key strengths in experience and achievements
6. Missing keywords and industry terms that would improve ATS pass rate
7. Concrete, prioritized improvement tips (High/Medium/Low priority) with specific advice.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              atsScore: { type: Type.NUMBER },
              overallRating: { type: Type.STRING },
              summary: { type: Type.STRING },
              extractedSkills: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              strengths: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              missingKeywords: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              improvementSuggestions: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    category: { type: Type.STRING },
                    tip: { type: Type.STRING },
                    priority: { type: Type.STRING },
                  },
                  required: ['category', 'tip', 'priority'],
                },
              },
            },
            required: [
              'atsScore',
              'overallRating',
              'summary',
              'extractedSkills',
              'strengths',
              'missingKeywords',
              'improvementSuggestions',
            ],
          },
        },
      });

      const parsed = JSON.parse(response.text || '{}');
      return res.json({ success: true, analysis: parsed });
    } catch (err: any) {
      console.error('AI Resume Analyzer error:', err?.message || err);
    }
  }

  // Fallback analysis
  const words = resumeText.split(/\s+/);
  const commonTech = ['React', 'TypeScript', 'Node.js', 'Python', 'SQL', 'Docker', 'AWS', 'Git', 'REST API', 'Tailwind CSS', 'Next.js', 'PostgreSQL'];
  const foundSkills = commonTech.filter(tech => new RegExp(`\\b${tech}\\b`, 'i').test(resumeText));
  const missingTech = commonTech.filter(tech => !foundSkills.includes(tech)).slice(0, 4);

  return res.json({
    success: true,
    analysis: {
      atsScore: Math.min(94, Math.max(65, foundSkills.length * 9 + 40)),
      overallRating: foundSkills.length > 5 ? 'Strong Candidate' : 'Good Foundation',
      summary: `Well-structured resume with ${words.length} words highlighting solid technical foundations in modern software development.`,
      extractedSkills: foundSkills.length > 0 ? foundSkills : ['Web Development', 'Problem Solving', 'Software Engineering'],
      strengths: [
        'Clear chronological career progression and identifiable project responsibilities.',
        'Good inclusion of standard industry tools and programming languages.',
        'Structured layout suitable for applicant tracking parsing.'
      ],
      missingKeywords: missingTech.length > 0 ? missingTech : ['CI/CD Pipelines', 'System Architecture', 'Cloud Infrastructure', 'Unit Testing'],
      improvementSuggestions: [
        {
          category: 'Quantifiable Metrics',
          tip: 'Enhance bullet points with specific metrics (e.g. "improved latency by 35%" or "served 50,000 users").',
          priority: 'High',
        },
        {
          category: 'Keyword Optimization',
          tip: 'Incorporate missing modern stack keywords like Docker, CI/CD, and Cloud services in your technical skills section.',
          priority: 'Medium',
        },
        {
          category: 'Action Verbs',
          tip: 'Begin each bullet with decisive leadership action verbs (Spearheaded, Architected, Automated).',
          priority: 'Low',
        },
      ],
    },
  });
});

// -------------------------------------------------------------
// FEATURE 3: Personalized Job Recommendations
// -------------------------------------------------------------
app.post('/api/ai/job-recommendations', async (req: Request, res: Response) => {
  const { profile, jobs } = req.body;
  if (!profile || !Array.isArray(jobs)) {
    return res.status(400).json({ error: 'Profile and jobs array required' });
  }

  if (ai) {
    try {
      const prompt = `You are a Career Recommendation AI.
Analyze candidate profile against the list of jobs:

Candidate Profile:
- Name: ${profile.name}
- Title: ${profile.title}
- Experience: ${profile.experienceYears || 'N/A'} years
- Education: ${profile.education || 'N/A'}
- Location: ${profile.location || 'N/A'}
- Preferred Work: ${profile.preferredWorkType || 'Any'}
- Skills: ${(profile.skills || []).join(', ')}

Available Jobs:
${JSON.stringify(
  jobs.map((j: any) => ({
    id: j.id,
    title: j.title,
    company: j.company,
    location: j.location,
    type: j.type,
    experienceLevel: j.experienceLevel,
    skills: j.skills,
    description: j.description.slice(0, 180),
  })),
  null,
  2
)}

Task:
Calculate a personalized match score (0 to 100) for each job based on:
1. Skills overlap
2. Experience seniority fit
3. Location / Remote preferences
4. Career path trajectory
Determine fitLevel: "Strong Match" (85-100), "Good Match" (70-84), or "Potential Match" (<70).
Explain why in matchReason (1-2 sentences).
List matchedSkills and missingSkills.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                jobId: { type: Type.STRING },
                matchScore: { type: Type.NUMBER },
                fitLevel: { type: Type.STRING },
                matchReason: { type: Type.STRING },
                matchedSkills: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
                missingSkills: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
              },
              required: [
                'jobId',
                'matchScore',
                'fitLevel',
                'matchReason',
                'matchedSkills',
                'missingSkills',
              ],
            },
          },
        },
      });

      const parsed = JSON.parse(response.text || '[]');
      return res.json({ success: true, recommendations: parsed });
    } catch (err: any) {
      console.error('AI Job Recommendations error:', err?.message || err);
    }
  }

  // Fallback recommendation logic
  const userSkills: string[] = profile.skills || [];
  const recs = jobs.map((job: any) => {
    const jobSkills: string[] = job.skills || [];
    const matched = jobSkills.filter((s: string) =>
      userSkills.some((us: string) => us.toLowerCase() === s.toLowerCase())
    );
    const missing = jobSkills.filter((s: string) => !matched.includes(s));
    const skillRatio = jobSkills.length > 0 ? matched.length / jobSkills.length : 0.5;
    let score = Math.round(50 + skillRatio * 45);

    if (profile.preferredWorkType === 'Remote' && (job.type === 'Remote' || job.location.includes('Remote'))) {
      score = Math.min(99, score + 5);
    }

    const fitLevel = score >= 85 ? 'Strong Match' : score >= 70 ? 'Good Match' : 'Potential Match';

    return {
      jobId: job.id,
      matchScore: score,
      fitLevel,
      matchReason: `Aligns well with your background in ${matched.slice(0, 2).join(' & ') || 'software development'} and your ${profile.experienceYears || '3+'} years of experience.`,
      matchedSkills: matched.length > 0 ? matched : ['Software Development'],
      missingSkills: missing.slice(0, 3),
    };
  }).sort((a: any, b: any) => b.matchScore - a.matchScore);

  return res.json({ success: true, recommendations: recs });
});

// -------------------------------------------------------------
// FEATURE 4: AI Cover Letter Generator
// -------------------------------------------------------------
app.post('/api/ai/cover-letter', async (req: Request, res: Response) => {
  const { resumeText, userProfile, jobTitle, company, jobDescription, tone } = req.body;
  if (!jobTitle || !company) {
    return res.status(400).json({ error: 'Job title and company are required' });
  }

  const selectedTone = tone || 'Professional and Confident';

  if (ai) {
    try {
      const prompt = `You are an elite career coach and executive resume writer.
Write a highly compelling, tailored, modern cover letter for:

Candidate Information:
- Name: ${userProfile?.name || 'Applicant'}
- Email: ${userProfile?.email || 'email@example.com'}
- Current Title: ${userProfile?.title || 'Software Professional'}
- Skills: ${(userProfile?.skills || []).join(', ')}
- Resume Excerpt:
"""
${(resumeText || '').slice(0, 1500)}
"""

Target Role:
- Position: ${jobTitle}
- Company: ${company}
- Job Description:
"""
${(jobDescription || '').slice(0, 1200)}
"""

Tone: ${selectedTone}

Instructions:
- Write a 3 to 4 paragraph modern cover letter.
- Hook the hiring manager in the opening with excitement for ${company} and the ${jobTitle} role.
- In the body paragraphs, directly map candidate achievements to key requirements of the role.
- Conclude with a strong, confident call to action for an interview.
- Do NOT include bracketed placeholders like "[Insert Date]"; fill in realistic information.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: prompt,
      });

      return res.json({
        success: true,
        coverLetter: response.text || 'Cover letter generation failed',
      });
    } catch (err: any) {
      console.error('AI Cover Letter error:', err?.message || err);
    }
  }

  // Fallback cover letter
  const candidateName = userProfile?.name || 'Alex Chen';
  const candidateEmail = userProfile?.email || 'alex.chen@example.com';
  const candidateSkills = (userProfile?.skills || ['React', 'TypeScript', 'Node.js']).slice(0, 4).join(', ');

  const fallbackLetter = `Dear Hiring Team at ${company},

I am writing to express my enthusiastic interest in the ${jobTitle} position at ${company}. With a proven track record in software engineering and hands-on expertise with ${candidateSkills}, I have closely followed ${company}'s impressive growth and culture of technical innovation.

In my previous roles, I led initiatives to design scalable architectures, optimize system throughput, and translate complex technical challenges into seamless user experiences. My experience working across cross-functional teams has taught me the importance of rapid iteration, rigorous code quality, and customer-obsessed execution. I am confident that my skills in modern cloud stacks and iterative delivery will enable me to make an immediate impact on your product roadmap.

I would welcome the opportunity to discuss how my technical background and passion for building high-impact solutions align with ${company}'s ambitious goals. Thank you for your time and consideration.

Sincerely,
${candidateName}
${candidateEmail}`;

  return res.json({ success: true, coverLetter: fallbackLetter });
});

// -------------------------------------------------------------
// FEATURE 5: AI Interview Preparation (Technical & HR Rounds)
// -------------------------------------------------------------
app.post('/api/ai/interview-prep/generate', async (req: Request, res: Response) => {
  const { jobTitle, company, experienceLevel, skills, roundType } = req.body;
  if (!jobTitle) {
    return res.status(400).json({ error: 'Job title is required' });
  }

  const requestedRound = roundType || 'Both'; // 'Technical' | 'HR' | 'Both'

  if (ai) {
    try {
      const prompt = `You are a Senior Principal Interviewer and HR Hiring Lead in the Indian IT and Software Industry (like Infosys, TCS, Swiggy, Razorpay, PhonePe, Flipkart).
Generate accurate, high-impact interview questions for the following role:
- Role / Position: ${jobTitle}
- Company: ${company || 'Top Tech Product / IT Firm'}
- Experience Level: ${experienceLevel || 'Mid-Senior'}
- Core Technical Skills: ${(skills || []).join(', ')}
- Target Round: ${requestedRound}

Generate a comprehensive set of 6 questions:
1. TECHNICAL ROUND questions (3-4 questions):
   - In-depth technical fundamentals, language internals (e.g., Java, JavaScript, Python, Go, C#), concurrency, memory models.
   - Real-world System Architecture, scalability, database indexing, microservices, caching (Redis/Kafka), or modern frontend/cloud stack.
   - Code optimization, debugging, and live algorithmic trade-offs.
2. HR ROUND questions (2-3 questions):
   - Behavioral & culture fit in fast-paced software sprints (STAR method).
   - Handling project timeline pressure, managing disagreements with tech leads/PMs.
   - Career aspirations, motivation for joining ${company || 'this organization'}, and expectations regarding hybrid office work in India tech hubs (e.g. Bengaluru/Hyderabad/Pune).

For each question provide:
- id: unique string e.g. "tech-1", "hr-1"
- roundType: "Technical" or "HR"
- category: "Technical" | "HR" | "System Design" | "Coding Fundamentals" | "Culture & Behavioral"
- difficulty: "Easy" | "Medium" | "Hard"
- question: clear, professional, realistic interview question
- suggestedFocus: exact evaluation criteria of what top tech interviewers and HR look for
- sampleAnswer: a clear, concise outline of an exemplary answer`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                roundType: { type: Type.STRING },
                category: { type: Type.STRING },
                difficulty: { type: Type.STRING },
                question: { type: Type.STRING },
                suggestedFocus: { type: Type.STRING },
                sampleAnswer: { type: Type.STRING },
              },
              required: ['id', 'roundType', 'category', 'difficulty', 'question', 'suggestedFocus', 'sampleAnswer'],
            },
          },
        },
      });

      const parsed = JSON.parse(response.text || '[]');
      return res.json({ success: true, questions: parsed });
    } catch (err: any) {
      console.error('AI Interview Question Generation error:', err?.message || err);
    }
  }

  // Fallback questions with both Technical and HR rounds
  const fallbackQuestions = [
    {
      id: 'tech-1',
      roundType: 'Technical',
      category: 'Technical',
      difficulty: 'Medium',
      question: `For the role of ${jobTitle}, how do you design and optimize an API endpoint handling 10,000+ requests per second while avoiding database bottlenecks?`,
      suggestedFocus: 'Connection pooling, Redis multi-level caching, asynchronous non-blocking I/O, database indexing, and circuit breakers.',
      sampleAnswer: 'Separate reads and writes using CQRS or read-replicas. Implement Redis cache with TTL and cache-aside pattern. Use connection pooling (HikariCP/pg-pool) and asynchronous processing with message queues for write-heavy actions.',
    },
    {
      id: 'tech-2',
      roundType: 'Technical',
      category: 'System Design',
      difficulty: 'Hard',
      question: `Explain how you would architect a real-time event processing pipeline using Kafka or message queues for distributed microservices.`,
      suggestedFocus: 'Partitioning strategy, consumer groups, idempotency, dead-letter queues, and at-least-once vs exactly-once semantics.',
      sampleAnswer: 'Structure topic partitions based on entity ID to preserve message ordering. Implement consumer groups for horizontal scaling, use idempotent consumers with unique deduplication IDs, and route unrecoverable failures to a Dead Letter Queue (DLQ).',
    },
    {
      id: 'tech-3',
      roundType: 'Technical',
      category: 'Coding Fundamentals',
      difficulty: 'Medium',
      question: `Walk me through a complex bug or performance regression you diagnosed in production. What profiling tools and diagnostic steps did you use?`,
      suggestedFocus: 'Systematic root cause analysis, log aggregation, distributed tracing (Jaeger/Datadog), heap/CPU dumps, and automated regression testing.',
      sampleAnswer: 'First isolated the failure through distributed traces and server logs. Captured CPU/memory snapshots to detect a memory leak caused by unclosed streams. Deployed a hotfix with unit and integration tests and set up Prometheus alert thresholds.',
    },
    {
      id: 'hr-1',
      roundType: 'HR',
      category: 'Culture & Behavioral',
      difficulty: 'Medium',
      question: `Tell me about yourself, your key achievements in the IT industry, and why you are interested in joining ${company || 'our company'} for the ${jobTitle} role?`,
      suggestedFocus: 'Concise career trajectory (elevator pitch), tangible technical impacts, genuine company research, and alignment with engineering culture.',
      sampleAnswer: 'Structure across Past-Present-Future: Start with your software background and years of experience, highlight 2 major project achievements with measurable business impact, and connect your career trajectory with the company’s product mission and scale.',
    },
    {
      id: 'hr-2',
      roundType: 'HR',
      category: 'HR',
      difficulty: 'Medium',
      question: `Describe a scenario where you had a strong disagreement with a Product Manager or Tech Lead regarding scope or technical debt before a critical release. How was it resolved?`,
      suggestedFocus: 'Emotional intelligence, stakeholder negotiation, data-backed trade-offs, and commitment to project success (disagree and commit).',
      sampleAnswer: 'I scheduled a short discussion with data on latency risks and maintenance cost. Proposed a phased rollout where essential user features shipped on time for Phase 1, with an agreed hardening milestone scheduled immediately in the subsequent sprint.',
    },
    {
      id: 'hr-3',
      roundType: 'HR',
      category: 'HR',
      difficulty: 'Easy',
      question: `What are your expectations regarding team culture, hybrid working flexibility in tech hubs (like Bengaluru/Hyderabad/Pune), and professional growth over the next 2-3 years?`,
      suggestedFocus: 'Work ethic, adaptability to hybrid routines, eagerness for mentorship and architecture ownership, realistic Indian IT landscape awareness.',
      sampleAnswer: 'I thrive in collaborative environments where knowledge sharing and clean code standards are valued. I am comfortable with hybrid schedules that foster whiteboard synergy, and my goal over the next 3 years is to take ownership of end-to-end system architectures.',
    },
  ];

  return res.json({ success: true, questions: fallbackQuestions });
});

app.post('/api/ai/interview-prep/evaluate', async (req: Request, res: Response) => {
  const { question, answer, jobTitle, roundType } = req.body;
  if (!question || !answer) {
    return res.status(400).json({ error: 'Question and answer are required' });
  }

  const currentRound = roundType || 'Technical';

  if (ai) {
    try {
      const prompt = `You are a Principal Technical Interviewer & HR Director in the Indian IT and Software industry.
Question Asked (${currentRound} Round):
"${question}"

Candidate's Answer for ${jobTitle || 'Software Engineer'}:
"${answer}"

Evaluate this answer carefully according to ${currentRound === 'Technical' ? 'technical accuracy, architectural depth, code clarity, and edge cases' : 'professionalism, STAR communication structure, cultural fit, clarity, and leadership'}:
- score: 1.0 to 10.0
- summary: High-level 1-2 sentence overall verdict
- technicalFeedback: Specific critique of the technical concepts and engineering rigor (if technical question)
- hrFeedback: Specific evaluation of behavioral communication, poise, and clarity (if HR question)
- strengths: Array of 2-3 standout positives from their response
- areasForImprovement: Array of 2-3 concrete things they should add or refine
- betterAnswerExample: A model answer showing how a top 1% candidate in top tech companies would articulate this.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              score: { type: Type.NUMBER },
              summary: { type: Type.STRING },
              technicalFeedback: { type: Type.STRING },
              hrFeedback: { type: Type.STRING },
              strengths: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              areasForImprovement: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              betterAnswerExample: { type: Type.STRING },
            },
            required: ['score', 'summary', 'strengths', 'areasForImprovement', 'betterAnswerExample'],
          },
        },
      });

      const parsed = JSON.parse(response.text || '{}');
      return res.json({ success: true, feedback: parsed });
    } catch (err: any) {
      console.error('AI Interview Evaluation error:', err?.message || err);
    }
  }

  // Fallback evaluation
  const wordCount = answer.trim().split(/\s+/).length;
  const score = Math.min(9.4, Math.max(5.5, Number((5.5 + (wordCount / 28)).toFixed(1))));

  return res.json({
    success: true,
    feedback: {
      score,
      summary: wordCount > 40
        ? `Strong response addressing the core ${currentRound.toLowerCase()} criteria with good domain familiarity.`
        : `Decent starting response, but needs more concrete examples, metrics, and structured articulation.`,
      technicalFeedback: currentRound === 'Technical'
        ? 'Good conceptual grasp. Consider adding specific benchmarks, database latency impacts, and failover strategies.'
        : undefined,
      hrFeedback: currentRound === 'HR'
        ? 'Well articulated. Use the STAR (Situation, Task, Action, Result) structure to highlight tangible outcomes.'
        : undefined,
      strengths: [
        'Directly addressed the question without hesitation.',
        'Demonstrated practical awareness of software engineering workflows.',
      ],
      areasForImprovement: [
        'Include measurable metrics (e.g. reduced latency by 30%, resolved in 2 hours).',
        'Highlight proactive collaboration with cross-functional team members.',
      ],
      betterAnswerExample: currentRound === 'Technical'
        ? `In this architecture, I would decouple the ingestion layer with an event bus, cache warm data in Redis with a 90% hit rate, and enforce connection pool boundaries so downstream degradation does not cascade.`
        : `I approach such situations by separating the problem from the person, anchoring discussions on user metrics, and finding a win-win compromise that satisfies both technical excellence and business deadlines.`,
    },
  });
});

// -------------------------------------------------------------
// Vite Server Integration
// -------------------------------------------------------------
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`TalentAI Portal running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
