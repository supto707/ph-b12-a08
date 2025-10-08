import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import logo from '../assets/logo.png';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white py-4">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-2">
            <img src={logo} alt="Logo" className="w-8 h-8" />
            <span className="text-xl font-bold text-gray-900">HERO.IO</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <NavLink 
              to="/" 
              className={({ isActive }) => 
                isActive ? 'text-purple-600 font-medium border-b-2 border-purple-600 pb-1' : 'text-gray-600 hover:text-purple-600'
              }
            >
              Home
            </NavLink>
            <NavLink 
              to="/apps" 
              className={({ isActive }) => 
                isActive ? 'text-purple-600 font-medium border-b-2 border-purple-600 pb-1' : 'text-gray-600 hover:text-purple-600'
              }
            >
              Apps
            </NavLink>
            <NavLink 
              to="/installation" 
              className={({ isActive }) => 
                isActive ? 'text-purple-600 font-medium border-b-2 border-purple-600 pb-1' : 'text-gray-600 hover:text-purple-600'
              }
            >
              Installation
            </NavLink>
          </nav>
          
          <div className="flex items-center gap-4">
            <a 
              href="https://github.com/supto707" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hidden sm:flex bg-purple-600 text-white px-4 md:px-6 py-2 rounded-lg font-medium hover:bg-purple-700 transition-colors items-center gap-2"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 0C4.477 0 0 4.477 0 10c0 4.418 2.865 8.166 6.839 9.49.5.092.682-.217.682-.482 0-.237-.009-.868-.014-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.031-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0110 5.454c.828 0 1.656.122 2.422.362 1.91-1.296 2.75-1.026 2.75-1.026.546 1.378.203 2.397.1 2.65.64.7 1.03 1.595 1.03 2.688 0 3.848-2.338 4.695-4.566 4.942.359.308.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.001 10.001 0 0020 10c0-5.523-4.477-10-10-10z" clipRule="evenodd" />
              </svg>
              <span className="hidden md:inline">Contribute</span>
            </a>
            
            {/* Mobile menu button */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-gray-200 pt-4">
            <div className="flex flex-col space-y-4">
              <NavLink 
                to="/" 
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) => 
                  isActive ? 'text-purple-600 font-medium' : 'text-gray-600'
                }
              >
                Home
              </NavLink>
              <NavLink 
                to="/apps" 
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) => 
                  isActive ? 'text-purple-600 font-medium' : 'text-gray-600'
                }
              >
                Apps
              </NavLink>
              <NavLink 
                to="/installation" 
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) => 
                  isActive ? 'text-purple-600 font-medium' : 'text-gray-600'
                }
              >
                Installation
              </NavLink>
              <a 
                href="https://github.com/supto707" 
                target="_blank" 
                rel="noopener noreferrer"
                className="sm:hidden text-purple-600 font-medium"
              >
                Contribute
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;