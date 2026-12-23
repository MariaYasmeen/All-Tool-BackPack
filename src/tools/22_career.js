// ============================================================
// CAREER TOOL COMPONENTS
// ============================================================

function ResumeChecker() {
  return <AITool
    systemPrompt="You are an expert ATS resume consultant. Analyze the resume text provided and give: 1) ATS score out of 100, 2) Key strengths (3-4 points), 3) Critical improvements needed (3-4 points), 4) Missing keywords to add, 5) Overall verdict. Format clearly with headers."
    placeholder="Paste your full resume text here for AI analysis…"
    label="Resume Analysis"
    btnLabel="Analyze Resume"
    inputLabel="Your Resume Text"
  />;
}

function CoverLetterWriter() {
  return <AITool
    systemPrompt="You are an expert career coach. Write a professional, compelling cover letter based on the job details provided. Include: strong opening hook, 2-3 relevant experience points, connection to company values, confident closing with CTA. Keep it under 300 words."
    placeholder="e.g. Role: Software Engineer at Google. My background: 3 years React/Node.js. I love developer tools and open source."
    label="Generated Cover Letter"
    btnLabel="Write Cover Letter"
    inputLabel="Job Role + Your Background"
  />;
}

function LinkedInSummary() {
  return <AITool
    systemPrompt="You are a LinkedIn profile expert. Write a compelling LinkedIn 'About' section (summary) in first person. Make it human, achievement-focused, and include a clear value proposition. 3-4 paragraphs, ~150 words."
    placeholder="e.g. I'm a UX designer with 5 years experience at startups. I love solving complex user problems through clean, accessible interfaces."
    label="LinkedIn Summary"
    btnLabel="Write Summary"
    inputLabel="Your Background & Goals"
  />;
}

function InterviewPrep() {
  return <AITool
    systemPrompt="You are an expert interview coach. Given a job role, generate 5 common interview questions for it along with sample strong answers using the STAR method (Situation, Task, Action, Result). Format clearly."
    placeholder="e.g. Frontend Developer at a fintech startup, 2 years experience"
    label="Interview Questions & Answers"
    btnLabel="Generate Questions"
    inputLabel="Job Role & Your Experience Level"
  />;
}

function SalaryEstimator() {
  return <AITool
    systemPrompt="You are a compensation expert. Based on the job title, location, and experience level provided, give a realistic salary estimate with: low, median, and high range. Also mention 3 key factors that affect the salary for this role. Be specific and practical."
    placeholder="e.g. Data Analyst, Karachi/Pakistan, 2 years experience in SQL and Python"
    label="Salary Estimate"
    btnLabel="Estimate Salary"
    inputLabel="Job Title, Location & Experience"
  />;
}

function JobDescriptionWriter() {
  return <AITool
    systemPrompt="You are an HR expert. Write a professional, inclusive job description with: Job Title, About the Role (2 sentences), Responsibilities (5-6 bullets), Requirements (4-5 bullets), Nice to Have (2-3 bullets), and What We Offer (3-4 bullets). Make it clear and engaging."
    placeholder="e.g. Hiring a React Developer for a remote SaaS startup, 2+ years required, full-stack knowledge a plus"
    label="Job Description"
    btnLabel="Write Job Description"
    inputLabel="Describe the Role & Requirements"
  />;
}

// Updated ComingSoon to accept note
function ComingSoon({ name, note }) {
  return (
    <div className="coming-soon">
      <div className="coming-soon-emoji">🚧</div>
      <h3>{name} – Coming Soon</h3>
      <p>{note || 'This tool is being built. Check back soon!'}</p>
    </div>
  );
}
