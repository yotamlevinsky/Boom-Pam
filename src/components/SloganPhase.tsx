import React from 'react';
import { TargetAudience } from '../types/game';

interface SloganPhaseProps {
  targetAudience: TargetAudience;
  slogan: string;
  sloganEffective: boolean | null;
  onSloganChange: (slogan: string) => void;
  onCheckSlogan: () => void;
  onProceed: () => void;
}

export const SloganPhase: React.FC<SloganPhaseProps> = ({
  targetAudience,
  slogan,
  sloganEffective,
  onSloganChange,
  onCheckSlogan,
  onProceed
}) => {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-xl font-bold mb-4 text-center">שלב 2: יצירת מסר פרסומי</h3>
        
        <div className="bg-blue-50 rounded-lg p-4 mb-6">
          <h4 className="font-semibold mb-2">קהל היעד שלכם:</h4>
          {Object.entries(targetAudience).map(([key, value]) => (
            <div key={key} className="text-sm">
              <span className="font-medium">
                {key === 'gender' ? 'מגדר' : key === 'age' ? 'גיל' : 'שכונה'}:
              </span> {value}
            </div>
          ))}
        </div>

        <div className="mb-6">
          <label className="block font-semibold mb-2">המסר הפרסומי שלכם:</label>
          <input
            type="text"
            value={slogan}
            onChange={(e) => onSloganChange(e.target.value)}
            className="w-full p-3 border rounded-lg text-right"
            placeholder="כתבו מסר פרסומי מענין..."
          />
        </div>

        <div className="mb-6 text-center">
          <button
            onClick={onCheckSlogan}
            disabled={!slogan.trim()}
            className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white px-6 py-2 rounded-lg"
          >
            בדוק מסר
          </button>
        </div>

        {sloganEffective !== null && (
          <div className={`p-4 rounded-lg mb-6 ${
            sloganEffective ? 'bg-green-100 border border-green-400' : 'bg-red-100 border border-red-400'
          }`}>
            <div className={`font-semibold ${
              sloganEffective ? 'text-green-800' : 'text-red-800'
            }`}>
              {sloganEffective 
                ? 'מסר מצוין! יעזור למכירות!' 
                : 'אפשר לשפר - נסו מילים כמו "מתוק", "טעים", "רענן"'
              }
            </div>
          </div>
        )}

        {sloganEffective !== null && (
          <div className="text-center">
            <button
              onClick={onProceed}
              className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-lg font-semibold"
            >
              התחל סימולציה
            </button>
          </div>
        )}
      </div>
    </div>
  );
};