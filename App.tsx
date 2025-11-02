import React, { useState, useRef, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Certifications from './components/Certifications';
import Education from './components/Education';
import LeetCode from './components/LeetCode';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('home');

  const sectionRefs = {
    home: useRef<HTMLDivElement>(null),
    about: useRef<HTMLDivElement>(null),
    education: useRef<HTMLDivElement>(null),
    experience: useRef<HTMLDivElement>(null),
    skills: useRef<HTMLDivElement>(null),
    projects: useRef<HTMLDivElement>(null),
    leetcode: useRef<HTMLDivElement>(null),
    certifications: useRef<HTMLDivElement>(null),
    contact: useRef<HTMLDivElement>(null),
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-30% 0px -70% 0px' }
    );

    Object.values(sectionRefs).forEach((ref) => {
      if (ref.current) {
        observer.observe(ref.current);
      }
    });

    return () => {
      Object.values(sectionRefs).forEach((ref) => {
        if (ref.current) {
          observer.unobserve(ref.current);
        }
      });
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="flex flex-col min-h-screen">
      <Header activeSection={activeSection} />
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8">
        <div id="home" ref={sectionRefs.home}>
          <Hero />
        </div>
        <div id="about" ref={sectionRefs.about}>
          <About />
        </div>
        <div id="education" ref={sectionRefs.education}>
          <Education />
        </div>
        <div id="experience" ref={sectionRefs.experience}>
          <Experience />
        </div>
        <div id="skills" ref={sectionRefs.skills}>
          <Skills />
        </div>
        <div id="projects" ref={sectionRefs.projects}>
          <Projects />
        </div>
        <div id="leetcode" ref={sectionRefs.leetcode}>
          <LeetCode />
        </div>
        <div id="certifications" ref={sectionRefs.certifications}>
          <Certifications />
        </div>
        <div id="contact" ref={sectionRefs.contact}>
          <Contact />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;