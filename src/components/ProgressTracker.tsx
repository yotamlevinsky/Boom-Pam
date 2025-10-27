import React from 'react';
import { GameHistoryRound } from '../types/game';

interface ProgressTrackerProps {
  gameHistory: GameHistoryRound[];
  maxRounds: number;
}

export const ProgressTracker: React.FC<ProgressTrackerProps> = ({ gameHistory, maxRounds }) => {
  return (
    <div className="mt-8 bg-white rounded-lg shadow-lg p-4">
      <h4 className="font-bold mb-3 text-center">התקדמות</h4>
      <div className="flex justify-center space-x-2">
        {gameHistory.map((round, index) => (
          <div key={index} className="text-center">
            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
              {index + 1}
            </div>
            <div className="text-xs mt-1">₪{round.earnings}</div>
          </div>
        ))}
        {Array.from({ length: maxRounds - gameHistory.length }, (_, i) => (
          <div key={`future-${i}`} className="text-center">
            <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-gray-600 text-xs">
              {gameHistory.length + i + 1}
            </div>
            <div className="text-xs mt-1">₪0</div>
          </div>
        ))}
      </div>
    </div>
  );
};