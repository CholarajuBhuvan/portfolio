
import React from 'react';
import Section from './Section';
import { EXPERIENCES } from '../constants';
import { BriefcaseIcon, CheckCircleIcon } from './icons/Icons';

const Experience: React.FC = () => {
  return (
    <Section id="experience" title="Work Experience">
      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute left-1/2 -ml-0.5 w-1 h-full bg-secondary hidden md:block"></div>
        
        <div className="space-y-12">
          {EXPERIENCES.map((exp, index) => (
            <div key={index} className="md:grid md:grid-cols-2 md:gap-8 items-start relative">
              {/* Left Side (for odd) / Right Side (for even) */}
              <div className={`md:text-right ${index % 2 === 0 ? 'md:col-start-1' : 'md:col-start-2 md:text-left'}`}>
                {/* Timeline Dot */}
                <div className="absolute left-1/2 -ml-4 w-8 h-8 bg-accent rounded-full border-4 border-slate-950 hidden md:flex items-center justify-center">
                  <BriefcaseIcon className="w-4 h-4 text-primary" />
                </div>
              </div>

              {/* Card Content */}
              <div className={`p-6 bg-secondary rounded-lg shadow-xl ${index % 2 === 0 ? 'md:col-start-2' : 'md:col-start-1 md:row-start-1'}`}>
                <p className="text-accent font-semibold mb-1">{exp.period}</p>
                <h3 className="text-xl font-bold text-light mb-1">{exp.role}</h3>
                <h4 className="text-lg text-slate-400 mb-4">{exp.company}</h4>
                <ul className="space-y-2 text-slate-400">
                  {exp.description.map((item, i) => (
                     <li key={i} className="flex items-start">
                        <CheckCircleIcon className="w-5 h-5 text-accent mr-2 mt-1 flex-shrink-0" />
                        <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default Experience;