import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-start">
          <div>
            <Link to="/" className="flex items-center space-x-2 mb-8">
              <img src={logo} alt="Logo" className="w-8 h-8" />
              <span className="text-xl font-bold">HERO.IO</span>
            </Link>
          </div>
          
          <div>
            <h3 className="font-medium mb-4">Social Links</h3>
            <div className="flex gap-3">
              <div className="w-8 h-8 bg-gray-700 rounded-full"></div>
              <div className="w-8 h-8 bg-gray-700 rounded-full"></div>
              <div className="w-8 h-8 bg-gray-700 rounded-full"></div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-400">Copyright © 2025 - All right reserved</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;