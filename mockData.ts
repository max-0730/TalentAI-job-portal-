import { Job, JobApplication, User } from '../types';

export const INDIAN_TECH_CITIES = [
  'Bengaluru, Karnataka',
  'Hyderabad, Telangana',
  'Pune, Maharashtra',
  'Chennai, Tamil Nadu',
  'Gurugram, Haryana (Delhi-NCR)',
  'Noida, Uttar Pradesh (Delhi-NCR)',
  'Mumbai, Maharashtra',
  'Kolkata, West Bengal',
  'Kochi, Kerala',
  'Ahmedabad, Gujarat',
  'Remote (All India)',
];

export const INITIAL_USERS: User[] = [
  {
    id: 'user-1',
    name: 'Rahul Sharma',
    email: 'rahul.sharma@gmail.com',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    title: 'Senior Full Stack & AI Developer',
    experienceYears: 5,
    education: 'B.Tech in Computer Science, BITS Pilani',
    location: 'Bengaluru, Karnataka',
    state: 'Karnataka',
    preferredWorkType: 'Hybrid',
    authProvider: 'google',
    skills: ['React', 'TypeScript', 'Node.js', 'Java', 'Spring Boot', 'Python', 'Tailwind CSS', 'PostgreSQL', 'Docker', 'AWS'],
    resumeText: `RAHUL SHARMA
Bengaluru, Karnataka | rahul.sharma@gmail.com | +91 98765 43210

PROFESSIONAL SUMMARY
Results-driven Full Stack & Software Engineer with 5+ years of experience designing high-throughput web applications and enterprise microservices in top Indian product organizations. Expertise in React, TypeScript, Java Spring Boot, and GenAI integrations.

EXPERIENCE
Senior Software Engineer | Razorpay Technologies, Bengaluru (2022 - Present)
- Designed and maintained high-scale payment checkout flows handling 15M+ daily transactions with 99.99% uptime.
- Led migration from monolithic services to distributed Node.js and Java Spring Boot microservices.
- Integrated automated fraud detection APIs and Gemini AI assistant for merchant support automation.

Software Developer | TCS Digital, Hyderabad (2019 - 2022)
- Built interactive client banking dashboards using React, Redux, and RESTful APIs.
- Optimized database queries in PostgreSQL, reducing average API response times by 35%.

EDUCATION
B.Tech in Computer Science & Engineering | BITS Pilani (2015 - 2019)

SKILLS
Frontend: React, TypeScript, Next.js, Redux, Tailwind CSS, JavaScript (ES6+)
Backend: Java, Spring Boot, Node.js, Express, Microservices, REST APIs, GraphQL
Databases & Cloud: PostgreSQL, MongoDB, Redis, AWS (EC2, S3, RDS), Docker, Kubernetes, CI/CD (GitHub Actions)`,
    createdAt: '2026-01-15'
  },
  {
    id: 'user-2',
    name: 'Priya Venkatesh',
    email: 'priya.v@gmail.com',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    title: 'AI / Machine Learning Engineer',
    experienceYears: 4,
    education: 'M.Tech in Artificial Intelligence, IIT Madras',
    location: 'Hyderabad, Telangana',
    state: 'Telangana',
    preferredWorkType: 'Remote',
    authProvider: 'google',
    skills: ['Python', 'PyTorch', 'Large Language Models', 'NLP', 'TensorFlow', 'FastAPI', 'Vector Databases', 'Hugging Face', 'Data Analysis'],
    resumeText: `PRIYA VENKATESH
Hyderabad, Telangana | priya.v@gmail.com | +91 91234 56789

PROFESSIONAL SUMMARY
Machine Learning Engineer with 4 years specializing in Large Language Models (LLMs), NLP algorithms, and scalable AI inference pipelines for enterprise applications.

EXPERIENCE
AI/ML Engineer | Swiggy Labs, Hyderabad (2022 - Present)
- Developed real-time recommendation engines for delivery routing and consumer intent parsing.
- Built domain-specific RAG (Retrieval Augmented Generation) pipeline using vector databases and Gemini LLM.

Data Scientist | Wipro AI, Chennai (2020 - 2022)
- Implemented deep learning text classifiers for automated customer ticket triage.

EDUCATION
M.Tech in Artificial Intelligence | IIT Madras (2020)
B.E. Computer Science | Anna University, Chennai (2018)

SKILLS: Python, PyTorch, LangChain, Transformers, Docker, FastAPI, Qdrant, NLP, SQL`,
    createdAt: '2026-02-10'
  }
];

export const INITIAL_JOBS: Job[] = [
  {
    id: 'job-1',
    title: 'Senior Full Stack Developer (React & Node.js)',
    company: 'Swiggy',
    companyLogo: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=120&auto=format&fit=crop&q=80',
    location: 'Bengaluru, Karnataka',
    area: 'Outer Ring Road, Bellandur, Bengaluru',
    state: 'Karnataka',
    type: 'Hybrid',
    salaryRange: '₹24 - ₹36 LPA',
    postedDate: '2 days ago on Indeed',
    experienceLevel: 'Senior',
    department: 'Core Engineering',
    itRoleCategory: 'Full Stack',
    description: 'Swiggy is hiring a Senior Full Stack Engineer to lead our merchant and order fulfillment platform. You will work on real-time consumer web applications, distributed Node.js/Go backend services, and scalable database architectures serving millions of orders every week.',
    requirements: [
      '4-8 years of experience building high-scale web platforms with React, TypeScript, and Node.js',
      'Strong grasp of distributed systems, Redis caching, and relational databases (PostgreSQL/MySQL)',
      'Experience with microservices architectures, Kafka event streams, and Docker/Kubernetes in AWS/GCP',
      'Bachelor’s or Master’s in Computer Science or related engineering discipline'
    ],
    skills: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'Kafka', 'Docker', 'AWS'],
    benefits: [
      'Competitive base salary + attractive ESOPs',
      'Hybrid work model (2 days/week in Bellandur office)',
      'Comprehensive family medical insurance (₹10 Lakh coverage)',
      'Annual learning & wellness reimbursement (₹50,000/year)',
      'Swiggy One food and Instamart company credits'
    ],
    indeedReference: {
      isIndeedVerified: true,
      urgentlyHiring: true,
      rating: 4.3,
      reviewCount: 4210,
      jobSource: 'Indeed India'
    }
  },
  {
    id: 'job-2',
    title: 'Frontend Engineer (React / TypeScript / Design Systems)',
    company: 'Razorpay',
    companyLogo: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=120&auto=format&fit=crop&q=80',
    location: 'Bengaluru, Karnataka',
    area: 'Koramangala, Bengaluru',
    state: 'Karnataka',
    type: 'Hybrid',
    salaryRange: '₹18 - ₹28 LPA',
    postedDate: 'Just now on Indeed',
    experienceLevel: 'Mid',
    department: 'Payments UI',
    itRoleCategory: 'Frontend',
    description: 'Join the team powering India’s leading payment gateway. You will design, build, and optimize accessible, lightweight checkout SDKs, internal analytics dashboards, and pixel-perfect design systems used by lakhs of businesses.',
    requirements: [
      '3-6 years of core frontend development with modern React, TypeScript, and Web APIs',
      'Deep understanding of JavaScript runtime, web performance vitals (LCP, INP), and CSS architectures',
      'Hands-on experience building or maintaining enterprise Design Systems and WCAG accessibility',
      'Familiarity with state management (Redux Toolkit / Zustand) and automated testing (Jest, Cypress)'
    ],
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'Design Systems', 'Redux', 'Web Performance'],
    benefits: [
      'Top-of-market CTC and performance bonus',
      'Work from Bangalore HQ with state-of-the-art tech equipment allowance',
      'Unlimited mental wellness and health checkup programs',
      'Fast-track career progression in FinTech'
    ],
    indeedReference: {
      isIndeedVerified: true,
      urgentlyHiring: true,
      rating: 4.4,
      reviewCount: 3100,
      jobSource: 'Indeed India'
    }
  },
  {
    id: 'job-3',
    title: 'Backend Engineer (Java, Spring Boot & Microservices)',
    company: 'PhonePe',
    companyLogo: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=120&auto=format&fit=crop&q=80',
    location: 'Hyderabad, Telangana',
    area: 'HITEC City, Madhapur, Hyderabad',
    state: 'Telangana',
    type: 'Full-time',
    salaryRange: '₹22 - ₹35 LPA',
    postedDate: '1 day ago on Indeed',
    experienceLevel: 'Senior',
    department: 'UPI & Merchant Payments',
    itRoleCategory: 'Backend',
    description: 'PhonePe is seeking experienced Backend Engineers in Hyderabad to architect fault-tolerant, high-throughput UPI payment processing backends. You will build zero-downtime distributed systems handling 100,000+ requests per second.',
    requirements: [
      '4-7 years experience writing high-performance backend systems in Java and Spring Boot',
      'Deep knowledge of multi-threading, concurrency, memory optimization, and garbage collection tuning',
      'Extensive hands-on experience with MySQL/PostgreSQL, Cassandra, or HBase, and Kafka messaging',
      'Expertise in observability tools (Prometheus, Grafana, Distributed Tracing)'
    ],
    skills: ['Java', 'Spring Boot', 'Microservices', 'Kafka', 'MySQL', 'Redis', 'Docker'],
    benefits: [
      'Leading compensation + generous ESOP pool',
      'Relocation assistance to Hyderabad (1 month stay + movers)',
      'Free gourmet meals and gym on campus in HITEC City',
      'Comprehensive parental insurance and term life coverage'
    ],
    indeedReference: {
      isIndeedVerified: true,
      urgentlyHiring: true,
      rating: 4.5,
      reviewCount: 5120,
      jobSource: 'Indeed India'
    }
  },
  {
    id: 'job-4',
    title: 'Generative AI & LLM Solutions Engineer',
    company: 'Tata Consultancy Services (TCS AI Labs)',
    companyLogo: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=120&auto=format&fit=crop&q=80',
    location: 'Hyderabad, Telangana',
    area: 'Gachibowli, Hyderabad',
    state: 'Telangana',
    type: 'Hybrid',
    salaryRange: '₹16 - ₹26 LPA',
    postedDate: '3 days ago on Indeed',
    experienceLevel: 'Mid',
    department: 'AI & Cognitive Business',
    itRoleCategory: 'AI & Machine Learning',
    description: 'Work at TCS AI Labs in Hyderabad creating cutting-edge Generative AI applications for global Fortune 500 enterprises. You will design Agentic AI workflows, fine-tune open-source models, build RAG systems, and deploy Gemini-powered enterprise solutions.',
    requirements: [
      '3-6 years of experience in Python, NLP, and machine learning development',
      'Hands-on expertise with frontier LLM APIs (Gemini, Claude, OpenAI) and LangChain / LlamaIndex',
      'Familiarity with vector databases (ChromaDB, Qdrant, Pinecone, pgvector)',
      'Experience with Python web frameworks (FastAPI / Flask) and Docker containerization'
    ],
    skills: ['Python', 'Generative AI', 'Gemini API', 'LangChain', 'FastAPI', 'Vector Databases', 'NLP'],
    benefits: [
      'Work on frontier Generative AI enterprise projects',
      'Hybrid work schedule (2-3 days in Gachibowli campus)',
      'Full corporate medical insurance covering parents',
      'Higher education sponsorship and certifications grant'
    ],
    indeedReference: {
      isIndeedVerified: true,
      urgentlyHiring: false,
      rating: 4.1,
      reviewCount: 48900,
      jobSource: 'Indeed India'
    }
  },
  {
    id: 'job-5',
    title: 'Cloud DevOps & SRE Engineer (AWS / Kubernetes)',
    company: 'Infosys Wings',
    companyLogo: 'https://images.unsplash.com/photo-1572021335469-31706a17aaef?w=120&auto=format&fit=crop&q=80',
    location: 'Pune, Maharashtra',
    area: 'Hinjawadi Phase 2, Pune',
    state: 'Maharashtra',
    type: 'Hybrid',
    salaryRange: '₹14 - ₹22 LPA',
    postedDate: 'Today on Indeed',
    experienceLevel: 'Mid',
    department: 'Cloud Infrastructure',
    itRoleCategory: 'Cloud & DevOps',
    description: 'Join Infosys Cloud Practice in Pune to build and maintain automated CI/CD pipelines, Kubernetes clusters, and Infrastructure as Code (Terraform) across global multi-cloud environments.',
    requirements: [
      '3-7 years working in DevOps, SRE, or Cloud Engineering',
      'Proficiency in Terraform, AWS/Azure services, Docker, and Kubernetes (EKS/AKS)',
      'Hands-on experience with Jenkins, GitHub Actions, or GitLab CI pipelines',
      'Strong scripting skills in Bash or Python for operations automation'
    ],
    skills: ['AWS', 'Kubernetes', 'Terraform', 'Docker', 'CI/CD', 'Linux', 'Python'],
    benefits: [
      'Transport facilities across Pune to Hinjawadi campus',
      'Performance incentives and annual bonus',
      'Global cloud certification vouchers (AWS/GCP/CKA)',
      'Retirement benefits (Provident Fund + Gratuity)'
    ],
    indeedReference: {
      isIndeedVerified: true,
      urgentlyHiring: true,
      rating: 4.0,
      reviewCount: 39500,
      jobSource: 'Indeed India'
    }
  },
  {
    id: 'job-6',
    title: 'Senior QA Automation Engineer (Selenium / Playwright)',
    company: 'Freshworks',
    companyLogo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=120&auto=format&fit=crop&q=80',
    location: 'Chennai, Tamil Nadu',
    area: 'OMR, Sholinganallur, Chennai',
    state: 'Tamil Nadu',
    type: 'Hybrid',
    salaryRange: '₹15 - ₹24 LPA',
    postedDate: '4 days ago on Indeed',
    experienceLevel: 'Senior',
    department: 'Quality Engineering',
    itRoleCategory: 'QA & Automation',
    description: 'Freshworks is seeking a Senior QA Automation Engineer to ensure top-notch reliability for our SaaS suite. You will architect end-to-end automation test suites, API automation frameworks, and integrate performance tests in CI pipelines.',
    requirements: [
      '4-8 years experience in test automation using Java or TypeScript/JavaScript',
      'Expertise in Playwright, Selenium WebDriver, or Cypress for web automation',
      'Solid experience in API testing (RestAssured / Postman) and load testing (JMeter)',
      'Understanding of BDD frameworks (Cucumber) and Git branching strategies'
    ],
    skills: ['Selenium', 'Playwright', 'Java', 'TypeScript', 'API Testing', 'RestAssured', 'Jenkins'],
    benefits: [
      'Attractive stock units (RSUs) in Nasdaq-listed company',
      'Vibrant Chennai campus on OMR with recreational facilities',
      'Health insurance for spouse, children, and parents',
      'Flexible wellness leaves'
    ],
    indeedReference: {
      isIndeedVerified: true,
      urgentlyHiring: false,
      rating: 4.2,
      reviewCount: 2200,
      jobSource: 'Indeed India'
    }
  },
  {
    id: 'job-7',
    title: 'Data Engineer (PySpark, Databricks & Snowflake)',
    company: 'Flipkart',
    companyLogo: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=120&auto=format&fit=crop&q=80',
    location: 'Bengaluru, Karnataka',
    area: 'Embassy TechVillage, Devarabisanahalli, Bengaluru',
    state: 'Karnataka',
    type: 'Hybrid',
    salaryRange: '₹26 - ₹38 LPA',
    postedDate: '2 days ago on Indeed',
    experienceLevel: 'Senior',
    department: 'Data Platforms',
    itRoleCategory: 'Data Science & Big Data',
    description: 'Design and manage large-scale data lakehouses handling petabytes of clickstream and e-commerce transactions. You will write PySpark jobs, orchestrate Airflow DAGs, and build real-time streaming architectures.',
    requirements: [
      '4-8 years in Big Data Engineering with strong Python and SQL expertise',
      'Hands-on proficiency with Apache Spark / PySpark, Delta Lake, or Databricks',
      'Experience with Kafka streaming, Airflow orchestration, and cloud warehouses (Snowflake/BigQuery)',
      'Strong understanding of data modeling, schema evolution, and query optimization'
    ],
    skills: ['Python', 'PySpark', 'SQL', 'Databricks', 'Snowflake', 'Airflow', 'Kafka'],
    benefits: [
      'Top-tier e-commerce compensation and bonus structure',
      'Campus in Embassy TechVillage with transport benefits',
      'Subsidized child daycare support on campus',
      'Annual team outings and hackathons'
    ],
    indeedReference: {
      isIndeedVerified: true,
      urgentlyHiring: true,
      rating: 4.3,
      reviewCount: 6800,
      jobSource: 'Indeed India'
    }
  },
  {
    id: 'job-8',
    title: 'Mobile App Developer (Android Kotlin & Flutter)',
    company: 'Zomato',
    companyLogo: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=120&auto=format&fit=crop&q=80',
    location: 'Gurugram, Haryana (Delhi-NCR)',
    area: 'Cyber Hub, Sector 24, Gurugram',
    state: 'Haryana',
    type: 'Full-time',
    salaryRange: '₹18 - ₹30 LPA',
    postedDate: '1 day ago on Indeed',
    experienceLevel: 'Mid',
    department: 'Consumer Apps',
    itRoleCategory: 'Mobile Development',
    description: 'Build fast, interactive, and buttery-smooth mobile experiences for millions of foodies and quick-commerce customers across India. You will implement reactive MVVM architectures, native Kotlin modules, and real-time live order tracking.',
    requirements: [
      '3-6 years of Android development experience with Kotlin and Jetpack Compose',
      'Good familiarity with cross-platform frameworks (Flutter) and reactive programming (Coroutines/Flow)',
      'Experience optimizing app startup times, battery drain, and memory usage',
      'Portfolio of apps published on Google Play Store'
    ],
    skills: ['Kotlin', 'Android SDK', 'Jetpack Compose', 'Flutter', 'MVVM', 'REST APIs'],
    benefits: [
      'Fast-paced consumer tech culture in Gurugram Cyber Hub',
      'Zomato Gold memberships and daily meal perks',
      'Competitive compensation with ESOP grants',
      'Health insurance with zero co-pay'
    ],
    indeedReference: {
      isIndeedVerified: true,
      urgentlyHiring: true,
      rating: 4.4,
      reviewCount: 3400,
      jobSource: 'Indeed India'
    }
  },
  {
    id: 'job-9',
    title: 'Cybersecurity Analyst & SOC Specialist',
    company: 'HCLTech',
    companyLogo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=120&auto=format&fit=crop&q=80',
    location: 'Noida, Uttar Pradesh (Delhi-NCR)',
    area: 'Sector 126, Noida Expressway',
    state: 'Uttar Pradesh',
    type: 'Hybrid',
    salaryRange: '₹12 - ₹18 LPA',
    postedDate: '5 days ago on Indeed',
    experienceLevel: 'Mid',
    department: 'Information Security',
    itRoleCategory: 'Cybersecurity',
    description: 'Monitor, analyze, and mitigate security threats across enterprise networks and cloud perimeters. You will manage SIEM tools (Splunk, Microsoft Sentinel), investigate incident alerts, and perform vulnerability assessments.',
    requirements: [
      '3-6 years experience in Security Operations Center (SOC) or InfoSec roles',
      'In-depth knowledge of SIEM tools (Splunk, Sentinel), EDR solutions, and firewall rule management',
      'Understanding of OWASP Top 10, MITRE ATT&CK framework, and network protocols (TCP/IP, DNS, SSL)',
      'Security certifications like CEH, CompTIA Security+, or CISSP are preferred'
    ],
    skills: ['SIEM', 'Splunk', 'Incident Response', 'Network Security', 'Vulnerability Assessment', 'Firewalls'],
    benefits: [
      'Shuttle and cab services across Noida and Delhi-NCR',
      'Shift allowances and health insurance coverage',
      'Global security training certifications funded by company',
      'Well-equipped wellness center and gym on campus'
    ],
    indeedReference: {
      isIndeedVerified: true,
      urgentlyHiring: false,
      rating: 3.9,
      reviewCount: 31200,
      jobSource: 'Indeed India'
    }
  },
  {
    id: 'job-10',
    title: 'Lead UI/UX & Product Designer',
    company: 'Zoho Corporation',
    companyLogo: 'https://images.unsplash.com/photo-1572021335469-31706a17aaef?w=120&auto=format&fit=crop&q=80',
    location: 'Chennai, Tamil Nadu',
    area: 'Estancia IT Park, Guduvanchery, Chennai',
    state: 'Tamil Nadu',
    type: 'Full-time',
    salaryRange: '₹18 - ₹28 LPA',
    postedDate: '3 days ago on Indeed',
    experienceLevel: 'Lead',
    department: 'Design Studio',
    itRoleCategory: 'UI/UX & Product Design',
    description: 'Join Zoho’s product design studio in Chennai to craft clean, intuitive user experiences for enterprise cloud applications used by 100+ million users worldwide. You will create design systems, wireframes, prototypes, and user flows.',
    requirements: [
      '5+ years experience designing complex web and mobile SaaS applications in Figma',
      'Strong portfolio demonstrating end-to-end design process, user research, and design systems',
      'Deep appreciation for typography, visual hierarchy, micro-interactions, and accessibility',
      'Ability to collaborate closely with product managers and frontend developers'
    ],
    skills: ['Figma', 'UI/UX Design', 'Design Systems', 'User Research', 'Wireframing', 'Prototyping'],
    benefits: [
      'World-class green campus with organic dining in Chennai',
      'Zero debt, bootstrapped company with exceptional job stability',
      'Free company bus transportation throughout Chennai',
      'Full family healthcare and children’s education assistance'
    ],
    indeedReference: {
      isIndeedVerified: true,
      urgentlyHiring: true,
      rating: 4.6,
      reviewCount: 8900,
      jobSource: 'Indeed India'
    }
  },
  {
    id: 'job-11',
    title: 'IT Systems & Database Administrator (PostgreSQL & Linux)',
    company: 'Cognizant',
    companyLogo: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=120&auto=format&fit=crop&q=80',
    location: 'Kolkata, West Bengal',
    area: 'Salt Lake Sector V, Kolkata',
    state: 'West Bengal',
    type: 'Hybrid',
    salaryRange: '₹10 - ₹16 LPA',
    postedDate: 'Today on Indeed',
    experienceLevel: 'Mid',
    department: 'Database & Systems',
    itRoleCategory: 'IT Systems & Database',
    description: 'Cognizant is hiring a Database Administrator in Kolkata to manage enterprise PostgreSQL and Oracle databases. You will perform backup recovery, performance tuning, indexing, and high-availability configuration.',
    requirements: [
      '3-6 years of experience administering PostgreSQL or Oracle relational databases',
      'Strong Linux system administration skills, shell scripting, and storage management',
      'Hands-on expertise in query profiling (EXPLAIN ANALYZE), connection pooling, and replication',
      'Experience with database clustering, pg_dump/pg_restore, and disaster recovery planning'
    ],
    skills: ['PostgreSQL', 'Oracle DBA', 'Linux', 'SQL Tuning', 'Shell Scripting', 'Backup & Recovery'],
    benefits: [
      'Central Kolkata location in Salt Lake Sector V',
      'Flexible work-from-home options (2 days onsite)',
      'Health insurance for self, spouse, children, and parents',
      'Annual performance bonus and career growth ladder'
    ],
    indeedReference: {
      isIndeedVerified: true,
      urgentlyHiring: false,
      rating: 4.0,
      reviewCount: 38700,
      jobSource: 'Indeed India'
    }
  },
  {
    id: 'job-12',
    title: 'Fresher / Trainee Software Engineer',
    company: 'Wipro Limited',
    companyLogo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=120&auto=format&fit=crop&q=80',
    location: 'Kochi, Kerala',
    area: 'Infopark Phase 1, Kakkanad, Kochi',
    state: 'Kerala',
    type: 'Full-time',
    salaryRange: '₹4.5 - ₹7.5 LPA',
    postedDate: '1 day ago on Indeed',
    experienceLevel: 'Fresher',
    department: 'Digital Academy',
    itRoleCategory: 'Full Stack',
    description: 'Exciting opportunity for fresh engineering graduates (B.Tech / MCA) to kickstart their IT careers. Undergo 3 months of intensive training on modern web stacks (Java, React, Cloud basics) before deployment to client projects.',
    requirements: [
      '2024 / 2025 / 2026 Batch B.Tech / B.E. (CS, IT, ECE) or MCA with 60%+ throughout academics',
      'Strong foundation in Object-Oriented Programming (Java or Python) and Data Structures & Algorithms',
      'Basic knowledge of SQL, HTML, CSS, and JavaScript',
      'Good communication skills and eagerness to learn new technologies'
    ],
    skills: ['Java', 'Python', 'Data Structures', 'SQL', 'JavaScript', 'HTML/CSS'],
    benefits: [
      'Comprehensive industry boot camp training with stipend',
      'Kochi Infopark campus with picturesque work environment',
      'Medical insurance and gratuity benefits',
      'Fast-track career advancement through internal skill certifications'
    ],
    indeedReference: {
      isIndeedVerified: true,
      urgentlyHiring: true,
      rating: 3.9,
      reviewCount: 34100,
      jobSource: 'Indeed India'
    }
  }
];

export const INITIAL_APPLICATIONS: JobApplication[] = [
  {
    id: 'app-1',
    userId: 'user-1',
    jobId: 'job-1',
    jobTitle: 'Senior Full Stack Developer (React & Node.js)',
    company: 'Swiggy',
    companyLogo: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=120&auto=format&fit=crop&q=80',
    location: 'Bengaluru, Karnataka',
    salaryRange: '₹24 - ₹36 LPA',
    appliedDate: '2026-10-18',
    status: 'Interview',
    notes: 'Technical Round 1 scheduled for this Friday at 3:00 PM IST. Interviewer will cover System Design and React Concurrency.',
    interviewDate: '2026-10-24',
    interviewRound: 'Technical Round 1 (System Architecture)'
  },
  {
    id: 'app-2',
    userId: 'user-1',
    jobId: 'job-2',
    jobTitle: 'Frontend Engineer (React / TypeScript / Design Systems)',
    company: 'Razorpay',
    companyLogo: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=120&auto=format&fit=crop&q=80',
    location: 'Bengaluru, Karnataka',
    salaryRange: '₹18 - ₹28 LPA',
    appliedDate: '2026-10-15',
    status: 'Shortlisted',
    notes: 'Cleared coding round. HR called regarding current notice period and compensation expectations.'
  },
  {
    id: 'app-3',
    userId: 'user-1',
    jobId: 'job-3',
    jobTitle: 'Backend Engineer (Java, Spring Boot & Microservices)',
    company: 'PhonePe',
    companyLogo: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=120&auto=format&fit=crop&q=80',
    location: 'Hyderabad, Telangana',
    salaryRange: '₹22 - ₹35 LPA',
    appliedDate: '2026-10-10',
    status: 'Applied',
    notes: 'Submitted customized cover letter through Indeed India reference.'
  }
];

export const SAMPLE_RESUMES = {
  developer: `RAHUL SHARMA
Bengaluru, Karnataka | rahul.sharma@gmail.com | +91 98765 43210

PROFESSIONAL SUMMARY
Senior Full Stack Engineer with 5+ years building scalable distributed web applications, payment systems, and cloud microservices in Bengaluru. Strong expertise in React, TypeScript, Java Spring Boot, and PostgreSQL.

EXPERIENCE
Senior Software Engineer | Razorpay Technologies, Bengaluru (2022 - Present)
- Architected payment checkout frontend serving 15M+ requests per day with 99.99% uptime.
- Led migration of legacy monolithic code to modern React and Java microservices.
- Integrated automated fraud checks and Gemini AI assistance.

Software Engineer | TCS Digital, Hyderabad (2019 - 2022)
- Built financial dashboards using React and Node.js.
- Refactored PostgreSQL queries, improving throughput by 35%.

EDUCATION
B.Tech in Computer Science | BITS Pilani (2015 - 2019)

SKILLS: React, TypeScript, Node.js, Java, Spring Boot, PostgreSQL, Docker, AWS, Microservices`,

  aiml: `PRIYA VENKATESH
Hyderabad, Telangana | priya.v@gmail.com | +91 91234 56789

PROFESSIONAL SUMMARY
Machine Learning Engineer with 4 years specializing in Large Language Models (LLMs), NLP algorithms, and scalable AI inference pipelines for enterprise applications.

EXPERIENCE
AI/ML Engineer | Swiggy Labs, Hyderabad (2022 - Present)
- Developed real-time recommendation engines for delivery routing and consumer intent parsing.
- Built domain-specific RAG (Retrieval Augmented Generation) pipeline using vector databases and Gemini LLM.

Data Scientist | Wipro AI, Chennai (2020 - 2022)
- Implemented deep learning text classifiers for automated customer ticket triage.

EDUCATION
M.Tech in Artificial Intelligence | IIT Madras (2020)
B.E. Computer Science | Anna University, Chennai (2018)

SKILLS: Python, PyTorch, LangChain, Transformers, Docker, FastAPI, Qdrant, NLP, SQL`,

  junior: `ANANYA IYER
Fresher Software Engineer | ananya.iyer@gmail.com | Pune, Maharashtra | +91 99887 76655

SUMMARY
Passionate Computer Science graduate with strong knowledge of Object-Oriented Programming (Java/Python), Data Structures & Algorithms, React, and SQL. Eager to contribute to high-impact IT and software engineering teams.

PROJECTS
- E-Commerce Web App: Built full-stack store with React, Node.js, and MongoDB.
- AI Interview Assistant: Developed prototype with Python FastAPI and Gemini API.

EDUCATION
B.E. in Information Technology | Pune Institute of Computer Technology (PICT) (2025) - CGPA 8.8/10

SKILLS: Java, Python, JavaScript, React, SQL, HTML/CSS, Git, DSA`
};
