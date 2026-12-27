export const profile = {
  name: "Ankit Kishor",
  email: "ankitrajkishor9@gmail.com",
  github: "https://github.com/ankittcse",
  linkedin: "https://www.linkedin.com/in/ankitkishor/",
  resume: "/Ankit-Kishor.pdf",
};
export const projects = [
  {
    title: "AI Home Loan Eligibility Checker",
    category: "Fintech",
    date: "Jan – Apr 2026",
    repo: "AILoanEligibilityEngine",
    stack: "React, Express.js, Supabase, Tailwind CSS, Docker, GitHub Actions",
    summary:
      "A rule-based Express.js service that assessed 200+ financial profiles against 15+ eligibility criteria.",
    problem:
      "Financial profiles need consistent validation before income, credit scores and liabilities can be evaluated together.",
    approach:
      "I automated input handling with external APIs, validated each profile against a schema and returned structured eligibility results from Express. I packaged the app with Docker and automated deployment steps with GitHub Actions.",
    impact:
      "The system processed 200+ profiles with 40% more efficient data processing. The 99% accuracy figure measures input validation only.",
  },
  {
    title: "Cloud File Storage System",
    category: "Cloud storage",
    date: "Nov 2025",
    repo: "Cloud-File-Storage-System",
    stack: "JavaScript, FastAPI, Azure Blob Storage, MySQL, REST APIs",
    summary:
      "An authenticated file storage service for 100+ users and 500+ daily API requests.",
    problem:
      "Users need to store and retrieve files without giving every account the same privileges.",
    approach:
      "I built REST endpoints with FastAPI, used JWTs for authentication and applied role-based access rules to file operations backed by Azure Blob Storage.",
    impact:
      "Optimizing backend request handling reduced API response latency by 25%.",
  },
  {
    title: "Grid Fault Locator",
    category: "Power grid monitoring",
    date: "Featured project",
    repo: "gridfaultlocator",
    stack: "FastAPI, Redis Streams, React, Leaflet, Docker",
    summary:
      "One damaged wire can trigger dozens of alerts. I built a system that groups them into one ticket, maps the likely fault and verifies the repair.",
    problem:
      "A single damaged wire can leave many poles without power. A silent sensor can also look like an outage, and some sections of the simulated grid have incomplete wiring records.",
    approach:
      "FastAPI accepts telemetry through Redis Streams. A worker filters duplicate reports and compares neighbouring poles to estimate the affected wire span. The control room maps the result with a confidence score. Crews can close a ticket only after telemetry confirms restoration.",
    impact:
      "In local simulations, 95% of tickets appeared within roughly 55–68 seconds across repeated test runs. Isolated faults with silent devices can take longer. A separate burst test accepted all 5,000 messages.",
  },
];
export const skills = [
  ["Languages", "Java, Python, JavaScript, TypeScript"],
  ["Frontend", "React, HTML5, CSS3, Tailwind CSS, Vite, Next.js"],
  ["Backend", "Express.js, FastAPI, REST APIs, JWT"],
  [
    "Cloud & DevOps",
    "AWS, Azure, Docker, Linux, Nginx, Git, GitHub Actions, Terraform, Ansible, CI/CD",
  ],
  ["Databases", "MySQL, Supabase, Redis Streams"],
  [
    "Foundations",
    "Data structures, Algorithms, OOP, Operating systems, DBMS, Networks",
  ],
];
export const certs = [
  [
    "Cloud Computing",
    "IIT Kharagpur · NPTEL",
    "Nov 2025",
    "1b0f6w0OCwFIsgbzaOGTLiP6t6LQVpl0U",
  ],
  [
    "Master Generative AI & Generative AI Tools",
    "Udemy",
    "Sep 2025",
    "1XQzAERrmKlZeoaofrF-lDobIXayrYq6X",
  ],
  [
    "Cloud Architecting",
    "AWS Academy Graduate",
    "Jul 2025",
    "1l7NUiYyHdym2OgTwamZLq_wlX8TBaIuD",
  ],
  [
    "Generative AI with LLMs",
    "Coursera",
    "Jun 2025",
    "1Q_AQAwxh_x8d6NNsr65PlXJawBoONxVC",
  ],
];
export const stats = [
  ["20", "%", "Less AWS resource usage"],
  ["40", "%", "Less manual effort"],
  ["25", "%", "Lower API latency"],
  ["200", "+", "Coding problems solved"],
];
