
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="w-full mt-12 py-4 px-4 md:px-8 bg-white dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-700">
      <div className="container mx-auto text-center text-sm text-slate-500 dark:text-slate-400">
        <p>&copy; {new Date().getFullYear()} VQ Tracker. Making conscious consumption simpler.</p>
      </div>
    </footer>
  );
};

export default Footer;
