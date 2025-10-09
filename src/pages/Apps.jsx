import React, { useState, useEffect } from 'react';
import { apps } from '../data/apps';
import AppCard from '../components/AppCard';
import Loader from '../components/Loader';

const Apps = () => {
  const [allApps, setAllApps] = useState([]);
  const [filteredApps, setFilteredApps] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setAllApps(apps);
    setFilteredApps(apps);
  }, []);

  const applyFiltersAndSort = (query, sort, appsList = allApps) => {
    let filtered = appsList.filter(app =>
      app.title.toLowerCase().includes(query.toLowerCase())
    );
    
    if (sort === 'high-low') {
      filtered.sort((a, b) => b.downloads - a.downloads); // High to Low downloads
    } else if (sort === 'low-high') {
      filtered.sort((a, b) => a.downloads - b.downloads); // Low to High downloads
    }
    
    return filtered;
  };

  const handleSearch = async (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    setLoading(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 300));
      const filtered = applyFiltersAndSort(query, sortOrder);
      setFilteredApps(filtered);
    } finally {
      setLoading(false);
    }
  };

  const handleSort = async (e) => {
    const order = e.target.value;
    setSortOrder(order);
    setLoading(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 300));
      const filtered = applyFiltersAndSort(searchQuery, order);
      setFilteredApps(filtered);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">All Apps</h1>
          <p className="text-lg md:text-xl text-gray-600">Browse our collection of apps</p>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col lg:flex-row justify-between items-center mb-8 md:mb-12 gap-4">
          <div className="text-base md:text-lg text-gray-700 order-2 lg:order-1">
            Total Apps: <span className="font-bold text-purple-600">{filteredApps.length}</span>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto order-1 lg:order-2">
            <select 
              onChange={handleSort} 
              value={sortOrder} 
              className="border-2 border-gray-300 rounded-xl px-4 py-3 text-base md:text-lg focus:border-purple-600 focus:outline-none w-full sm:w-auto"
            >
              <option value="">Sort by Downloads</option>
              <option value="high-low">High to Low</option>
              <option value="low-high">Low to High</option>
            </select>
            <input
              type="text"
              placeholder="Search by title..."
              value={searchQuery}
              onChange={handleSearch}
              className="border-2 border-gray-300 rounded-xl px-4 md:px-6 py-3 text-base md:text-lg w-full sm:w-80 focus:border-purple-600 focus:outline-none"
            />
          </div>
        </div>

        {/* Apps Grid */}
        {loading ? (
          <div className="flex justify-center py-12 md:py-20">
            <Loader />
          </div>
        ) : filteredApps.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
            {filteredApps.map(app => (
              <AppCard key={app.id} app={app} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 md:py-20">
            <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">No App Found</h3>
            <p className="text-gray-600">Try adjusting your search terms.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Apps;