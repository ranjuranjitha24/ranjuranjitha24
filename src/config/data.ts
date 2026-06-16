export const portfolioData = {
  personal: {
    name: "Ranjitha",
    role: "AI / Data Science Engineer",
    email: "ranjithagowda24@gmail.com",
    phone: "+91 9019099620",
    profilePhoto: "/Profile.png", // Place your image in the public folder
    resumePdf: "/Ranjitha Resume UPDATED.pdf",     // Place your resume in the public folder
  },
  social: {
    linkedin: "https://www.linkedin.com/in/ranjitha-gowda-91652a245",
    github: "https://github.com/ranjuranjitha24/",
    leetcode: "https://leetcode.com/u/udeaErWOYg/",
    hackerrank: "https://www.hackerrank.com/profile/ranjithagowda981",
  },
  about: {
    education: "B.E. Data Science Engineering",
    college: "ATME College of Engineering",
    graduation: "2026",
    cgpa: "8.78/10",
    description: "Building a strong foundation in machine learning, full-stack development, and data infrastructure. Continuously exploring emerging AI technologies and applying theoretical knowledge to real-world software products.",
  },
  experience: [
    {
      role: "Full Stack Development Intern",
      company: "Edutainer",
      type: "virtual",
      duration: "FEBRUARY 2026 - MAY 2026",
      responsibilities: [
        "Developed interactive React.js components for improved user experience.",
        "Built and maintained robust REST APIs to support scalable frontend features.",
        "Worked on full-stack architecture ensuring seamless data flow.",
        "Managed application deployment and continuous integration pipelines."
      ]
    },
    {
      role: "AI/ML Intern",
      type: "offline",
      company: "Orvionar",
      duration: "March 2026 - may 2026",
      responsibilities: [
        "Built and deployed end-to-end machine learning pipelines.",
        "Contributed to core application features leveraging predictive models.",
        "Participated actively in agile workflows and sprint planning.",
        "Developed innovative AI-based solutions for domain-specific problems."
      ]
    }
  ],
  projects: [
    {
      title: "HR Recruiter Pro",
      tech: ["FastAPI", "React.js", "MongoDB Atlas", "JWT", "RBAC"],
      description: "Production-grade platform with role-based access control, automated account provisioning, and secure cloud deployment.",
      highlights: ["Production APIs", "Role-Based Access Control", "Secure Deployment"],
      links: { github: "https://github.com/ranjuranjitha24/", demo: "https://first-coral-one.vercel.app/" }
    },
    {
      title: "Smart Tablet Reminder",
      tech: ["React.js", "FastAPI", "SQLite"],
      description: "Intelligent medicine scheduling application featuring real-time monitoring and automated reminders.",
      highlights: ["Medicine Scheduling", "Real-time Monitoring", "Automated Alerts"],
      links: { github: "https://github.com/ranjuranjitha24/", demo: "https://projects-dusky-eight.vercel.app/login" }
    },
    {
      title: "Knowledge Base Retrieval System",
      tech: ["Python", "Flask", "RAG", "Vector Database"],
      description: "Advanced semantic search platform for document retrieval utilizing AI-powered responses.",
      highlights: ["Semantic Search", "Document Retrieval", "AI Responses"],
      links: { github: "https://github.com/ranjuranjitha24/" }
    },
    {
      title: "Music Genre Classification",
      tech: ["Python", "NLP", "TF-IDF"],
      description: "Machine learning model designed for real-time text classification to predict music genres.",
      highlights: ["Text Classification", "Real-time Prediction"],
      links: { github: "https://github.com/ranjuranjitha24/" }
    },
    {
      title: "Skin Disease Detection",
      tech: ["Python", "Machine Learning"],
      description: "Diagnostic tool utilizing image segmentation for early skin disease prediction and analysis.",
      highlights: ["Image Segmentation", "Disease Prediction"],
      links: {
        github: "https://github.com/ranjuranjitha24/"
      }
    }
  ]
}
