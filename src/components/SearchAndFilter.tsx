'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, X, Gauge, Zap, Settings, Shield, Wrench, Circle } from 'lucide-react';
import { PartCategory, partCategories, getPartsByCategory } from '@/data/f1CarParts';

interface SearchAndFilterProps {
  onSearch: (query: string) => void;
  onCategoryFilter: (category: PartCategory | null) => void;
  selectedCategory: PartCategory | null;
  searchQuery: string;
}

const categoryIcons: Record<PartCategory, React.ComponentType<{ size?: number }>> = {
  'Aerodynamics': Gauge,
  'Engine': Zap,
  'Chassis': Settings,
  'Safety': Shield,
  'Electronics': Wrench,
  'Tires': Circle,
};

const categoryColors: Record<PartCategory, string> = {
  'Aerodynamics': 'from-blue-500 to-cyan-500',
  'Engine': 'from-red-500 to-orange-500',
  'Chassis': 'from-gray-500 to-slate-500',
  'Safety': 'from-green-500 to-emerald-500',
  'Electronics': 'from-purple-500 to-violet-500',
  'Tires': 'from-yellow-500 to-amber-500',
};

export const SearchAndFilter: React.FC<SearchAndFilterProps> = ({
  onSearch,
  onCategoryFilter,
  selectedCategory,
  searchQuery,
}) => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [localSearchQuery, setLocalSearchQuery] = useState(searchQuery);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setLocalSearchQuery(query);
    onSearch(query);
  };

  const handleCategorySelect = (category: PartCategory) => {
    if (selectedCategory === category) {
      onCategoryFilter(null);
    } else {
      onCategoryFilter(category);
    }
  };

  const clearAll = () => {
    setLocalSearchQuery('');
    onSearch('');
    onCategoryFilter(null);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 rounded-xl p-4 lg:p-6 shadow-2xl border border-red-500/20 mb-6 lg:mb-8"
    >
      <div className="flex flex-col lg:flex-row gap-3 lg:gap-4 items-stretch lg:items-center">
        {/* Search Input */}
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search F1 parts (e.g., 'wing', 'engine', 'safety')..."
            value={localSearchQuery}
            onChange={handleSearchChange}
            className="w-full pl-12 pr-10 py-2.5 bg-gray-800/50 border border-gray-600/50 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-red-500/50 focus:ring-2 focus:ring-red-500/20 transition-all text-sm"
          />
          {localSearchQuery && (
            <button
              onClick={() => {
                setLocalSearchQuery('');
                onSearch('');
              }}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
            >
              <X size={16} />
            </button>
          )}
        </div>

        {/* Filter Toggle */}
        <button
          onClick={() => setIsFilterOpen(!isFilterOpen)}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border transition-all whitespace-nowrap ${
            selectedCategory || isFilterOpen
              ? 'bg-red-600 border-red-500 text-white'
              : 'bg-gray-800/50 border-gray-600/50 text-gray-300 hover:border-red-500/50'
          }`}
        >
          <Filter size={20} />
          <span>Categories</span>
          {selectedCategory && (
            <span className="bg-white/20 px-2 py-1 rounded-full text-xs">1</span>
          )}
        </button>

        {/* Clear All */}
        {(selectedCategory || localSearchQuery) && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={clearAll}
            className="flex items-center gap-2 px-4 py-3 bg-gray-700/50 hover:bg-gray-600/50 border border-gray-600/50 rounded-lg text-gray-300 hover:text-white transition-all"
          >
            <X size={16} />
            <span>Clear All</span>
          </motion.button>
        )}
      </div>

      {/* Category Filters */}
      {isFilterOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="mt-6 pt-6 border-t border-gray-700/50"
        >
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {partCategories.map((category) => {
              const IconComponent = categoryIcons[category];
              const isSelected = selectedCategory === category;
              const partCount = getPartsByCategory(category).length;

              return (
                <motion.button
                  key={category}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleCategorySelect(category)}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    isSelected
                      ? `bg-gradient-to-br ${categoryColors[category]} border-white/50 text-white shadow-lg`
                      : 'bg-gray-800/30 border-gray-600/30 text-gray-300 hover:border-gray-500/50 hover:bg-gray-700/30'
                  }`}
                >
                  <div className="flex flex-col items-center gap-2">
                    <IconComponent size={24} />
                    <div className="text-sm font-medium">{category}</div>
                    <div className="text-xs opacity-75">
                      {partCount} part{partCount !== 1 ? 's' : ''}
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </motion.div>
      )}

      {/* Active Filters Display */}
      {(selectedCategory || localSearchQuery) && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-4 flex flex-wrap gap-2"
        >
          <span className="text-sm text-gray-400">Active filters:</span>
          {localSearchQuery && (
            <span className="bg-blue-600/20 border border-blue-500/30 text-blue-300 px-3 py-1 rounded-full text-sm flex items-center gap-2">
              Search: &quot;{localSearchQuery}&quot;
              <button
                onClick={() => {
                  setLocalSearchQuery('');
                  onSearch('');
                }}
                className="hover:text-white"
              >
                <X size={12} />
              </button>
            </span>
          )}
          {selectedCategory && (
            <span className={`bg-gradient-to-r ${categoryColors[selectedCategory]} bg-opacity-20 border border-white/30 text-white px-3 py-1 rounded-full text-sm flex items-center gap-2`}>
              Category: {selectedCategory}
              <button
                onClick={() => onCategoryFilter(null)}
                className="hover:text-gray-300"
              >
                <X size={12} />
              </button>
            </span>
          )}
        </motion.div>
      )}
    </motion.div>
  );
};