
import React, { useRef } from 'react';
import useOnScreen from '../hooks/useOnScreen';

interface SectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
  className?: string;
}

const Section: React.FC<SectionProps> = ({ id, title, children, className = '' }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useOnScreen(ref, '-100px');

  return (
    <section 
      ref={ref} 
      id={id} 
      className={`py-16 md:py-24 ${className} transition-opacity duration-1000 ease-out ${isVisible ? 'opacity-100 animate-fade-in-up' : 'opacity-0'}`}
    >
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-light tracking-wide">
          {title}
        </h2>
        <div className="w-24 h-1 bg-accent mx-auto mt-4 rounded"></div>
      </div>
      {children}
    </section>
  );
};

export default Section;
   