import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary py-6">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-slate-400">
        <p>&copy; {currentYear} Cholaraju Bhuvan. All Rights Reserved.</p>
        <p className="text-sm mt-1">Designed & Built with ❤️ using React & Tailwind CSS.</p>
      </div>
    </footer>
  );
};

export default Footer;
