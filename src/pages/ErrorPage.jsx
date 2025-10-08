import React from 'react';
import { Link } from 'react-router-dom';
import errorImage from '../assets/error-404.png';

const ErrorPage = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4">
      <div className="text-center max-w-2xl mx-auto">
        <img 
          src={errorImage} 
          alt="Error 404" 
          className="w-96 h-96 mx-auto mb-12 object-contain"
        />
        <h1 className="text-6xl font-bold text-gray-900 mb-6">
          404
        </h1>
        <h2 className="text-3xl font-bold text-gray-700 mb-6">
          Oops! Page Not Found
        </h2>
        <p className="text-xl text-gray-600 mb-12 leading-relaxed">
          The page you are looking for does not exist. It might have been moved, deleted, or you entered the wrong URL.
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <Link 
            to="/" 
            className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-4 px-12 rounded-xl text-lg transition-colors"
          >
            Go to Home
          </Link>
          <Link 
            to="/apps" 
            className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-4 px-12 rounded-xl text-lg transition-colors"
          >
            Browse Apps
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ErrorPage;