import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { apps } from '../data/apps';
import toast, { Toaster } from 'react-hot-toast';

const Installation = () => {
  const [installedApps, setInstalledApps] = useState([]);

  useEffect(() => {
    const installedAppIds = JSON.parse(localStorage.getItem('installedApps')) || [];
    const installed = apps.filter(app => installedAppIds.includes(app.id));
    setInstalledApps(installed);
  }, []);

  const handleUninstall = (appId, appTitle) => {
    const installedAppIds = JSON.parse(localStorage.getItem('installedApps')) || [];
    const updatedInstalledAppIds = installedAppIds.filter(id => id !== appId);
    localStorage.setItem('installedApps', JSON.stringify(updatedInstalledAppIds));
    const updatedInstalledApps = installedApps.filter(app => app.id !== appId);
    setInstalledApps(updatedInstalledApps);
    toast.success(`${appTitle} uninstalled successfully!`);
  };

  const formatDownloads = (downloads) => {
    if (downloads >= 1000000) {
      return `${(downloads / 1000000).toFixed(1)}M`;
    } else if (downloads >= 1000) {
      return `${(downloads / 1000).toFixed(0)}K`;
    }
    return downloads.toString();
  };

  return (
    <div className="bg-white min-h-screen">
      <Toaster position="top-right" />
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">My Installation</h1>
          <p className="text-lg md:text-xl text-gray-600">Here are the apps you have installed</p>
        </div>

        {installedApps.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
            {installedApps.map(app => (
              <div key={app.id} className="bg-white rounded-2xl shadow-lg p-4 md:p-6 relative">
                <Link to={`/apps/${app.id}`} className="block">
                  <div className="text-center">
                    <img 
                      src={app.image} 
                      alt={app.title} 
                      className="w-16 h-16 md:w-20 md:h-20 rounded-2xl mx-auto mb-3 md:mb-4 object-cover"
                    />
                    <h3 className="font-bold text-base md:text-lg text-gray-900 mb-1">{app.title}</h3>
                    <p className="text-gray-500 text-xs md:text-sm mb-3">{app.companyName}</p>
                    <div className="flex justify-between items-center mb-3 md:mb-4">
                      <div className="flex items-center space-x-1">
                        <span className="text-yellow-400 text-base md:text-lg">★</span>
                        <span className="font-semibold text-gray-900 text-sm md:text-base">{app.ratingAvg}</span>
                      </div>
                      <span className="text-gray-600 font-medium text-sm md:text-base">{formatDownloads(app.downloads)}</span>
                    </div>
                  </div>
                </Link>
                <button
                  onClick={() => handleUninstall(app.id, app.title)}
                  className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-2 md:py-3 rounded-xl transition-colors text-sm md:text-base"
                >
                  Uninstall
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 md:py-20">
            <div className="text-4xl md:text-6xl mb-6 md:mb-8">📱</div>
            <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">You have not installed any apps yet.</h3>
            <Link 
              to="/apps" 
              className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 md:py-4 px-8 md:px-12 rounded-xl text-base md:text-lg transition-colors inline-block"
            >
              Browse Apps
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Installation;