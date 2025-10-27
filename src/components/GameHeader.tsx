import React from 'react';

interface GameHeaderProps {
  budget: number;
  round: number;
  maxRounds: number;
}

export const GameHeader: React.FC<GameHeaderProps> = ({ budget, round, maxRounds }) => {
  return (
    <header className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-6 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold">BOOM PAM</h1>
          <p className="text-purple-200">המשחק שילמד אותך איך לנהל חברה!</p>
        </div>
        <div className="text-left">
          <div className="bg-white/20 rounded-lg p-4">
            <div className="text-2xl font-bold">₪{budget}</div>
            <div className="text-sm">סיבוב {round}/{maxRounds}</div>
          </div>
        </div>
      </div>
    </header>
  );
};