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
    <div className="bg-gray-50 min-h-screen">
      <Toaster position="top-right" />
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">My Installation</h1>
          <p className="text-xl text-gray-600">Here are the apps you have installed</p>
        </div>

        {installedApps.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {installedApps.map(app => (
              <div key={app.id} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <Link to={`/apps/${app.id}`} className="block">
                  <div className="text-center">
                    <img 
                      src={app.image} 
                      alt={app.title} 
                      className="w-20 h-20 rounded-2xl mx-auto mb-4 object-cover"
                    />
                    <h3 className="font-bold text-lg text-gray-900 mb-2">{app.title}</h3>
                    <p className="text-gray-500 text-sm mb-4">{app.companyName}</p>
                    <div className="flex justify-between items-center mb-4">
                      <div className="flex items-center gap-1">
                        <span className="text-yellow-400 text-lg">★</span>
                        <span className="font-semibold text-gray-900">{app.ratingAvg}</span>
                      </div>
                      <span className="text-gray-600 font-medium">{formatDownloads(app.downloads)}</span>
                    </div>
                  </div>
                </Link>
                <button
                  onClick={() => handleUninstall(app.id, app.title)}
                  className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-3 rounded-lg transition-colors"
                >
                  Uninstall
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-6xl mb-8">📱</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">You have not installed any apps yet.</h3>
            <Link 
              to="/apps" 
              className="bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-8 rounded-lg transition-colors inline-block"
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