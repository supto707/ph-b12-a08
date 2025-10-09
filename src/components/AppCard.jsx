import React from 'react';
import { Link } from 'react-router-dom';

const AppCard = ({ app }) => {
  const formatDownloads = (downloads) => {
    if (downloads >= 1000000) {
      return `${(downloads / 1000000).toFixed(1)}M`;
    } else if (downloads >= 1000) {
      return `${(downloads / 1000).toFixed(0)}K`;
    }
    return downloads.toString();
  };

  return (
    <Link to={`/apps/${app.id}`} className="block animate-slideUp">
      <div className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-all duration-300 card-hover">
        <div className="bg-gray-100 rounded-lg aspect-square mb-4 overflow-hidden">
          <img 
            src={app.image} 
            alt={app.title} 
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105" 
          />
        </div>
        <h3 className="font-semibold text-gray-900 mb-2 transition-colors duration-200 hover:text-purple-600">{app.title}</h3>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <span className="text-green-500 text-xs">▲</span>
            <span className="text-green-500 text-sm font-medium">{formatDownloads(app.downloads)}</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="text-orange-400">★</span>
            <span className="text-sm font-medium">{app.ratingAvg}</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default AppCard;