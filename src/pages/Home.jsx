import React from 'react';
import { Link } from 'react-router-dom';
import { apps } from '../data/apps';
import AppCard from '../components/AppCard';
import hero from '../assets/hero.png';
import googlePlay from '../assets/google-play.png';
import appStore from '../assets/app-store.png';

const Home = () => {
  const topApps = apps.slice(0, 8);

  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gray-50 py-10 md:py-20 -mb-9 md:-mb-19 lg:-mb-19">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 md:mb-6">
            We Build
          </h1>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-purple-600 mb-6 md:mb-8">
            Productive <span className="text-gray-900">Apps</span>
          </h1>
          <p className="text-base md:text-lg text-gray-600 mb-8 md:mb-12 max-w-2xl mx-auto px-4">
            At HERO.IO, we craft innovative apps designed to make everyday life simpler, smarter, and more exciting.
            Our goal is to turn your ideas into digital experiences that truly make an impact.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-6 px-4">
            <a 
              href="https://play.google.com/store" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-white border border-gray-300 px-4 md:px-6 py-3 rounded-lg hover:shadow-md transition-shadow"
            >
              <img src={googlePlay} alt="Google Play" className="w-6 h-6" />
              <span className="font-medium">Google Play</span>
            </a>
            <a 
              href="https://www.apple.com/app-store/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-white border border-gray-300 px-4 md:px-6 py-3 rounded-lg hover:shadow-md transition-shadow"
            >
              <img src={appStore} alt="App Store" className="w-6 h-6" />
              <span className="font-medium">App Store</span>
            </a>
          </div>
          <div className="max-w-sm md:max-w-lg lg:max-w-xl mx-auto px-4 -mb-1">
            <img src={hero} alt="Hero" className="w-full h-auto block" />
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-purple-600 py-12 md:py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-8 md:mb-16 px-4">Trusted By Millions, Built For You</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <div className="text-white">
              <div className="text-sm text-purple-200 mb-2">Total Downloads</div>
              <div className="text-3xl md:text-4xl lg:text-5xl font-bold mb-2">29.6M</div>
              <div className="text-sm text-purple-200">21% More Than Last Month</div>
            </div>
            <div className="text-white">
              <div className="text-sm text-purple-200 mb-2">Total Reviews</div>
              <div className="text-3xl md:text-4xl lg:text-5xl font-bold mb-2">906K</div>
              <div className="text-sm text-purple-200">46% More Than Last Month</div>
            </div>
            <div className="text-white">
              <div className="text-sm text-purple-200 mb-2">Active Apps</div>
              <div className="text-3xl md:text-4xl lg:text-5xl font-bold mb-2">132+</div>
              <div className="text-sm text-purple-200">31 More Will Launch</div>
            </div>
          </div>
        </div>
      </div>

      {/* Trending Apps Section */}
      <div className="bg-gray-50 py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8 md:mb-16">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Trending Apps</h2>
            <p className="text-gray-600 px-4">Explore All Trending Apps on the Market developed by us</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {topApps.map(app => (
              <AppCard key={app.id} app={app} />
            ))}
          </div>
          <div className="text-center mt-8 md:mt-12">
            <Link 
              to="/apps" 
              className="bg-purple-600 hover:bg-purple-700 text-white font-medium py-3 px-6 md:px-8 rounded-lg transition-colors inline-block"
            >
              Show All
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;