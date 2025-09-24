'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Gauge, Settings, Shield, Zap, Wrench, Circle } from 'lucide-react';
import { f1CarParts, PartCategory } from '@/data/f1CarParts';

interface PartDetailModalProps {
  partId: string | null;
  isOpen: boolean;
  onClose: () => void;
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

export const PartDetailModal: React.FC<PartDetailModalProps> = ({
  partId,
  isOpen,
  onClose,
}) => {
  const part = partId ? f1CarParts[partId] : null;

  if (!part) return null;

  const IconComponent = categoryIcons[part.category];

  const modalVariants = {
    hidden: {
      opacity: 0,
      scale: 0.8,
      y: 50,
    },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: 'spring' as const,
        damping: 25,
        stiffness: 300,
      },
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      y: 50,
      transition: {
        duration: 0.2,
      },
    },
  };

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          variants={overlayVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={onClose}
        >
          <motion.div
            className="bg-gradient-to-br from-gray-900 via-gray-800 to-black rounded-2xl shadow-2xl border border-red-500/30 max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className={`bg-gradient-to-r ${categoryColors[part.category]} p-6 rounded-t-2xl relative`}>
              <button
                onClick={onClose}
                className="absolute top-4 right-4 text-white/80 hover:text-white transition-colors"
              >
                <X size={24} />
              </button>
              
              <div className="flex items-center gap-4">
                <div className="bg-white/20 p-3 rounded-lg">
                  <IconComponent />
                </div>
                <div>
                  <h2 className="text-3xl lg:text-4xl font-bold text-white mb-3 tracking-tight">{part.name}</h2>
                  <div className="flex items-center gap-2">
                    <span className="bg-white/20 text-white px-4 py-2 rounded-full text-sm font-medium">
                      {part.category}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 lg:p-8 space-y-8">
              {/* Short Description */}
              <div>
                <p className="text-gray-300 text-lg leading-relaxed">
                  {part.shortDescription}
                </p>
              </div>

              {/* Detailed Description */}
              <div>
                <h3 className="text-xl font-bold text-red-400 mb-3 flex items-center gap-2">
                  📖 Detailed Overview
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  {part.detailedDescription}
                </p>
              </div>

              {/* Technical Specifications */}
              <div>
                <h3 className="text-xl font-bold text-red-400 mb-3 flex items-center gap-2">
                  ⚙️ Technical Specifications
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {Object.entries(part.technicalSpecs).map(([key, value]) => (
                    value && (
                      <div key={key} className="bg-gray-800/50 rounded-lg p-4 border border-gray-700/50">
                        <div className="text-yellow-400 font-semibold capitalize">
                          {key.replace(/([A-Z])/g, ' $1').trim()}
                        </div>
                        <div className="text-gray-300">{value}</div>
                      </div>
                    )
                  ))}
                </div>
              </div>

              {/* Function */}
              <div>
                <h3 className="text-xl font-bold text-red-400 mb-3 flex items-center gap-2">
                  🎯 Primary Function
                </h3>
                <p className="text-gray-300 bg-gray-800/30 p-4 rounded-lg border-l-4 border-red-500">
                  {part.function}
                </p>
              </div>

              {/* Key Features */}
              <div>
                <h3 className="text-xl font-bold text-red-400 mb-3 flex items-center gap-2">
                  ✨ Key Features
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {part.keyFeatures.map((feature, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 bg-gray-800/30 p-3 rounded-lg border border-gray-700/30"
                    >
                      <div className="w-2 h-2 bg-red-500 rounded-full flex-shrink-0" />
                      <span className="text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Regulations */}
              <div>
                <h3 className="text-xl font-bold text-red-400 mb-3 flex items-center gap-2">
                  📋 FIA Regulations
                </h3>
                <p className="text-gray-300 bg-blue-900/20 p-4 rounded-lg border-l-4 border-blue-500">
                  {part.regulations}
                </p>
              </div>

              {/* Fun Fact */}
              <div className="bg-gradient-to-r from-yellow-900/30 to-orange-900/30 rounded-xl p-6 border border-yellow-500/30">
                <h3 className="text-xl font-bold text-yellow-400 mb-3 flex items-center gap-2">
                  🏆 Fun Fact
                </h3>
                <p className="text-gray-300 text-lg italic">
                  {part.funFact}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};