import { GraduationCap, BookOpen, ShieldCheck, Globe } from "lucide-react";

const PROFILE = {
  name: "Lokesh Madheshiya",
  title: "Assistant Professor | MCA",
  tagline:
    "Passionate about student-centric teaching, applied projects, and research in Software Engineering, Databases, and AI for Education/Healthcare.",
  location: "India",
  email: "Lk302.1281@gmail.com",
  phone: "+91-7880905376",
  website: "https://your-portfolio.com",
  github: "https://github.com/yourusername",
  linkedin: "https://linkedin.com/in/yourusername",
  resumeUrl: "public/LOKESH_MADHESHIYA_CV.pdf",
  about:
    "I am an Assistant Professor of Computer Science with a passion for teaching, research, and real-world application of technology.\nWith a strong academic background in Mathematics (B.Sc.) and a Master of Computer Applications (MCA, 2019), I have been actively involved in academia since 2020.My teaching experience includes subjects like Database Management Systems (DBMS), Software Engineering, Programming in C/C++, Python, and Web Technologies. I strongly believe in project-based learning and have guided students to create innovative academic projects, research posters, and participate in hackathons.Beyond teaching, I am deeply interested in Software Development Life Cycle (SDLC) models, Database Design, Cybersecurity, and AI/ML applications in Education and Healthcare.I also mentor students on how to bridge the gap between academic learning and industry skills through practical assignments and applied case studies.In addition to classroom teaching, I enjoy working on projects involving web development, data analytics, and modern tools that simplify the learning process.My long-term vision is to contribute to research in AI-driven personalized education and healthcare technologies, while continuing to inspire students to innovate and explore.",
  skills: [
    "C/C++", "Python", "JavaScript", "HTML/CSS", "React", "Node.js", "Express",
    "JAVA", "MySQL", "SQLite", "Git", "Power BI", "Data Analysis", "Machine Learning Basics",
  ],
  skillLevels: [
    { name: "Programming", value: 80 },
    { name: "DBMS & SQL", value: 85 },
    { name: "Web Development", value: 78 },
    { name: "Teaching & Mentoring", value: 90 },
    { name: "Research & Writing", value: 70 },
  ],
  education: [
    {
      degree: "MCA – Master of Computer Applications",
      institution: "SHUATS, Allahabad",
      year: "2019",
      highlights: ["Software Engineering, DBMS, Web Technologies, Data Structures"],
      icon: <GraduationCap className="w-5 h-5" />,
    },
    {
      degree: "B.Sc. – Mathematics",
      institution: "DDU University",
      year: "2016",
      highlights: ["Algebra, Calculus, Statistics"],
      icon: <GraduationCap className="w-5 h-5" />,
    },
    {
      degree: "A-level – IT",
      institution: "NIELIT Gorakhpur",
      year: "2014",
      highlights: ["COA,JAVA,Etc"],
      icon: <GraduationCap className="w-5 h-5" />,
    },
  ],
  projects: [
    {
      name: "EHR Healthcare System",
      desc: "Web-based system to securely store and manage patient records...",
      tags: ["React", "Node.js", "Express", "MySQL", "JWT"],
      links: [{ label: "Demo/Repo", href: "#" }],
      icon: <ShieldCheck className="w-5 h-5" />,
    },
    {
      name: "Online Library Management System",
      desc: "Handles catalog, members, workflows, analytics dashboard...",
      tags: ["PHP", "MySQL", "Bootstrap"],
      links: [{ label: "Repo", href: "#" }],
      icon: <BookOpen className="w-5 h-5" />,
    },
    {
      name: "E-Learning Portal",
      desc: "Students can register, attempt quizzes, and track progress...",
      tags: ["React", "Firebase", "Tailwind"],
      links: [{ label: "Live", href: "#" }],
      icon: <Globe className="w-5 h-5" />,
    },
  ],
};

export default PROFILE;
