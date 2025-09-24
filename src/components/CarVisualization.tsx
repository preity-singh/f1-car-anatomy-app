'use client';

import React, { useState } from 'react';
import { F1CarSVG } from './F1CarSVG';
import { PartDetailModal } from './PartDetailModal';
import { f1CarParts } from '@/data/f1CarParts';
import { motion, AnimatePresence } from 'framer-motion';

interface CarVisualizationProps {
  selectedPartId?: string | null;
  onPartSelect?: (partId: string | null) => void;
  isQuizMode?: boolean;
  quizTargetPart?: string | null;
  onQuizAnswer?: (partId: string, isCorrect: boolean) => void;
}

export const CarVisualization: React.FC<CarVisualizationProps> = ({
  selectedPartId,
  onPartSelect,
  isQuizMode = false,
  quizTargetPart,
  onQuizAnswer,
}) => {
  const [hoveredPart, setHoveredPart] = useState<string | null>(null);
  const [modalPartId, setModalPartId] = useState<string | null>(null);

  const handlePartClick = (partId: string) => {
    if (isQuizMode && quizTargetPart && onQuizAnswer) {
      const isCorrect = partId === quizTargetPart;
      onQuizAnswer(partId, isCorrect);
      return;
    }

    setModalPartId(partId);
    onPartSelect?.(partId);
  };

  const handleCloseModal = () => {
    setModalPartId(null);
    onPartSelect?.(null);
  };

  const currentPart = hoveredPart ? f1CarParts[hoveredPart] : null;

  return (
    <div className="relative w-full">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-2xl p-8 lg:p-12 shadow-2xl border border-red-500/20"
      >
        {/* Quiz Mode Header */}
        {isQuizMode && quizTargetPart && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-6 text-center"
          >
            <div className="bg-red-600 text-white px-6 py-3 rounded-lg inline-block font-bold text-lg">
              🏎️ Quiz Mode: Click on the{' '}
              <span className="text-yellow-300">
                {f1CarParts[quizTargetPart]?.name}
              </span>
            </div>
          </motion.div>
        )}

        {/* Car Visualization */}
        <div className="relative">
          <F1CarSVG
            onPartClick={handlePartClick}
            onPartHover={setHoveredPart}
            hoveredPart={hoveredPart}
            selectedPart={selectedPartId}
          />

          {/* Hover Tooltip */}
          <AnimatePresence>
            {currentPart && !isQuizMode && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute top-4 right-4 bg-black/90 text-white px-4 py-2 rounded-lg shadow-lg border border-red-500/50 max-w-sm"
              >
                <h3 className="font-bold text-red-400">{currentPart.name}</h3>
                <p className="text-sm text-gray-300">{currentPart.shortDescription}</p>
                <div className="text-xs text-yellow-400 mt-1">
                  Category: {currentPart.category}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Interactive Instructions */}
        {!isQuizMode && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-6 text-center text-gray-400"
          >
            <p>🖱️ Hover over parts to see details • Click for comprehensive information</p>
          </motion.div>
        )}
      </motion.div>

      {/* Part Detail Modal */}
      <PartDetailModal
        partId={modalPartId}
        isOpen={!!modalPartId}
        onClose={handleCloseModal}
      />
    </div>
  );
};