import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { apps } from '../data/apps';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import toast, { Toaster } from 'react-hot-toast';
import downloadsIcon from '../assets/icon-downloads.png';
import ratingsIcon from '../assets/icon-ratings.png';
import reviewIcon from '../assets/icon-review.png';
import appNotFoundIcon from '../assets/App-Error.png';

const AppDetails = () => {
  const { id } = useParams();
  const [app, setApp] = useState(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isInstalling, setIsInstalling] = useState(false);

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
      setIsInstalling(true);
      setTimeout(() => {
        localStorage.setItem('installedApps', JSON.stringify([...installedApps, app.id]));
        setIsInstalled(true);
        setIsInstalling(false);
        toast.success(`${app.title} installed successfully!`);
      }, 2000);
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
      <div className="bg-gray-50 min-h-screen">
        <div className="max-w-4xl mx-auto px-6 py-20">
          <div className="text-center">
            <div className="mb-8">
              <img 
                src={appNotFoundIcon} 
                alt="App Not Found" 
                className="w-64 h-64 mx-auto mb-6 object-contain"
              />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">App Not Found</h1>
            <p className="text-gray-600 mb-8 text-lg">The app you're looking for doesn't exist or has been removed.</p>
            <Link 
              to="/apps" 
              className="bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-8 rounded-lg transition-colors"
            >
              Browse All Apps
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <Toaster position="top-right" />
      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* App Info Section */}
        <div className="flex flex-col lg:flex-row gap-8 mb-12">
          {/* App Image */}
          <div className="flex-shrink-0">
            <img 
              src={app.image} 
              alt={app.title} 
              className="w-32 h-32 rounded-2xl object-cover mx-auto lg:mx-0"
            />
          </div>
          
          {/* App Details */}
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{app.title}</h1>
            <p className="mb-6">
              <span className="text-gray-400 font-normal">Developed by </span>
              <span className="text-purple-600 font-medium">{app.companyName}</span>
            </p>
            
            {/* Stats Grid - Vertical Layout */}
            <div className="flex gap-12 mb-8">
              <div className="text-center">
                <img src={ratingsIcon} alt="Rating" className="w-8 h-8 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900 mb-1">{app.ratingAvg}</div>
                <div className="text-sm text-gray-500">Rating</div>
              </div>
              <div className="text-center">
                <img src={downloadsIcon} alt="Downloads" className="w-8 h-8 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900 mb-1">{formatDownloads(app.downloads)}</div>
                <div className="text-sm text-gray-500">Downloads</div>
              </div>
              <div className="text-center">
                <img src={reviewIcon} alt="Reviews" className="w-8 h-8 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900 mb-1">{app.reviews.toLocaleString()}</div>
                <div className="text-sm text-gray-500">Reviews</div>
              </div>
            </div>
            
            <button
              onClick={handleInstall}
              disabled={isInstalled || isInstalling}
              className={`px-8 py-3 rounded-lg font-semibold transition-all duration-200 ${
                isInstalled 
                  ? 'bg-gray-200 text-gray-600 cursor-not-allowed' 
                  : isInstalling
                  ? 'bg-green-400 text-white cursor-not-allowed'
                  : 'bg-green-500 hover:bg-green-600 text-white'
              }`}
            >
              {isInstalling ? (
                <div className="flex items-center gap-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  Installing...
                </div>
              ) : isInstalled ? (
                'Installed'
              ) : (
                `Install • ${app.size}MB`
              )}
            </button>
          </div>
        </div>

        {/* Reviews Chart */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">App Review Chart</h2>
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <ResponsiveContainer width="100%" height={400}>
              <BarChart 
                data={app.ratings} 
                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis 
                  dataKey="name" 
                  fontSize={12} 
                  axisLine={false} 
                  tickLine={false}
                  tick={{ fill: '#666' }}
                />
                <YAxis 
                  fontSize={12} 
                  axisLine={false} 
                  tickLine={false}
                  tick={{ fill: '#666' }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px'
                  }}
                />
                <Bar 
                  dataKey="count" 
                  fill="#8b5cf6"
                  radius={[4, 4, 0, 0]}
                  maxBarSize={60}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Description */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">App Description</h2>
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <p className="text-gray-700 leading-relaxed">{app.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppDetails;