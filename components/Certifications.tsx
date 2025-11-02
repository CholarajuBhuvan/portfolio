import React from 'react';
import Section from './Section';
import { CERTIFICATIONS } from '../constants';
import { TrophyIcon } from './icons/Icons';

const Certifications: React.FC = () => {
  return (
    <Section id="certifications" title="Certifications">
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTIFICATIONS.map((cert) => (
            <div key={cert.title} className="bg-secondary p-6 rounded-lg shadow-lg flex items-center space-x-4 hover:shadow-accent/20 transition-shadow duration-300">
              <div className="flex-shrink-0">
                <TrophyIcon className="w-8 h-8 text-accent" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-light">{cert.title}</h3>
                <p className="text-slate-400">{cert.issuer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default Certifications;
