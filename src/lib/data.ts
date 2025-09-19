import { Brush, Code, Github, Linkedin, Mail, Megaphone, Wrench, GanttChartSquare, Briefcase, BrainCircuit } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";

export const professionalData = {
  name: 'Eric Koome',
  tagline: 'Full-Stack Developer & UI/UX Designer.',
  location: 'Kahawa Sukari, Nairobi',
  email: 'erickomee4195@gmail.com',
  phone: '0710570935',
  resumeUrl: '/resume.pdf',
  about: "Experienced and versatile technology leader with a strong background in UI/UX design, full-stack web development, and project management. As CTO at Digital ATS, I have successfully led cross-functional teams, driven strategic technology initiatives, and delivered scalable software solutions. I bring a strong mix of technical expertise, leadership, and creative problem-solving across a range of digital platforms.",
};

export const navigationLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Growth', href: '#growth' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export const socialLinks = [
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/eric-koome',
      icon: LinkedInIcon,
    },
    {
      name: 'GitHub',
      url: 'https://github.com/erickoome',
      icon: GitHubIcon,
    },
    {
      name: 'Email',
      url: `mailto:${professionalData.email}`,
      icon: Mail,
    },
];

export const skillCategories = {
    'Technical': { icon: Code },
    'Design & Marketing': { icon: Brush },
    'Tools & Platforms': { icon: Wrench },
    'Other Skills': { icon: BrainCircuit },
};

export const skills = {
  'Technical': [
    { name: 'Full-Stack Web Development', icon: Code },
    { name: 'Cloud Computing', icon: Code },
    { name: 'APIs', icon: Code },
    { name: 'HTML5', icon: Code },
    { name: 'CSS', icon: Code },
    { name: 'JavaScript', icon: Code },
    { name: 'SQL', icon: Code },
    { name: 'NoSQL', icon: Code },
    { name: 'MySQL', icon: Code },
    { name: 'Git/GitHub', icon: Code },
    { name: 'Microsoft SQL Server', icon: Code },
  ],
  'Design & Marketing': [
    { name: 'UI/UX Design', icon: Brush },
    { name: 'Adobe Creative Suite', icon: Brush },
    { name: 'Adobe Photoshop', icon: Brush },
    { name: 'Branding', icon: Brush },
    { name: 'Graphic Design', icon: Brush },
    { name: 'Digital Marketing', icon: Megaphone },
  ],
  'Tools & Platforms': [
    { name: 'WordPress', icon: Wrench },
    { name: 'Google Analytics', icon: Wrench },
    { name: 'SEO', icon: Wrench },
    { name: 'Agile Methodologies', icon: GanttChartSquare },
    { name: 'Figma', icon: Brush },
    { name: 'VS Code', icon: Code },
    { name: 'CI/CD Pipelines', icon: Wrench },
  ],
  'Other Skills': [
    { name: 'SEO Optimization', icon: Megaphone },
    { name: 'Agile Project Management', icon: GanttChartSquare },
    { name: 'UI Prototyping Tools', icon: Brush },
    { name: 'Cloud Architecture', icon: Code },
    { name: 'Version Control', icon: Wrench },
  ]
};

export const experiences = [
  {
    title: 'Chief Technology Officer (CTO)',
    company: 'Digital ATS',
    startDate: 'Feb 2023',
    endDate: 'Present',
    description: 'Defined and executed the company\'s technical strategy, aligning development goals with business vision. Oversaw software architecture, infrastructure design, and tech stack decisions for multiple digital products.',
  },
  {
    title: 'Senior UI/UX Designer',
    company: 'Ujao Technologies',
    startDate: 'Mar 2023',
    endDate: 'Present',
    description: 'Designed intuitive, user-centric interfaces for web and mobile platforms, including the Tahidi AI educational platform. Delivered high-fidelity prototypes and contributed to frontend development.',
  },
  {
    title: 'Project Manager',
    company: 'Inoxoft Kenya',
    startDate: 'Nov 2022',
    endDate: 'Feb 2023',
    description: 'Led the planning, execution, and delivery of client software projects. Acted as a bridge between clients, designers, and developers to ensure alignment and clear communication.',
  },
  {
    title: 'Digital Marketing Manager & Senior Web Developer',
    company: 'Sicily Kariuki (Cabinet Secretary, Water and Sanitation)',
    startDate: 'May 2022',
    endDate: 'Nov 2022',
    description: 'Managed digital campaigns and developed official web platforms. Designed visual branding assets and led graphic design efforts.',
  },
  {
    title: 'Junior Developer',
    company: 'Cafe La Maze',
    startDate: 'Feb 2020',
    endDate: 'Apr 2022',
    description: 'Began as an intern and earned promotion within 5 months. Contributed to both frontend and backend development, laying the foundation for my tech career.',
  },
];

export const projects = [
  {
    title: 'Tahidi AI Platform',
    description: 'An innovative educational platform leveraging AI to provide personalized learning experiences.',
    techStack: ['UI/UX Design', 'Next.js', 'Firebase', 'AI/ML'],
    imageUrl: 'project1',
    githubUrl: 'https://github.com/erickoome',
    demoUrl: '#',
  },
  {
    title: 'E-commerce Dashboard',
    description: 'A comprehensive dashboard for managing products, orders, and customers for an online store.',
    techStack: ['React', 'Node.js', 'Express', 'MongoDB'],
    imageUrl: 'project2',
    githubUrl: 'https://github.com/erickoome',
    demoUrl: '#',
  },
  {
    title: 'Mobile Banking App',
    description: 'A sleek and secure mobile app for personal banking, featuring transfers, payments, and account management.',
    techStack: ['React Native', 'TypeScript', 'Redux', 'REST APIs'],
    imageUrl: 'project3',
    githubUrl: 'https://github.com/erickoome',
    demoUrl: '#',
  },
  {
    title: 'Marketing Analytics Platform',
    description: 'A data visualization tool to track and analyze marketing campaign performance across multiple channels.',
    techStack: ['Vue.js', 'D3.js', 'Python', 'Flask'],
    imageUrl: 'project4',
    githubUrl: 'https://github.com/erickoome',
    demoUrl: '#',
  },
];

export const education = [
    {
      degree: 'Bachelor of Science (Computer Science)',
      institution: 'Kenyatta University',
      period: '2014 - 2020',
    },
    {
      degree: 'Certificate in Data Science & Machine Learning',
      institution: 'Kenyatta University',
      period: '2021 - 2022',
    },
    {
      degree: 'Nano Degree in Cloud Computing',
      institution: 'ALX',
      period: '2022 - 2023',
    },
];
