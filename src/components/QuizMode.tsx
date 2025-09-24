'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, RotateCcw, Trophy, Target, CheckCircle, XCircle, BookOpen } from 'lucide-react';
import { getRandomPart, f1CarParts } from '@/data/f1CarParts';
import { CarVisualization } from './CarVisualization';

interface QuizStats {
  totalQuestions: number;
  correctAnswers: number;
  wrongAnswers: number;
  totalTime: number;
  bestStreak: number;
  gamesPlayed: number;
}

interface QuizModeProps {
  isActive: boolean;
  onToggle: () => void;
}

export const QuizMode: React.FC<QuizModeProps> = ({ isActive, onToggle }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [targetPart, setTargetPart] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [gameStartTime, setGameStartTime] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<{ type: 'correct' | 'wrong' | null; message: string }>({
    type: null,
    message: '',
  });
  const [stats, setStats] = useState<QuizStats>({
    totalQuestions: 0,
    correctAnswers: 0,
    wrongAnswers: 0,
    totalTime: 0,
    bestStreak: 0,
    gamesPlayed: 0,
  });

  const QUESTIONS_PER_GAME = 10;

  // Load stats from localStorage on mount
  useEffect(() => {
    const savedStats = localStorage.getItem('f1-quiz-stats');
    if (savedStats) {
      setStats(JSON.parse(savedStats));
    }
  }, []);

  // Save stats to localStorage whenever stats change
  useEffect(() => {
    localStorage.setItem('f1-quiz-stats', JSON.stringify(stats));
  }, [stats]);

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isActive && gameStartTime) {
      interval = setInterval(() => {
        setTimeElapsed(Math.floor((Date.now() - gameStartTime) / 1000));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isActive, gameStartTime]);

  const startGame = () => {
    setCurrentQuestion(1);
    setScore(0);
    setStreak(0);
    setTimeElapsed(0);
    setGameStartTime(Date.now());
    setFeedback({ type: null, message: '' });
    generateNewQuestion();
  };

  const generateNewQuestion = () => {
    const randomPart = getRandomPart();
    setTargetPart(randomPart.id);
  };

  const handleAnswer = (selectedPartId: string, isCorrect: boolean) => {
    const currentPart = f1CarParts[targetPart!];
    
    if (isCorrect) {
      setScore(score + 1);
      setStreak(streak + 1);
      setFeedback({
        type: 'correct',
        message: `✅ Correct! That's the ${currentPart.name}`,
      });
    } else {
      setStreak(0);
      const selectedPart = f1CarParts[selectedPartId];
      setFeedback({
        type: 'wrong',
        message: `❌ Wrong! You clicked ${selectedPart.name}, but the answer was ${currentPart.name}`,
      });
    }

    // Update stats
    setStats(prevStats => ({
      ...prevStats,
      totalQuestions: prevStats.totalQuestions + 1,
      correctAnswers: prevStats.correctAnswers + (isCorrect ? 1 : 0),
      wrongAnswers: prevStats.wrongAnswers + (isCorrect ? 0 : 1),
      bestStreak: Math.max(prevStats.bestStreak, streak + (isCorrect ? 1 : 0)),
    }));

    // Move to next question or end game
    setTimeout(() => {
      if (currentQuestion >= QUESTIONS_PER_GAME) {
        endGame();
      } else {
        setCurrentQuestion(currentQuestion + 1);
        generateNewQuestion();
        setFeedback({ type: null, message: '' });
      }
    }, 2000);
  };

  const endGame = () => {
    setStats(prevStats => ({
      ...prevStats,
      totalTime: prevStats.totalTime + timeElapsed,
      gamesPlayed: prevStats.gamesPlayed + 1,
    }));
    
    setTargetPart(null);
    setGameStartTime(null);
  };

  const resetStats = () => {
    const emptyStats: QuizStats = {
      totalQuestions: 0,
      correctAnswers: 0,
      wrongAnswers: 0,
      totalTime: 0,
      bestStreak: 0,
      gamesPlayed: 0,
    };
    setStats(emptyStats);
    localStorage.setItem('f1-quiz-stats', JSON.stringify(emptyStats));
  };

  const formatTime = (seconds: number): string => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  if (!isActive) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center"
      >
        <button
          onClick={onToggle}
          className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg transform transition-all hover:scale-105 flex items-center gap-3 mx-auto"
        >
          <BookOpen size={24} />
          Enter Quiz Mode
        </button>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Quiz Header */}
      <div className="bg-gradient-to-r from-red-900 via-red-800 to-red-900 rounded-xl p-6 text-white">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-4">
            <Trophy className="text-yellow-400" size={32} />
            <div>
              <h2 className="text-2xl font-bold">F1 Anatomy Quiz</h2>
              <p className="text-red-200">Test your Formula 1 knowledge!</p>
            </div>
          </div>
          
          <button
            onClick={onToggle}
            className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition-all"
          >
            Exit Quiz Mode
          </button>
        </div>

        {/* Game Stats */}
        {targetPart && (
          <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white/10 rounded-lg p-3 text-center">
              <div className="text-2xl font-bold">{currentQuestion}/{QUESTIONS_PER_GAME}</div>
              <div className="text-sm text-red-200">Question</div>
            </div>
            <div className="bg-white/10 rounded-lg p-3 text-center">
              <div className="text-2xl font-bold text-green-400">{score}</div>
              <div className="text-sm text-red-200">Score</div>
            </div>
            <div className="bg-white/10 rounded-lg p-3 text-center">
              <div className="text-2xl font-bold text-yellow-400">{streak}</div>
              <div className="text-sm text-red-200">Streak</div>
            </div>
            <div className="bg-white/10 rounded-lg p-3 text-center">
              <div className="text-2xl font-bold text-blue-400">{formatTime(timeElapsed)}</div>
              <div className="text-sm text-red-200">Time</div>
            </div>
          </div>
        )}
      </div>

      {/* Game States */}
      <AnimatePresence mode="wait">
        {!targetPart && currentQuestion === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="text-center space-y-6"
          >
            <div className="bg-gray-900 rounded-xl p-8">
              <Target size={64} className="mx-auto text-red-500 mb-4" />
              <h3 className="text-2xl font-bold text-white mb-4">Ready to Test Your F1 Knowledge?</h3>
              <p className="text-gray-400 mb-6">
                You&apos;ll see {QUESTIONS_PER_GAME} questions. Click on the correct part of the F1 car when prompted!
              </p>
              
              <button
                onClick={startGame}
                className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg transform transition-all hover:scale-105 flex items-center gap-3 mx-auto"
              >
                <Play size={24} />
                Start Quiz
              </button>
            </div>

            {/* Stats Display */}
            {stats.gamesPlayed > 0 && (
              <div className="bg-gray-900 rounded-xl p-6">
                <h4 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <Trophy className="text-yellow-400" />
                  Your Statistics
                </h4>
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 text-center">
                  <div className="bg-gray-800 rounded-lg p-4">
                    <div className="text-2xl font-bold text-green-400">
                      {stats.gamesPlayed}
                    </div>
                    <div className="text-sm text-gray-400">Games Played</div>
                  </div>
                  <div className="bg-gray-800 rounded-lg p-4">
                    <div className="text-2xl font-bold text-blue-400">
                      {stats.totalQuestions > 0 ? Math.round((stats.correctAnswers / stats.totalQuestions) * 100) : 0}%
                    </div>
                    <div className="text-sm text-gray-400">Accuracy</div>
                  </div>
                  <div className="bg-gray-800 rounded-lg p-4">
                    <div className="text-2xl font-bold text-yellow-400">
                      {stats.bestStreak}
                    </div>
                    <div className="text-sm text-gray-400">Best Streak</div>
                  </div>
                  <div className="bg-gray-800 rounded-lg p-4">
                    <div className="text-2xl font-bold text-purple-400">
                      {stats.totalQuestions}
                    </div>
                    <div className="text-sm text-gray-400">Total Questions</div>
                  </div>
                  <div className="bg-gray-800 rounded-lg p-4">
                    <div className="text-2xl font-bold text-red-400">
                      {formatTime(Math.round(stats.totalTime / (stats.gamesPlayed || 1)))}
                    </div>
                    <div className="text-sm text-gray-400">Avg. Game Time</div>
                  </div>
                  <div className="bg-gray-800 rounded-lg p-4">
                    <button
                      onClick={resetStats}
                      className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-sm transition-all flex items-center gap-1 mx-auto"
                    >
                      <RotateCcw size={16} />
                      Reset
                    </button>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        )}

        {targetPart && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {/* Feedback */}
            <AnimatePresence>
              {feedback.type && (
                <motion.div
                  initial={{ opacity: 0, y: -20, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20, scale: 0.8 }}
                  className={`text-center p-4 rounded-xl mb-6 ${
                    feedback.type === 'correct'
                      ? 'bg-green-900/50 border border-green-500/50 text-green-300'
                      : 'bg-red-900/50 border border-red-500/50 text-red-300'
                  }`}
                >
                  <div className="text-lg font-bold flex items-center justify-center gap-2">
                    {feedback.type === 'correct' ? (
                      <CheckCircle className="text-green-400" />
                    ) : (
                      <XCircle className="text-red-400" />
                    )}
                    {feedback.message}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <CarVisualization
              isQuizMode={true}
              quizTargetPart={targetPart}
              onQuizAnswer={handleAnswer}
            />
          </motion.div>
        )}

        {!targetPart && currentQuestion > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center space-y-6"
          >
            <div className="bg-gradient-to-br from-green-900 to-green-800 rounded-xl p-8 border border-green-500/30">
              <Trophy size={64} className="mx-auto text-yellow-400 mb-4" />
              <h3 className="text-3xl font-bold text-white mb-2">Quiz Complete!</h3>
              <p className="text-green-200 mb-6">
                You scored {score} out of {QUESTIONS_PER_GAME} ({Math.round((score / QUESTIONS_PER_GAME) * 100)}%)
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="bg-white/10 rounded-lg p-4">
                  <div className="text-2xl font-bold text-green-400">{score}</div>
                  <div className="text-sm text-green-200">Correct</div>
                </div>
                <div className="bg-white/10 rounded-lg p-4">
                  <div className="text-2xl font-bold text-yellow-400">{Math.max(streak, stats.bestStreak)}</div>
                  <div className="text-sm text-green-200">Best Streak</div>
                </div>
                <div className="bg-white/10 rounded-lg p-4">
                  <div className="text-2xl font-bold text-blue-400">{formatTime(timeElapsed)}</div>
                  <div className="text-sm text-green-200">Time</div>
                </div>
              </div>
              
              <button
                onClick={startGame}
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg transform transition-all hover:scale-105 flex items-center gap-3 mx-auto"
              >
                <Play size={24} />
                Play Again
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};