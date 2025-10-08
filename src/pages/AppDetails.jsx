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
      <div className="bg-white min-h-screen">
        <div className="container mx-auto px-4 py-20">
          <div className="text-center">
            <div className="mb-12">
              <img 
                src={appNotFoundIcon} 
                alt="App Not Found" 
                className="w-80 h-80 mx-auto mb-8 object-contain"
              />
            </div>
            <h1 className="text-5xl font-bold text-gray-900 mb-6">App Not Found</h1>
            <p className="text-gray-600 mb-10 text-xl max-w-md mx-auto">The app you're looking for doesn't exist or has been removed.</p>
            <Link 
              to="/apps" 
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-10 rounded-2xl transition-colors text-lg"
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
      <div className="container mx-auto px-4 py-8">
        {/* App Info Section */}
        <div className="flex flex-col lg:flex-row gap-8 mb-12">
          {/* App Image */}
          <div className="lg:w-1/4">
            <img 
              src={app.image} 
              alt={app.title} 
              className="w-40 h-40 rounded-3xl object-cover mx-auto lg:mx-0 shadow-lg"
            />
          </div>
          
          {/* App Details */}
          <div className="lg:w-3/4">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">{app.title}</h1>
            <p className="text-gray-600 text-lg mb-6">{app.companyName}</p>
            
            {/* Stats Row */}
            <div className="flex flex-wrap items-center gap-8 mb-8">
              <div className="flex items-center gap-3">
                <img src={ratingsIcon} alt="Rating" className="w-6 h-6" />
                <div>
                  <div className="text-2xl font-bold text-gray-900">{app.ratingAvg}</div>
                  <div className="text-sm text-gray-500">Rating</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <img src={downloadsIcon} alt="Downloads" className="w-6 h-6" />
                <div>
                  <div className="text-2xl font-bold text-gray-900">{formatDownloads(app.downloads)}</div>
                  <div className="text-sm text-gray-500">Downloads</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <img src={reviewIcon} alt="Reviews" className="w-6 h-6" />
                <div>
                  <div className="text-2xl font-bold text-gray-900">{app.reviews.toLocaleString()}</div>
                  <div className="text-sm text-gray-500">Reviews</div>
                </div>
              </div>
            </div>
            
            <button
              onClick={handleInstall}
              disabled={isInstalled || isInstalling}
              className={`px-12 py-4 rounded-2xl font-bold text-lg transition-all duration-200 flex items-center gap-3 ${
                isInstalled 
                  ? 'bg-gray-200 text-gray-600 cursor-not-allowed' 
                  : isInstalling
                  ? 'bg-blue-400 text-white cursor-not-allowed'
                  : 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl'
              }`}
            >
              {isInstalling ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  Installing...
                </>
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
          <h2 className="text-3xl font-bold text-gray-900 mb-8">App Review Chart</h2>
          <div className="bg-gray-50 rounded-3xl p-8">
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={app.ratings} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis 
                  dataKey="name" 
                  fontSize={16} 
                  axisLine={false} 
                  tickLine={false}
                  tick={{ fill: '#374151', fontWeight: 600 }}
                />
                <YAxis 
                  fontSize={16} 
                  axisLine={false} 
                  tickLine={false}
                  tick={{ fill: '#374151', fontWeight: 600 }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: 'none',
                    borderRadius: '16px',
                    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)'
                  }}
                  cursor={{ fill: 'rgba(59, 130, 246, 0.1)' }}
                />
                <Bar 
                  dataKey="count" 
                  fill="#3b82f6"
                  radius={[12, 12, 0, 0]}
                  maxBarSize={100}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Description */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-8">App Description</h2>
          <div className="bg-gray-50 rounded-3xl p-8">
            <p className="text-gray-700 leading-relaxed text-lg">{app.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppDetails;