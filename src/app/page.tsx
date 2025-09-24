'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Car, BookOpen, Trophy, Info } from 'lucide-react';
import { CarVisualization } from '@/components/CarVisualization';
import { SearchAndFilter } from '@/components/SearchAndFilter';
import { QuizMode } from '@/components/QuizMode';
import { PartCategory, searchParts, getPartsByCategory } from '@/data/f1CarParts';

export default function Home() {
  const [currentMode, setCurrentMode] = useState<'explore' | 'quiz'>('explore');
  const [selectedCategory, setSelectedCategory] = useState<PartCategory | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredParts, setFilteredParts] = useState<string[]>([]);

  useEffect(() => {
    let parts: string[] = [];
    
    if (searchQuery) {
      parts = searchParts(searchQuery).map(part => part.id);
    } else if (selectedCategory) {
      parts = getPartsByCategory(selectedCategory).map(part => part.id);
    }
    
    setFilteredParts(parts);
  }, [searchQuery, selectedCategory]);

  const toggleMode = () => {
    setCurrentMode(currentMode === 'explore' ? 'quiz' : 'explore');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black">
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
      
      <div className="relative z-10">
        <motion.header
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-r from-black via-red-900 to-black shadow-2xl border-b border-red-500/30"
        >
          <div className="container mx-auto px-6 lg:px-8 py-8">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="bg-gradient-to-br from-red-600 to-red-700 p-3 rounded-xl">
                  <Car className="text-white" size={32} />
                </div>
                <div>
                  <h1 className="text-3xl lg:text-5xl font-bold text-white tracking-tight">
                    F1 Car Anatomy
                  </h1>
                  <p className="text-red-200 text-lg lg:text-xl font-medium">
                    Interactive Formula 1 Car Component Explorer
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-black/50 rounded-xl p-1 border border-red-500/30">
                  <button
                    onClick={() => setCurrentMode('explore')}
                    className={`flex items-center gap-2 px-5 py-3 rounded-lg font-medium transition-all ${
                      currentMode === 'explore'
                        ? 'bg-red-600 text-white shadow-lg'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    <BookOpen size={20} />
                    <span className="hidden sm:inline">Explore</span>
                  </button>
                  <button
                    onClick={() => setCurrentMode('quiz')}
                    className={`flex items-center gap-2 px-5 py-3 rounded-lg font-medium transition-all ${
                      currentMode === 'quiz'
                        ? 'bg-red-600 text-white shadow-lg'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    <Trophy size={20} />
                    <span className="hidden sm:inline">Quiz</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.header>

        <main className="container mx-auto px-6 lg:px-8 py-10 lg:py-12">
          {currentMode === 'explore' ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="space-y-10 lg:space-y-12"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="bg-gradient-to-r from-gray-900/90 via-gray-800/90 to-gray-900/90 rounded-2xl p-8 lg:p-10 shadow-2xl border border-red-500/20 backdrop-blur-sm"
              >
                <div className="flex items-start gap-4">
                  <Info className="text-red-400 flex-shrink-0 mt-1" size={24} />
                  <div>
                    <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4 tracking-tight">
                      Welcome to F1 Car Anatomy
                    </h2>
                    <p className="text-gray-300 text-lg leading-relaxed mb-6">
                      Explore the incredible engineering behind Formula 1 cars. Click on any component 
                      to learn about its function, technical specifications, and the regulations that 
                      govern its design. Use the search and filter tools to find specific parts or 
                      browse by category.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span className="bg-red-600/20 border border-red-500/30 text-red-300 px-3 py-1 rounded-full text-sm">
                        🏎️ 18 Interactive Components
                      </span>
                      <span className="bg-blue-600/20 border border-blue-500/30 text-blue-300 px-3 py-1 rounded-full text-sm">
                        ⚙️ Technical Specifications
                      </span>
                      <span className="bg-green-600/20 border border-green-500/30 text-green-300 px-3 py-1 rounded-full text-sm">
                        📖 Educational Content
                      </span>
                      <span className="bg-purple-600/20 border border-purple-500/30 text-purple-300 px-3 py-1 rounded-full text-sm">
                        🧠 Quiz Mode Available
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>

              <SearchAndFilter
                onSearch={setSearchQuery}
                onCategoryFilter={setSelectedCategory}
                selectedCategory={selectedCategory}
                searchQuery={searchQuery}
              />

              {(searchQuery || selectedCategory) && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-gray-900/50 rounded-lg p-4 border border-gray-700/50"
                >
                  <p className="text-gray-300">
                    {filteredParts.length > 0 
                      ? `Found ${filteredParts.length} component${filteredParts.length !== 1 ? 's' : ''} matching your criteria. They are highlighted on the car below.`
                      : 'No components match your search criteria. Try a different search term or category.'
                    }
                  </p>
                </motion.div>
              )}

              <CarVisualization />

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="text-center"
              >
                <div className="bg-gradient-to-r from-green-900/30 to-blue-900/30 rounded-xl p-6 border border-green-500/30">
                  <h3 className="text-xl font-bold text-white mb-2">Ready for a Challenge?</h3>
                  <p className="text-gray-300 mb-4">
                    Test your Formula 1 knowledge with our interactive quiz mode!
                  </p>
                  <button
                    onClick={() => setCurrentMode('quiz')}
                    className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white px-6 py-3 rounded-lg font-medium transition-all transform hover:scale-105 flex items-center gap-2 mx-auto"
                  >
                    <Trophy size={20} />
                    Try Quiz Mode
                  </button>
                </div>
              </motion.div>
            </motion.div>
          ) : (
            <QuizMode 
              isActive={currentMode === 'quiz'} 
              onToggle={toggleMode}
            />
          )}
        </main>

        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="bg-gradient-to-r from-black via-gray-900 to-black border-t border-red-500/30 mt-16"
        >
          <div className="container mx-auto px-6 lg:px-8 py-10">
            <div className="text-center space-y-4">
              <div className="flex items-center justify-center gap-2">
                <Car className="text-red-500" size={24} />
                <span className="text-white font-bold text-lg">F1 Car Anatomy</span>
              </div>
              
              <p className="text-gray-400 max-w-2xl mx-auto">
                An interactive educational tool for Formula 1 enthusiasts. 
                Explore the incredible engineering behind the world&apos;s fastest racing cars.
              </p>
              
              <div className="flex items-center justify-center gap-6 pt-4">
                <div className="text-gray-400 text-sm">
                  Built with Next.js 14, TypeScript & Tailwind CSS
                </div>
              </div>
              
              <div className="text-gray-500 text-sm pt-4 border-t border-gray-800">
                Educational purposes only. F1 car designs and specifications are approximate 
                and based on publicly available information.
              </div>
            </div>
          </div>
        </motion.footer>
      </div>
    </div>
  );
}
