export interface NavLink {
  label: string
  href: string
}

export interface SkillCategory {
  title: string
  skills: string[]
}

export interface Project {
  id: string
  title: string
  type: string
  description: string
  image: string
  techStack: string[]
  githubUrl: string
  liveUrl: string
}

export interface ExperienceItem {
  position: string
  company: string
  duration: string
  achievements: string[]
  liveUrl?: string
}

export interface ContactInfo {
  email: string
  phone: string
  location: string
  github: string
}

export const siteConfig = {
  name: 'JOHN JAY MOANES',
  logoName: 'JOHN JAY MOANES',
  logoSuffix: '.IO',
  heroStatus: 'SYSTEM_READY ——— 001 / 2026',
  version: 'V1.0.0',
  title: 'Full-Stack Web Developer',
  tagline:
    "I'm a flexible and resourceful person who loves exploring new challenges and learning along the way. I'm always striving to improve and give my best in everything I do.",
  resumeUrl: '/resume.pdf',
  profileImage: '/profile.jpeg',
}

export const navLinks: NavLink[] = [
  { label: 'Index', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export const aboutSummary = [
  'Aspiring Full-Stack Web Developer passionate about creating responsive and user-friendly web applications.',
  'I enjoy turning ideas into functional solutions while continuously learning and improving my development skills.',
  'Through personal and academic projects, I have gained experience working with both frontend and backend technologies, focusing on clean code, problem-solving, and modern web development practices.',
]

export const aboutHighlights = [
  {
    label: 'Role',
    value: 'Full-Stack Web Developer',
  },
  {
    label: 'Focus',
    value: 'Responsive UI & scalable backends',
  },
]

export const skillCategories: SkillCategory[] = [
  {
    title: 'Frontend',
    skills: ['React', 'JavaScript', 'Tailwind CSS', 'HTML', 'CSS'],
  },
  {
    title: 'Backend',
    skills: ['Python', 'Django', 'Node.js', 'PostgreSQL', 'MySQL', 'Swagger'],
  },
  {
    title: 'Dev Tools',
    skills: ['Git', 'GitHub', 'VS Code', 'Vercel', 'Figma', 'OpenAI API', 'Render'],
  },
  {
    title: 'AI / Automation',
    skills: ['Prompt Engineering', 'RAG Setup'],
  },
  {
    title: 'Others',
    skills: ['Canva', 'Cursor', 'Wordpress', 'Software Installation & Configuration', 'Operating Systems (Windows)'],
  },
]

export const projects: Project[] = [
  {
    id: 'weekly-form-tracker',
    title: 'Form Tracker Test',
    type: 'Web App',
    description:
      'A web application for tracking and managing form tests with an organized weekly workflow. Built to streamline test scheduling, progress monitoring, and team coordination through a clean, intuitive interface.',
    image: '/projects/form-tracker.svg',
    techStack: ['React', 'Tailwind', 'JavaScript'],
    githubUrl: 'https://github.com/jmoanes94/weeklyformtracker',
    liveUrl: 'https://weeklyformtracker.vercel.app/',
  },
  {
    id: 'pool-tournament-system',
    title: 'Pool Tournament System',
    type: 'Web App',
    description:
      'Mobile-first Wednesday 8-ball tournament signup with player registration, waitlist management, admin approval, and real-time updates. The platform simplifies tournament organization and keeps players informed throughout the event lifecycle.',
    image: '/projects/pool-tournament.svg',
    techStack: ['React', 'Tailwind', 'JavaScript'],
    githubUrl: 'https://github.com/jmoanes94/pooltournamentsystem',
    liveUrl: 'https://pooltournamentsystem.vercel.app/',
  },
]

export const experience: ExperienceItem[] = [
  {
    position: 'Website Administrator / Web Manager',
    company: 'Juscall Insurance Agency Inc.',
    duration: '2024 – 2026',
    achievements: [
      "Managed and maintained the company's website, ensuring optimal performance, security, and availability.",
      'Updated website content, including insurance products, announcements, and promotional materials.',
      'Customized and maintained the website using WordPress, HTML, CSS, and JavaScript.',
      'Monitored website performance, identified technical issues, and implemented solutions to improve user experience.',
      'Optimized website speed, mobile responsiveness, and search engine visibility (SEO).',
      'Managed web hosting, domain configuration, SSL certificates, backups, and routine maintenance.',
      'Integrated online forms and third-party services to enhance website functionality.',
      'Collaborated with management to implement new website features and improvements based on business requirements.',
      'Applied regular security updates and best practices to protect the website from vulnerabilities.',
      'Monitored website analytics and generated performance reports.',
      'Provided technical support and guidance for website-related concerns across the organization.',
    ],
  },
  {
    position: 'Form Tracker Test',
    company: 'Personal Project',
    duration: '2025',
    liveUrl: 'https://weeklyformtracker.vercel.app/',
    achievements: [
      'Built a web application for tracking and managing form tests with an organized weekly workflow.',
      'Developed with React, Tailwind CSS, and JavaScript, deployed on Vercel.',
    ],
  },
  {
    position: 'Pool Tournament System',
    company: 'Personal Project',
    duration: '2025',
    liveUrl: 'https://pooltournamentsystem.vercel.app/',
    achievements: [
      'Created a mobile-first Wednesday 8-ball tournament signup with player registration and waitlist management.',
      'Implemented admin approval, real-time updates, and notifications using React and Tailwind CSS.',
    ],
  },
]

export const contactInfo: ContactInfo = {
  email: 'johnjaymoanes25@gmail.com',
  phone: '09923811486',
  location: 'Makati City',
  github: 'https://github.com/jmoanes94',
}

export interface SocialLink {
  label: string
  href: string
  icon: 'github' | 'facebook' | 'instagram'
}

export const socialLinks: SocialLink[] = [
  { label: 'GitHub', href: contactInfo.github, icon: 'github' },
  { label: 'Facebook', href: 'https://www.facebook.com/jmoanes1', icon: 'facebook' },
  { label: 'Instagram', href: 'https://instagram.com', icon: 'instagram' },
]
