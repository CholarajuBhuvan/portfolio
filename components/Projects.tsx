import React from 'react';
import Section from './Section';
import { PROJECTS } from '../constants';
import { ExternalLinkIcon, GithubIcon } from './icons/Icons';

const Projects: React.FC = () => {
  return (
    <Section id="projects" title="Projects">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
        {PROJECTS.map((project) => (
          <div key={project.title} className="bg-secondary rounded-lg shadow-xl overflow-hidden group">
            <div className="relative">
              <img src={project.imageUrl} alt={project.title} className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="flex space-x-4">
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="p-3 bg-accent text-primary rounded-full hover:bg-light transition-colors">
                      <ExternalLinkIcon />
                    </a>
                  )}
                  {project.codeUrl && (
                    <a href={project.codeUrl} target="_blank" rel="noopener noreferrer" className="p-3 bg-accent text-primary rounded-full hover:bg-light transition-colors">
                      <GithubIcon />
                    </a>
                  )}
                </div>
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-light mb-2">{project.title}</h3>
              <p className="text-slate-400 mb-4">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 bg-primary text-accent text-sm font-medium rounded-full">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Projects;