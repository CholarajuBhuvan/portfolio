import React from 'react';
import type { Project, Experience, SkillCategory, Certification, Education } from './types';
import { CodeIcon, DatabaseIcon, CloudIcon, PenToolIcon, GitBranchIcon, ExternalLinkIcon, GithubIcon, TrophyIcon } from './components/icons/Icons';

export const NAV_LINKS = [
  { name: 'About', href: '#about' },
  { name: 'Education', href: '#education' },
  { name: 'Experience', href: '#experience' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'LeetCode', href: '#leetcode' },
  { name: 'Certifications', href: '#certifications' },
  { name: 'Contact', href: '#contact' },
];

export const SOCIAL_LINKS = {
    github: 'https://github.com/CholarajuBhuvan',
    linkedin: 'https://www.linkedin.com/in/cholarajubhuvan/',
    leetcode: 'https://leetcode.com/u/cholarajubhuvan/',
    email: 'cholarajubhuvan99@gmail.com'
};

export const EDUCATION: Education[] = [
    {
        institution: 'Cambridge Institute Of Technology',
        degree: 'B.E - Information Science and Engineering',
        period: '2022 - 2026',
        details: 'CGPA: 8.4'
    },
    {
        institution: 'Reva Independent PU College',
        degree: 'PUC - PCMC',
        period: '2020 - 2022',
        details: 'Percentage: 90%'
    },
    {
        institution: 'Bishop Sergeant Central School',
        degree: 'ICSE',
        period: '2019 - 2020',
        details: 'Percentage: 80%'
    }
];

export const EXPERIENCES: Experience[] = [
  {
    role: 'Intern - Java Application Developer',
    company: 'Sasken Technologies',
    period: 'May 2025 - July 2025',
    description: [
      'Applied and implemented advanced data structures and algorithms in real-world scenarios.',
      'Contributed to the "Skillsync" project, adhering to various coding methodologies.',
      'Developed key features including user authentication, search functionality, and a performance tracking system.',
      'Managed database interactions and built a responsive front-end using HTML, CSS, Java, and Java Spring Boot.',
    ],
  },
  {
    role: 'Associate',
    company: 'DMart',
    period: 'August 2022 - February 2025',
    description: [
      'Honed communication, teamwork, and inventory management skills in a fast-paced retail environment.',
      'Managed store-level operations and provided excellent customer service.',
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Languages & Frameworks',
    skills: [
      { name: 'Java', icon: <CodeIcon /> },
      { name: 'JavaScript', icon: <CodeIcon /> },
      { name: 'Python', icon: <CodeIcon /> },
      { name: 'React', icon: <CodeIcon /> },
      { name: 'Java Springboot', icon: <CodeIcon /> },
      { name: 'SQL', icon: <CodeIcon /> },
      { name: 'HTML & CSS', icon: <CodeIcon /> },
    ],
  },
  {
    title: 'Databases & Concepts',
    skills: [
      { name: 'MySQL', icon: <DatabaseIcon /> },
      { name: 'MongoDB', icon: <DatabaseIcon /> },
      { name: 'Data Structures', icon: <GitBranchIcon /> },
      { name: 'Algorithms', icon: <GitBranchIcon /> },
      { name: 'OOPS', icon: <PenToolIcon /> },
      { name: 'DBMS', icon: <DatabaseIcon /> },
    ],
  },
   {
    title: 'Developer Tools & Knowlege',
    skills: [
      { name: 'Git & GitHub', icon: <GitBranchIcon /> },
      { name: 'Operating Systems', icon: <PenToolIcon /> },
      { name: 'Computer Networks', icon: <CloudIcon /> },
      { name: 'AI Development', icon: <CodeIcon /> },
      { name: 'Software Engineering', icon: <PenToolIcon /> },
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    title: 'Generative AI for Adaptive Route Optimization',
    description: 'Developed a Generative AI model to dynamically optimize travel routes based on real-time traffic, weather, and user preferences. Implemented adaptive learning algorithms to continuously refine suggestions.',
    tags: ['Python', 'React UI', 'Generative AI'],
    imageUrl: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&w=600&q=80',
    liveUrl: '#',
    codeUrl: '#',
  },
  {
    title: 'Ecommerce Ecosystem Software',
    description: 'A full-stack ecommerce application with dynamic inventory management. Features include admin/associate logins, picker/packer/delivery agent modules, real-time calculations, and checkout.',
    tags: ['HTML', 'CSS', 'JavaScript', 'MongoDB'],
    imageUrl: 'https://images.unsplash.com/photo-1522204523234-8729aa6e3d5f?auto=format&fit=crop&w=600&q=80',
    liveUrl: '#',
    codeUrl: '#',
  },
];


export const CERTIFICATIONS: Certification[] = [
    {
        title: 'Full Stack Web Development',
        issuer: 'Udemy'
    },
    {
        title: 'Java-Infosys SpringBoard',
        issuer: 'Infosys'
    },
    {
        title: 'OCI - AI Certification',
        issuer: 'Oracle University'
    }
];