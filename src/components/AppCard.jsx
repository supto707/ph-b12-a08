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
    <Link to={`/apps/${app.id}`} className="block">
      <div className="bg-gray-200 rounded-lg aspect-square mb-4 overflow-hidden">
        <img src={app.image} alt={app.title} className="w-full h-full object-cover" />
      </div>
      <h3 className="font-medium text-gray-900 mb-1">{app.title}</h3>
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
    </Link>
  );
};

export default AppCard;