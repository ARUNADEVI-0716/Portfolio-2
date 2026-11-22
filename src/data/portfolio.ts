export const profile = {
  name: "Arunadevi M",
  email: "arunadevi162007@gmail.com",
  location: "Chennai, India",
  github: "https://github.com/ARUNADEVI-0716",
  linkedin: "https://www.linkedin.com/in/arunadevi-m-cse-267387327",
  resume: "/resume/arunadevi-m.pdf",
  graduation: "May 2028",
  cgpa: "9.3 / 10.0",
  college: "Sri Venkateswara College of Engineering",
};

const categories = ["Artificial Intelligence", "Full Stack", "Cybersecurity", "Agentic AI", "Predictive Analytics"] as const;
export const filters = ["All projects", ...categories] as const;
export type Filter = (typeof filters)[number];

type Project = {
  slug: string; title: string; label: string; summary: string; problem: string;
  approach: string; steps: string[]; features: string[]; tech: string[];
  filters: (typeof categories)[number][]; repo: string; demo?: string; context?: string;
  art: "workbench" | "firewall" | "nexus" | "resume" | "dropout";
  screenshots?: PortfolioImage[];
};
export type PortfolioImage = {src:string;alt:string;width:number;height:number};

export const projects: Project[] = [
  {
    slug: "sovereign-ai-workbench", title: "Sovereign AI Workbench", label: "Agentic AI · Local LLMs",
    screenshots: [{src:"/projects/sovereign-ai-workbench.webp",alt:"Sovereign AI Workbench showing its conversation sidebar and six agent options",width:1155,height:697}],
    summary: "A local AI workbench for confidential industrial workflows, built to run on infrastructure the organization controls.",
    problem: "Teams working with confidential documents need AI assistance while keeping their data within their own infrastructure.",
    approach: "The React client sends tasks to a FastAPI service. A router selects a specialist agent and local model, with ChromaDB retrieval supplying evidence for document-backed requests.",
    steps: ["React workspace", "FastAPI task router", "Specialist agents", "Local models + retrieval"],
    features: ["Five specialized agents", "Capability-based model selection", "Local RAG with document citations", "Optical character recognition", "Sandboxed Python execution", "Automated document generation"],
    tech: ["React.js","TypeScript","Python","FastAPI","Ollama","ChromaDB","Retrieval-Augmented Generation","Agentic AI","LLM Orchestration","Vector Embeddings"],
    filters: ["Artificial Intelligence","Full Stack","Agentic AI"], repo:"Sovereign_workbench", art:"workbench"
  },
  {
    slug: "adversarial-prompt-firewall", title: "AI-Powered Adversarial Prompt Firewall", label: "AI security · Backend",
    screenshots: [{src:"/projects/adversarial-prompt-firewall.webp",alt:"Firewall dashboard with request counts, block rate, and quick actions",width:1708,height:716}],
    summary: "A defensive screening layer for LLM applications with explainable risk scoring, configurable policy decisions, and an audit trail.",
    problem: "An LLM integration needs a consistent way to review incoming prompts and give operators visibility into policy decisions.",
    approach: "FastAPI handles authenticated screening requests. The service combines embeddings and lexical signals with a classifier, evaluates the result against policy, and records decisions for the React dashboard.",
    steps: ["Incoming prompt", "Feature analysis", "Risk + policy review", "Decision + audit log"],
    features: ["Embedding and lexical analysis", "Machine learning-based detection", "Explainable risk scoring", "Configurable allow/block decisions", "API-key authentication", "Audit logging and dashboard"],
    tech: ["React.js","Python","FastAPI","Machine Learning","Supabase","XGBoost","Vector Embeddings","REST APIs"],
    filters: ["Artificial Intelligence","Cybersecurity","Full Stack"], repo:"ZeAi_Hackathon_Complete", art:"firewall"
  },
  {
    slug: "nexus-credit-vision", title: "Nexus — Credit-Vision", label: "FinTech · Full stack",
    screenshots: [{src:"/projects/nexus-credit-vision.webp",alt:"Nexus landing page with the heading Credit for Everyone. Powered by AI.",width:1687,height:757}],
    summary: "A credit-scoring prototype that combines alternative financial signals and bureau data to explore more transparent lending decisions.",
    problem: "People with a limited traditional credit history can be hard to assess using bureau data alone. Alternative financial signals can add context.",
    approach: "A React interface and Express backend coordinate the prototype workflow. A Python FastAPI service uses XGBoost for risk scoring, while Supabase handles authentication, storage, and application data.",
    steps: ["Applicant signals", "Express workflow", "FastAPI risk model", "Explainable decision"],
    features: ["Alternative financial data and bureau fusion", "Fraud and document verification", "Guarantor OTP validation", "Digital loan agreements", "EMI tracking", "Explainability and bias auditing"],
    tech: ["React.js","TypeScript","Tailwind CSS","Node.js","Express.js","Supabase","PostgreSQL","Python","FastAPI","XGBoost","Scikit-learn"],
    filters: ["Artificial Intelligence","Full Stack","Predictive Analytics"], repo:"Blueprints_vibercoderzz", demo:"https://blueprints-vibercoderzz-x9cb.vercel.app", art:"nexus",
    context:"Hackathon prototype for exploring credit workflows. The documented integrations use Plaid sandbox and Stripe test mode."
  },
  {
    slug: "ai-resume-analyzer", title: "AI Résumé Analyzer", label: "Applied AI · Recruitment",
    screenshots: [{src:"/projects/ai-resume-analyzer.webp",alt:"Smart Resume dashboard showing three sample applications and their résumé ratings",width:1856,height:909}],
    summary: "A résumé analysis project that extracts skills, compares them with role requirements, and offers tailored feedback.",
    problem: "Candidates need concrete suggestions for improving how a résumé communicates fit for a role.",
    approach: "The project parses submitted résumé text, extracts relevant skills and keywords, and uses role alignment to guide scoring and recommendations.",
    steps: ["Résumé text", "Skill extraction", "Role alignment", "Targeted feedback"],
    features: ["Résumé parsing", "Skill extraction", "Keyword matching", "ATS scoring", "Candidate profile evaluation", "Personalized feedback"],
    tech: ["JavaScript","Natural Language Processing","Scikit-learn"], filters:["Artificial Intelligence"], repo:"ai-resume-analyzer", art:"resume"
  },
  {
    slug: "student-dropout-prediction", title: "Student Dropout Prediction System", label: "Machine learning · Education",
    summary: "An early-warning project that uses student data to surface dropout risk and support timely intervention.",
    problem: "Schools need to identify students who may benefit from support before a pattern of disengagement becomes harder to reverse.",
    approach: "The project preprocesses educational data, analyzes features, and presents risk predictions with contributing factors. The repository documents a what-if simulator for exploring changes to inputs.",
    steps: ["Educational records", "Feature analysis", "Risk prediction", "Intervention support"],
    features: ["Data preprocessing", "Predictive modeling", "Early risk assessment", "Contributing-factor explanations", "What-if simulations"],
    tech: ["TypeScript","Machine Learning","Predictive Analytics","Feature Engineering"], filters:["Artificial Intelligence","Predictive Analytics"], repo:"Student-Dropout-Prediction-System", art:"dropout"
  }
];

export const skillGroups = [
  {label:"Languages", skills:["C","C++","Python","JavaScript","TypeScript"]},
  {label:"Frontend", skills:["HTML","CSS","React.js","Tailwind CSS","Three.js"]},
  {label:"Backend", skills:["Node.js","Express.js","FastAPI","REST APIs"]},
  {label:"AI & machine learning", skills:["Machine Learning","Deep Learning","Scikit-learn","TensorFlow","XGBoost","Natural Language Processing","Predictive Analytics","Feature Engineering","Model Evaluation","Exploratory Data Analysis","Pandas","NumPy"]},
  {label:"Generative & agentic AI", skills:["Agentic AI","LLM Orchestration","Retrieval-Augmented Generation","Ollama","ChromaDB","Vector Embeddings"]},
  {label:"Data & tooling", skills:["SQL","PostgreSQL","Supabase","Git","GitHub","Linux","Docker","n8n","Jupyter Notebook","Google Colab","VS Code"]},
];

export const experience = [
  { organization:"Ashok Leyland", date:"July 2026 – Present", role:"Project Trainee", focus:"Smart Manufacturing Production Forecasting & Root Cause Analysis",
    details:["Developing line-wise production forecasting for manufacturing assembly lines.","Analyzing sudden production drops through an event-level root cause analysis framework.","Investigating downtime, system errors, SAP orders, sub-assembly activity, QR failures, and part-scan dependencies to identify potential disruption causes."],
    tags:["Time-series forecasting","Root cause analysis","Manufacturing intelligence"] },
  { organization:"3Skill", date:"December 2025 – February 2026", role:"AI/ML Intern", focus:"Applied machine learning and predictive modeling",
    details:["Applied machine learning to business and data-driven problems.","Prepared data, engineered features, and performed exploratory analysis with Python-based tools.","Built, evaluated, and optimized predictive models while collaborating on AI project solutions."],
    tags:["Python","Feature engineering","Model evaluation"] },
];

export const publication = {
  title:"Waste Overflow Prediction Using Spatial Temporal Fusion Transformer (STFT) and Emergency Alert Management System",
  venue:"International Journal of Creative Research Thoughts",
  date:"July 2026",
  url:"https://www.ijcrt.org/viewpaperforall.php?paper=IJCRTBX02016",
  description:"Research on a spatio-temporal deep learning approach to predict waste overflow and trigger emergency alerts.",
  tags:["Spatio-temporal forecasting","Deep learning","Smart waste management"],
};

export const training = {
  title:"Agentic AI: From AI Models to AI Agents",
  description:"Helped organize the six-day Short-Term Training Program with the Department of Computer Science and Engineering at Sri Venkateswara College of Engineering. Coordinated event logistics, registrations, sessions, and participant engagement alongside faculty members, industry speakers, and student volunteers.",
};
