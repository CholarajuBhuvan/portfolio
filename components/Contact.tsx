import React from 'react';
import Section from './Section';
import { SOCIAL_LINKS } from '../constants';
import { GithubIcon, LinkedinIcon } from './icons/Icons';

const Contact: React.FC = () => {
  return (
    <Section id="contact" title="Get In Touch">
      <div className="text-center max-w-2xl mx-auto">
        <p className="text-lg text-slate-400 mb-8">
          I'm currently open to new opportunities and collaborations. Whether you have a question or just want to say hi, my inbox is always open. I'll get back to you as soon as possible!
        </p>
        <a 
          href={`mailto:${SOCIAL_LINKS.email}`}
          className="inline-block bg-accent text-primary font-bold py-3 px-8 rounded-lg text-lg hover:bg-violet-300 transition-all duration-300 transform hover:scale-105 shadow-lg"
        >
          Say Hello
        </a>
        <div className="flex justify-center space-x-6 mt-12">
          <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-accent transition-transform duration-300 hover:scale-125">
            <GithubIcon />
          </a>
          <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-accent transition-transform duration-300 hover:scale-125">
            <LinkedinIcon />
          </a>
        </div>
      </div>
    </Section>
  );
};

export default Contact;