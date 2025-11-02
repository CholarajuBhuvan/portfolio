
import React from 'react';
import Section from './Section';
import { SKILL_CATEGORIES } from '../constants';

const Skills: React.FC = () => {
  return (
    <Section id="skills" title="My Tech Stack">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {SKILL_CATEGORIES.map((category) => (
          <div key={category.title} className="bg-secondary p-6 rounded-lg shadow-lg hover:shadow-accent/20 transition-shadow duration-300">
            <h3 className="text-xl font-bold text-light mb-4 text-center">{category.title}</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {category.skills.map((skill) => (
                <div key={skill.name} className="flex flex-col items-center justify-center p-3 w-28 h-28 bg-primary rounded-lg text-center transition-transform duration-300 hover:-translate-y-1">
                   <div className="text-accent mb-2 w-8 h-8">{skill.icon}</div>
                   <span className="text-sm font-medium text-slate-400">{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Skills;