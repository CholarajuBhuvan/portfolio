import React from 'react';
import Section from './Section';

const About: React.FC = () => {
  return (
    <Section id="about" title="About Me">
      <div className="grid md:grid-cols-5 gap-12 items-center">
        <div className="md:col-span-2">
          <img
            src="https://picsum.photos/seed/about/600/600"
            alt="About Cholaraju Bhuvan"
            className="rounded-lg shadow-2xl w-full"
          />
        </div>
        <div className="md:col-span-3 text-lg text-slate-400 space-y-4">
          <p>
            I am an aspiring Software Engineer with a strong foundation in Data Structures, Algorithms, and Full-Stack Development. My experience includes building scalable web applications using modern technologies like JavaScript, React, MongoDB, and Python, and I also have exposure to AI-driven technologies.
          </p>
          <p>
            I am passionate about tackling complex challenges, designing efficient systems, and continuously learning emerging technologies to drive innovation in software development. My goal is to leverage my skills to create impactful and high-quality software solutions.
          </p>
          <p>
            Currently pursuing my B.E. in Information Science and Engineering, I am eager to apply my academic knowledge and practical skills to real-world projects.
          </p>
        </div>
      </div>
    </Section>
  );
};

export default About;