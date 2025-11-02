import React from 'react';
import Section from './Section';
import { EDUCATION } from '../constants';
import { GraduationCapIcon } from './icons/Icons';

const Education: React.FC = () => {
  return (
    <Section id="education" title="Education">
      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute left-1/2 -ml-0.5 w-1 h-full bg-secondary hidden md:block"></div>
        
        <div className="space-y-12">
          {EDUCATION.map((edu, index) => (
            <div key={index} className="md:grid md:grid-cols-2 md:gap-8 items-start relative">
              
              <div className={`md:text-right ${index % 2 === 0 ? 'md:col-start-1' : 'md:col-start-2 md:text-left'}`}>
                {/* Timeline Dot */}
                <div className="absolute left-1/2 -ml-4 w-8 h-8 bg-accent rounded-full border-4 border-slate-950 hidden md:flex items-center justify-center">
                  <GraduationCapIcon className="w-5 h-5 text-primary" />
                </div>
              </div>

              {/* Card Content */}
              <div className={`p-6 bg-secondary rounded-lg shadow-xl ${index % 2 === 0 ? 'md:col-start-2' : 'md:col-start-1 md:row-start-1'}`}>
                <p className="text-accent font-semibold mb-1">{edu.period}</p>
                <h3 className="text-xl font-bold text-light mb-1">{edu.institution}</h3>
                <h4 className="text-lg text-slate-400 mb-2">{edu.degree}</h4>
                <p className="text-slate-400">{edu.details}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default Education;