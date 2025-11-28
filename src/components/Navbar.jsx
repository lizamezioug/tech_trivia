import React from 'react';
import { Plus } from 'lucide-react';

const Navbar = ({ categories, selectedCategory, onCategoryChange, onAddQuestion }) => {
  return (
    <nav className="bg-transparent shadow-lg border-b border-white/20 sticky top-0 z-50 backdrop-blur-sm">
      <div className="container mx-auto px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between gap-6">
          
          {/* Logo GDG School - Left (IMAGE) */}
          <div className="flex-shrink-0">
            <img 
              src="/assets/gdg_school_logo.png" 
              alt="GDG School Logo" 
              className="h-12 sm:h-14 lg:h-16 w-auto object-contain"
            />
          </div>

          {/* Categories - Center */}
          <div className="flex-1 flex justify-center overflow-x-auto scrollbar-hide">
            <div className="flex gap-2 sm:gap-3 px-2">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => onCategoryChange(category)}
                  className={`px-4 sm:px-6 py-2 sm:py-2.5 font-bold whitespace-nowrap transition-all duration-300 relative group ${
                    selectedCategory === category
                      ? 'text-[#D4AF37]'
                      : 'text-white hover:text-[#D4AF37]'
                  }`}
                >
                  {category}
                  
                  {/* Underline animation */}
                  <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-[#D4AF37] transform transition-all duration-300 ${
                    selectedCategory === category
                      ? 'scale-x-100'
                      : 'scale-x-0 group-hover:scale-x-100'
                  }`}></span>
                </button>
              ))}
            </div>
          </div>

          {/* Add Question Button - Right */}
          <div className="flex-shrink-0">

          </div>
        </div>
      </div>

      <style >{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </nav>
  );
};


export default Navbar;
