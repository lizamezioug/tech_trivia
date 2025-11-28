import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-transparent border-t border-white/20 py-8 mt-12">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col items-center gap-4">
          <img 
            src="/assets/gdg_logo.png" 
            alt="GDG School Logo" 
            className="h-12 sm:h-14 w-auto object-contain"
          />
          <div className="text-center">

            <p className="text-white/60 text-xs sm:text-sm mt-2">
              © {new Date().getFullYear()} GDG School. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
