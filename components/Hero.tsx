import React from 'react';
import { GithubIcon, LinkedinIcon, MailIcon } from './icons/Icons';
import { SOCIAL_LINKS } from '../constants';

const Hero: React.FC = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute w-72 h-72 bg-violet-500 rounded-full mix-blend-soft-light filter blur-2xl opacity-70 animate-blob -top-4 -left-4"></div>
      <div className="absolute w-72 h-72 bg-fuchsia-500 rounded-full mix-blend-soft-light filter blur-2xl opacity-70 animate-blob animation-delay-2000 -bottom-4 -right-4"></div>
      <div className="absolute w-60 h-60 bg-cyan-500 rounded-full mix-blend-soft-light filter blur-2xl opacity-70 animate-blob animation-delay-4000 bottom-20 left-20"></div>

      <div className="text-center z-10 p-4">
        <img
          src="https://api.dicebear.com/8.x/adventurer/svg?seed=CholarajuBhuvan"
          alt="Cholaraju Bhuvan"
          className="w-40 h-40 rounded-full mx-auto mb-6 border-4 border-accent shadow-lg bg-secondary"
        />
        <h1 className="text-4xl md:text-6xl font-extrabold text-light mb-2 animate-gradient-text bg-gradient-to-r from-violet-400 via-fuchsia-500 to-pink-500 bg-clip-text text-transparent">
          Hi, I'm Cholaraju Bhuvan
        </h1>
        <p className="text-xl md:text-2xl text-accent font-semibold mb-6">
          Aspiring Software Engineer
        </p>
        <p className="max-w-2xl mx-auto text-slate-400 mb-8 text-lg">
           I build scalable web applications using JavaScript, React, MongoDB, and Python, and I am passionate about solving complex problems and creating efficient systems.
        </p>
        <div className="flex justify-center space-x-6">
          <a href={SOCIAL_LINKS.github} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-accent transition-transform duration-300 hover:scale-125">
            <GithubIcon />
          </a>
          <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-accent transition-transform duration-300 hover:scale-125">
            <LinkedinIcon />
          </a>
          <a href={`mailto:${SOCIAL_LINKS.email}`} className="text-slate-400 hover:text-accent transition-transform duration-300 hover:scale-125">
            <MailIcon />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;