import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { apps } from '../data/apps';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import toast, { Toaster } from 'react-hot-toast';

const AppDetails = () => {
  const { id } = useParams();
  const [app, setApp] = useState(null);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    const selectedApp = apps.find(app => app.id === parseInt(id));
    setApp(selectedApp);

    if (selectedApp) {
      const installedApps = JSON.parse(localStorage.getItem('installedApps')) || [];
      setIsInstalled(installedApps.includes(parseInt(id)));
    }
  }, [id]);

  const handleInstall = () => {
    const installedApps = JSON.parse(localStorage.getItem('installedApps')) || [];
    if (!installedApps.includes(app.id)) {
      localStorage.setItem('installedApps', JSON.stringify([...installedApps, app.id]));
      setIsInstalled(true);
      toast.success(`${app.title} installed successfully!`);
    }
  };

  const formatDownloads = (downloads) => {
    if (downloads >= 1000000) {
      return `${(downloads / 1000000).toFixed(1)}M`;
    } else if (downloads >= 1000) {
      return `${(downloads / 1000).toFixed(0)}K`;
    }
    return downloads.toString();
  };

  if (!app) {
    return (
      <div className="bg-white min-h-screen">
        <div className="container mx-auto px-4 py-20">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">App Not Found</h1>
            <p className="text-gray-600 mb-8">The app you're looking for doesn't exist.</p>
            <Link 
              to="/apps" 
              className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-8 rounded-xl transition-colors"
            >
              Browse All Apps
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen">
      <Toaster position="top-right" />
      <div className="container mx-auto px-4 py-12">
        {/* App Info Section */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 mb-12 lg:mb-16">
          <div className="lg:w-1/3 flex justify-center">
            <img 
              src={app.image} 
              alt={app.title} 
              className="w-48 h-48 md:w-64 md:h-64 rounded-3xl shadow-2xl object-cover"
            />
          </div>
          <div className="lg:w-2/3 text-center lg:text-left">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">{app.title}</h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-6 md:mb-8">{app.companyName}</p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 sm:gap-8 mb-6 md:mb-8">
              <div className="flex items-center gap-2">
                <span className="text-yellow-400 text-xl md:text-2xl">★</span>
                <span className="text-xl md:text-2xl font-bold">{app.ratingAvg}</span>
              </div>
              <div className="text-base md:text-xl text-gray-600">{app.reviews.toLocaleString()} Reviews</div>
              <div className="text-base md:text-xl text-gray-600">{formatDownloads(app.downloads)} Downloads</div>
            </div>
            
            <button
              onClick={handleInstall}
              disabled={isInstalled}
              className={`px-8 md:px-12 py-3 md:py-4 rounded-xl font-bold text-lg md:text-xl transition-colors w-full sm:w-auto ${
                isInstalled 
                  ? 'bg-green-100 text-green-700 cursor-not-allowed' 
                  : 'bg-blue-600 hover:bg-blue-700 text-white'
              }`}
            >
              {isInstalled ? '✓ Installed' : 'Install'}
            </button>
          </div>
        </div>

        {/* Reviews Chart */}
        <div className="mb-12 lg:mb-16">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 md:mb-8">Reviews</h2>
          <div className="bg-gray-50 rounded-2xl p-4 md:p-8">
            <ResponsiveContainer width="100%" height={300} className="md:!h-96">
              <BarChart data={app.ratings}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" fontSize={12} />
                <YAxis fontSize={12} />
                <Tooltip />
                <Bar dataKey="count" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Description */}
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 md:mb-8">Description</h2>
          <p className="text-base md:text-lg lg:text-xl text-gray-700 leading-relaxed">{app.description}</p>
        </div>
      </div>
    </div>
  );
};

export default AppDetails;