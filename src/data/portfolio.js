// All content below is drawn directly from Sakshi Admuthe's resume and
// rewritten in professional language. Nothing here is invented.

export const profile = {
  name: "Sakshi Admuthe",
  role: "Full Stack Web Developer",
  location: "Sangli, Maharashtra, India",
  email: "sakshiadmuthe13@gmail.com",
  phone: "+91 7507572876",
  linkedin: "https://www.linkedin.com/in/sakshi-admuthe-2a3a14259",
  github: "https://github.com/sakshiadmuthe13",
  resumeFile: "/Sakshi_Admuthe_Resume.pdf",
  tagline: "I build full-stack web applications that are fast, scalable, and genuinely useful.",
  summary:
    "Computer Science undergraduate with hands-on experience across the MERN stack, Angular, and Java. I've shipped a role-based employee management system, contributed to a full-stack Angular platform during an MNC internship, and I'm currently building an AI-assisted product recommendation engine — always with an eye for clean architecture and code that's easy for the next developer to pick up.",
};

export const about = {
  intro:
    "I'm a Computer Science Engineering undergraduate at Walchand Institute of Technology, Solapur, building a strong foundation in data structures, databases, and software engineering.",
  bullets: [
    "Passionate about Full Stack Web Development with experience in MERN Stack and Angular.",
    "Developed WasteZero, a full-stack recycling platform during the Infosys Springboard Internship.",
    "Built an Employee Management System, sponsored by Symbiosis Pharmaceuticals Pvt. Ltd., Sangli.",
    "Skilled in developing responsive user interfaces, REST APIs, and database integration.",
    "Eager to learn new technologies and contribute to real-world software development projects.",
  ],
  highlights: [
    { label: "Core stack", value: "MERN + Angular" },
    { label: "Focus", value: "Full Stack Development" },
  ],
};

export const skills = [
  {
    category: "Programming Languages",
    items: ["Java", "C", "JavaScript"],
  },
  {
    category: "Frontend",
    items: ["React.js", "Angular", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express.js", "RESTful APIs"],
  },
  {
    category: "Database",
    items: ["MongoDB", "MySQL", "DBMS Fundamentals"],
  },
  {
    category: "Tools & Version Control",
    items: ["Git", "GitHub", "VS Code"],
  },
  {
    category: "Currently Learning",
    items: ["Spring Boot"],
  },
];

export const experience = [
  {
    id: "exp-01",
    type: "internship",
    role: "Full Stack Development Intern",
    org: "Infosys Springboard 6.0",
    period: "Jan 2026 – March 2026",
    message: "feat: shipped WasteZero, a smart waste pickup & recycling platform",
    points: [
      "Built a full-stack platform with Angular and Node.js supporting smart waste pickup scheduling, recycling management, and real-time communication between users and collectors.",
      "Integrated secure authentication and an admin analytics dashboard, backed by MongoDB, to support efficient, data-driven waste management.",
    ],
  },
];

export const education = [
  {
    id: "edu-01",
    degree: "B.Tech in Computer Science & Engineering",
    school: "Walchand Institute of Technology, Solapur",
    period: "Nov 2022 – May 2026",
    detail: "CGPA: 9.12",
  },
  {
    id: "edu-02",
    degree: "Higher Secondary Certification (HSC Board)",
    school: "Sharad Science and Commerce College, Yadrav",
    period: "June 2020 – March 2022",
    detail: "Grade: 75.83%",
  },
];

export const projects = [
  {
    id: "proj-employee-management",
    title: "Employee Management System",
    description:
      "A MERN-stack employee management system built for a pharmaceutical company, with dedicated dashboards for admins and employees so day-to-day HR operations run in one place instead of scattered spreadsheets.",
    features: [
      "Role-based dashboards separating admin and employee views and permissions",
      "Employee records management with attendance logging",
      "Leave request submission and approval workflow",
      "Salary details viewing for individual employees",
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "REST API"],
    challenge:
      "Modeling attendance, leave, and salary data around two very different user roles meant designing REST endpoints and MongoDB schemas that stayed consistent and secure across both dashboards.",
    screenshots: [
      { src: "/projects/employee-ms/01-login.webp", alt: "Employee MS login page for Symbiosis Pharmaceuticals" },
      { src: "/projects/employee-ms/02-admin-dashboard.webp", alt: "Employee MS admin dashboard overview" },
      { src: "/projects/employee-ms/03-manage-employee.webp", alt: "Employee MS manage employee records table" },
      { src: "/projects/employee-ms/04-manage-department.webp", alt: "Employee MS manage department table" },
      { src: "/projects/employee-ms/05-manage-attendance.webp", alt: "Employee MS manage attendance page" },
      { src: "/projects/employee-ms/06-manage-leaves-admin.webp", alt: "Employee MS admin manage leaves page" },
      { src: "/projects/employee-ms/07-salary-history-admin.webp", alt: "Employee MS admin salary history page" },
      { src: "/projects/employee-ms/08-admin-settings.webp", alt: "Employee MS admin settings and change password page" },
      { src: "/projects/employee-ms/09-employee-dashboard.webp", alt: "Employee MS employee dashboard welcome screen" },
      { src: "/projects/employee-ms/10-employee-profile.webp", alt: "Employee MS employee profile page" },
      { src: "/projects/employee-ms/11-employee-leaves.webp", alt: "Employee MS employee leave history page" },
      { src: "/projects/employee-ms/12-employee-salary.webp", alt: "Employee MS employee salary history page" },
    ],
  },
  {
    id: "proj-sustainable-recommendation",
    title: "Smart System for Sustainable Product Recommendation",
    description:
      "An in-progress AI-based platform that classifies products as sustainable or non-sustainable and recommends greener alternatives, combining a full-stack web app with a machine learning pipeline.",
    features: [
      "Product classification using Logistic Regression, Random Forest, and CNN models",
      "NLP-based analysis of product descriptions",
      "Automated eco-score generation for searched products",
    ],
    tech: ["React.js", "Node.js", "Flask", "Python", "NLP", "CNN"],
    challenge:
      "Bridging a Python/Flask-based ML pipeline with a React and Node.js web app to serve classification results and eco-scores back to the user in real time.",
    screenshots: [
      { src: "/projects/ecofinder/01-landing.webp", alt: "EcoFinder landing page with hero section" },
      { src: "/projects/ecofinder/02-create-account.webp", alt: "EcoFinder create account page" },
      { src: "/projects/ecofinder/03-home-discover.webp", alt: "EcoFinder discover eco-friendly alternatives search page" },
      { src: "/projects/ecofinder/04-product-listing.webp", alt: "EcoFinder product listing grid with category filter" },
      { src: "/projects/ecofinder/05-product-detail.webp", alt: "EcoFinder product detail page with eco score and ingredients" },
      { src: "/projects/ecofinder/06-recommended-alternatives.webp", alt: "EcoFinder recommended eco-friendly alternatives page" },
      { src: "/projects/ecofinder/07-admin-login.webp", alt: "EcoFinder admin login page" },
      { src: "/projects/ecofinder/08-admin-dashboard.webp", alt: "EcoFinder admin dashboard with product statistics" },
      { src: "/projects/ecofinder/09-admin-products.webp", alt: "EcoFinder admin product management table" },
      { src: "/projects/ecofinder/10-admin-users.webp", alt: "EcoFinder admin users management table" },
    ],
  },
];
