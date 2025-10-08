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
      <div className="bg-gray-50 py-20 pb-0">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-6xl font-bold text-gray-900 mb-6">
            We Build
          </h1>
          <h1 className="text-6xl font-bold text-purple-600 mb-8">
            Productive <span className="text-gray-900">Apps</span>
          </h1>
          <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
            At HERO.IO, we craft innovative apps designed to make everyday life simpler, smarter, and more exciting.
            Our goal is to turn your ideas into digital experiences that truly make an impact.
          </p>
          <div className="flex justify-center gap-4 mb-16">
            <button className="flex items-center gap-2 bg-white border border-gray-300 px-6 py-3 rounded-lg hover:shadow-md transition-shadow">
              <img src={googlePlay} alt="Google Play" className="w-6 h-6" />
              <span className="font-medium">Google Play</span>
            </button>
            <button className="flex items-center gap-2 bg-white border border-gray-300 px-6 py-3 rounded-lg hover:shadow-md transition-shadow">
              <img src={appStore} alt="App Store" className="w-6 h-6" />
              <span className="font-medium">App Store</span>
            </button>
          </div>
          <div className="max-w-md mx-auto">
            <img src={hero} alt="Hero" className="w-full h-auto" />
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-purple-600 py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-16">Trusted By Millions, Built For You</h2>
          <div className="grid grid-cols-3 gap-8">
            <div className="text-white">
              <div className="text-sm text-purple-200 mb-2">Total Downloads</div>
              <div className="text-5xl font-bold mb-2">29.6M</div>
              <div className="text-sm text-purple-200">21% More Than Last Month</div>
            </div>
            <div className="text-white">
              <div className="text-sm text-purple-200 mb-2">Total Reviews</div>
              <div className="text-5xl font-bold mb-2">906K</div>
              <div className="text-sm text-purple-200">46% More Than Last Month</div>
            </div>
            <div className="text-white">
              <div className="text-sm text-purple-200 mb-2">Active Apps</div>
              <div className="text-5xl font-bold mb-2">132+</div>
              <div className="text-sm text-purple-200">31 More Will Launch</div>
            </div>
          </div>
        </div>
      </div>

      {/* Trending Apps Section */}
      <div className="bg-white py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Trending Apps</h2>
            <p className="text-gray-600">Explore All Trending Apps on the Market developed by us</p>
          </div>
          <div className="grid grid-cols-4 gap-6">
            {topApps.map(app => (
              <AppCard key={app.id} app={app} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link 
              to="/apps" 
              className="bg-purple-600 hover:bg-purple-700 text-white font-medium py-3 px-8 rounded-lg transition-colors"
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