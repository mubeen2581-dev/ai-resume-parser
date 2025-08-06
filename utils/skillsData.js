// Mock job requirements for skill gap analysis
export const jobRequirements = {
  frontend: {
    title: "Frontend Developer",
    requiredSkills: [
      "React",
      "JavaScript",
      "TypeScript",
      "HTML",
      "CSS",
      "Next.js",
      "Tailwind CSS",
      "Git",
      "REST APIs",
      "Redux"
    ],
    preferredSkills: [
      "GraphQL",
      "Jest",
      "Webpack",
      "SASS",
      "Material-UI",
      "Figma",
      "Responsive Design"
    ]
  },
  backend: {
    title: "Backend Developer", 
    requiredSkills: [
      "Node.js",
      "Python",
      "JavaScript",
      "SQL",
      "MongoDB",
      "Express.js",
      "REST APIs",
      "Git",
      "Docker",
      "AWS"
    ],
    preferredSkills: [
      "GraphQL",
      "Redis",
      "Kubernetes",
      "PostgreSQL",
      "Microservices",
      "CI/CD",
      "Jest"
    ]
  },
  fullstack: {
    title: "Full Stack Developer",
    requiredSkills: [
      "React",
      "Node.js",
      "JavaScript",
      "TypeScript",
      "SQL",
      "MongoDB",
      "Express.js",
      "REST APIs",
      "Git",
      "HTML",
      "CSS"
    ],
    preferredSkills: [
      "Next.js",
      "GraphQL",
      "Docker",
      "AWS",
      "Redux",
      "Jest",
      "Tailwind CSS"
    ]
  }
};

// Common technical skills for auto-suggestions
export const commonSkills = [
  // Programming Languages
  "JavaScript", "TypeScript", "Python", "Java", "C++", "C#", "Go", "Rust", "PHP", "Ruby", "Swift", "Kotlin",
  
  // Frontend Technologies
  "React", "Vue.js", "Angular", "Next.js", "Nuxt.js", "Svelte", "HTML", "CSS", "SASS", "LESS", "Tailwind CSS",
  "Bootstrap", "Material-UI", "Chakra UI", "Styled Components", "jQuery",
  
  // Backend Technologies
  "Node.js", "Express.js", "Django", "Flask", "FastAPI", "Spring Boot", "ASP.NET", "Ruby on Rails", "Laravel",
  "Symfony", "Gin", "Echo",
  
  // Databases
  "MySQL", "PostgreSQL", "MongoDB", "Redis", "SQLite", "Oracle", "SQL Server", "DynamoDB", "Cassandra",
  "Elasticsearch", "Firebase",
  
  // Cloud & DevOps
  "AWS", "Azure", "Google Cloud", "Docker", "Kubernetes", "Jenkins", "GitLab CI", "GitHub Actions", "Terraform",
  "Ansible", "Nginx", "Apache",
  
  // Tools & Others
  "Git", "GitHub", "GitLab", "Bitbucket", "Jira", "Confluence", "Slack", "Figma", "Adobe XD", "Postman",
  "Insomnia", "VS Code", "IntelliJ", "Eclipse",
  
  // Testing
  "Jest", "Mocha", "Chai", "Cypress", "Selenium", "Puppeteer", "JUnit", "PyTest", "PHPUnit",
  
  // APIs & Protocols
  "REST APIs", "GraphQL", "gRPC", "WebSocket", "OAuth", "JWT", "SOAP",
  
  // Mobile Development
  "React Native", "Flutter", "Ionic", "Xamarin", "Android", "iOS",
  
  // Data & Analytics
  "Pandas", "NumPy", "Matplotlib", "Seaborn", "TensorFlow", "PyTorch", "Scikit-learn", "Tableau", "Power BI",
  
  // Other Frameworks & Libraries
  "Redux", "MobX", "Vuex", "RxJS", "Lodash", "Moment.js", "D3.js", "Chart.js", "Three.js"
];

// Function to get job requirements by role
export const getJobRequirements = (role = 'fullstack') => {
  return jobRequirements[role] || jobRequirements.fullstack;
};

// Function to analyze skill gaps
export const analyzeSkillGap = (candidateSkills, jobRole = 'fullstack') => {
  const job = getJobRequirements(jobRole);
  const candidateSkillsLower = candidateSkills.map(skill => skill.toLowerCase());
  
  const matchedRequired = job.requiredSkills.filter(skill => 
    candidateSkillsLower.includes(skill.toLowerCase())
  );
  
  const missingRequired = job.requiredSkills.filter(skill => 
    !candidateSkillsLower.includes(skill.toLowerCase())
  );
  
  const matchedPreferred = job.preferredSkills.filter(skill => 
    candidateSkillsLower.includes(skill.toLowerCase())
  );
  
  const missingPreferred = job.preferredSkills.filter(skill => 
    !candidateSkillsLower.includes(skill.toLowerCase())
  );
  
  const totalRequired = job.requiredSkills.length;
  const matchPercentage = Math.round((matchedRequired.length / totalRequired) * 100);
  
  return {
    jobTitle: job.title,
    matchPercentage,
    matchedRequired,
    missingRequired,
    matchedPreferred,
    missingPreferred,
    totalRequiredSkills: totalRequired,
    matchedRequiredCount: matchedRequired.length
  };
};

// Function to get skill suggestions based on input
export const getSkillSuggestions = (input, limit = 10) => {
  if (!input || input.length < 2) return [];
  
  const inputLower = input.toLowerCase();
  return commonSkills
    .filter(skill => skill.toLowerCase().includes(inputLower))
    .slice(0, limit);
};
