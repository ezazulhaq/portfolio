export interface ResumeSkillGroup {
  category: string;
  items: string[];
}

export interface ResumeExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
  techStack: string[];
}

export interface ResumeProjectItem {
  name: string;
  category: string;
  url: string;
  techStack: string[];
  bullets: string[];
}

export interface ResumeEducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  score: string;
  honors: string;
}

export interface ResumeProfileData {
  name: string;
  title: string;
  experienceYears: string;
  location: string;
  email: string;
  phone: string;
  website: string;
  linkedin: string;
  github: string;
  availability: string;
  summary: string;
  skillGroups: ResumeSkillGroup[];
  experience: ResumeExperienceItem[];
  projects: ResumeProjectItem[];
  education: ResumeEducationItem[];
}

export const RESUME_DOWNLOAD_FILENAME = 'Ezazul_Haq_Abdul_Resume.pdf';

export const EZAZ_RESUME_DATA: ResumeProfileData = {
  name: 'Ezazul Haq Abdul',
  title: 'AI Engineer, Agentic Architect & Lead Full-Stack Developer',
  experienceYears: '10+ Years Experience',
  location: 'Mumbai, India',
  email: 'ezazulhaq.it@gmail.com',
  phone: '+91 9930800797',
  website: 'https://portfolio-ezaz.web.app',
  linkedin: 'https://www.linkedin.com/in/ezazul-haq-abdul-932b2976/',
  github: 'https://github.com/ezazulhaq',
  availability: 'Open for Consulting / Lead Roles',
  summary:
    'Principal Consultant, Agentic AI Architect, and Lead Full-Stack Engineer with 10+ years of experience designing autonomous Agentic AI workflows (MCP, RAG, LangGraph, Google Agent SDK), high-throughput Java/Spring Boot microservices, modern Angular applications, and cloud-native deployments across GCP and AWS for healthcare and banking enterprises.',
  skillGroups: [
    {
      category: 'Generative AI & Agentic Architecture',
      items: [
        'RAG (Retrieval-Augmented Generation)',
        'Model Context Protocol (MCP)',
        'Google Agent SDK & GenAI',
        'LangChain & LangGraph',
        'Agentic Skill & Tool Harness Engineering',
      ],
    },
    {
      category: 'Backend & Microservices',
      items: [
        'Java (Java 8–21)',
        'Spring Boot & Microservices',
        'Python & FastAPI',
        'Node.js & Express.js',
        'RESTful APIs & WebSockets',
      ],
    },
    {
      category: 'Frontend & UI Engineering',
      items: [
        'Angular (v2–v21 SSR & Signals)',
        'TypeScript & JavaScript',
        'Progressive Web Apps (PWA)',
        'SCSS, Bootstrap 5 & Tailwind CSS',
        'WCAG 2.1 AA Accessibility',
      ],
    },
    {
      category: 'Cloud & DevOps',
      items: [
        'Google Cloud Platform (GCP: Cloud Run, Cloud Functions, GKE, Vertex AI)',
        'Amazon Web Services (AWS: EC2, ECS/EKS, Lambda, S3, RDS, API Gateway)',
        'Firebase (Hosting, Firestore, Auth)',
        'Docker & Kubernetes',
        'CI/CD (Jenkins, GitHub Actions)',
      ],
    },
    {
      category: 'Databases & Security',
      items: [
        'PostgreSQL, MySQL, Oracle & DuckDB',
        'Cloud Firestore & Redis',
        'APIGEE API Gateway',
        'OAuth 2.0, SSO & OWASP Top 10',
        'WebRTC Real-Time Communication',
      ],
    },
  ],
  experience: [
    {
      role: 'Principal Consultant',
      company: 'Genpact India',
      location: 'Mumbai, India',
      period: 'Mar 2022 – Present',
      techStack: [
        'Agentic AI & RAG',
        'MCP',
        'Java 21',
        'Spring Boot',
        'Angular',
        'GCP',
        'AWS',
        'APIGEE Gateway',
        'OAuth 2.0',
        'WebRTC',
        'Microservices',
      ],
      highlights: [
        'GE Healthcare Self-Service Portal: Spearheaded end-to-end full-stack development and integration of robust microservices, significantly optimizing platform responsiveness, data consistency, and user satisfaction.',
        'APIGEE Security Architecture: Implemented enterprise APIGEE API gateway with OAuth 2.0 authentication, enforcing strict security standards for sensitive customer healthcare information.',
        'Third-Party Ecosystem Integration: Integrated single sign-on (SSO), transactional notification webhooks, and third-party APIs to streamline unified customer access.',
        'Real-Time WebRTC Support: Engineered WebRTC-based live call and interactive agent assistance, providing immediate real-time diagnostic support for healthcare clients.',
        'Cloud-Native Architecture (GCP & AWS): Designed and deployed containerized microservices, serverless workloads, and CI/CD delivery pipelines across Google Cloud Platform (GCP) and Amazon Web Services (AWS).',
      ],
    },
    {
      role: 'Assistant Consultant & Technical Lead',
      company: 'Tata Consultancy Services (TCS)',
      location: 'Mumbai, India',
      period: 'Jan 2014 – Mar 2022 (8+ Yrs)',
      techStack: [
        'Spring Boot',
        'Core Banking',
        'Docker',
        'OWASP Top 10',
        'APIs',
        'CMS Automation',
        'Technical Leadership',
      ],
      highlights: [
        'International Banking Technical Leadership: Served as Technical Lead overseeing three major core banking implementations — IDFC First Bank (India), Jamuna Bank (Bangladesh), and Mutual Trust Bank (Bangladesh).',
        'Core Banking Microservices: Architected scalable Spring Boot microservices exposing core banking functionalities for secure consumption by third-party financial institutions and vendors.',
        'OWASP Security Standards: Enhanced application security frameworks to achieve strict compliance with OWASP Top 10 incident response and vulnerability mitigation standards.',
        'CMS Automation & Pre-Flight Validation: Engineered automation tools and internal validation APIs for Card Management Systems (CMS) at client locations, automating pre- and post-deployment sanity validations.',
        'Containerization & Modernization: Containerized legacy monoliths into Docker containers, optimized image registries, conducted health audits, and resolved throughput bottlenecks prior to production go-lives.',
      ],
    },
  ],
  projects: [
    {
      name: 'AuditAgent',
      category: 'Agentic AI & AppSec',
      url: 'https://github.com/ezazulhaq/auditagent',
      techStack: ['Generative AI', 'ReAct Agent', 'Semgrep', 'DuckDB', 'Autonomous Remediation'],
      bullets: [
        'Built an intelligent security auditing and compliance tool powered by Generative AI that integrates with security scanners like Semgrep and persists findings and scan metadata locally in DuckDB.',
        'Engineered an interactive chat & triage interface and an autonomous ReAct remediation loop with developer approval and rollback controls to inspect context, patch code, compile, run unit tests, and rescan to verify fixes.',
      ],
    },
    {
      name: 'The Taqwa Tracker',
      category: 'Flagship PWA',
      url: 'https://thetaqwatracker.com',
      techStack: ['Angular', 'RAG & AI Chatbot', 'PWA', 'Audio Streaming', 'REST APIs'],
      bullets: [
        'Architected and launched a mobile-first Islamic companion Progressive Web App (PWA) featuring precise prayer times calculation, Qibla compass, interactive Quran reader with synced audio recitation, and Hadith search.',
        'Integrated an intelligent RAG-driven AI spiritual assistant, digital Tasbih counter, habit/streak tracker, and responsive dark/light modes with full offline PWA service worker support.',
      ],
    },
    {
      name: 'VividSpend',
      category: 'FinTech PWA',
      url: 'https://vividspend.chotabuziness.com',
      techStack: ['Angular', 'Firestore & Firebase', 'PWA', 'Budget Analytics', 'Real-Time Sync'],
      bullets: [
        'Designed and developed a collaborative personal and household expense tracking and budget planning application to empower users to monitor spending patterns and manage shared budgets.',
        'Implemented real-time Cloud Firestore synchronization, collaborative shared expense ledgers, interactive spending breakdowns, and offline PWA support.',
      ],
    },
    {
      name: 'Madarasa Al-Jamiya Darul Suffa',
      category: 'Community Portal',
      url: 'https://aljamiyadarulsuffa.web.app',
      techStack: ['Angular', 'Firebase', 'Donations', 'Accessibility'],
      bullets: [
        'Built an educational institution platform supporting online student registrations, academic information dissemination, and community donation management.',
      ],
    },
  ],
  education: [
    {
      degree: 'Bachelor of Technology (B.Tech) in Information Technology',
      institution: 'Lakireddy Bali Reddy College of Engineering & Technology',
      location: 'Mylavaram, AP, India',
      period: '2010 – 2014',
      score: 'CGPA: 8.6 / 10',
      honors: 'First Class with Distinction',
    },
  ],
};
