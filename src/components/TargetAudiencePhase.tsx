import React from 'react';
import { TargetAudience, GameAttributes } from '../types/game';

interface TargetAudiencePhaseProps {
  round: number;
  targetAudience: TargetAudience;
  attributes: GameAttributes;
  availableCategories: string[];
  onAttributeChange: (category: string, value: string) => void;
  onProceed: () => void;
}

export const TargetAudiencePhase: React.FC<TargetAudiencePhaseProps> = ({
  round,
  targetAudience,
  attributes,
  availableCategories,
  onAttributeChange,
  onProceed
}) => {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-xl font-bold mb-4 text-center">שלב 1: בחירת קהל יעד</h3>
        <p className="text-center text-gray-600 mb-6">
          {round === 1 && 'בחר קטגוריית גיל'}
          {round === 2 && 'בחר גיל ושכונה'}
          {round >= 3 && 'בחר מכל קטגוריה'}
        </p>
        
        <div className="space-y-6 mb-8">
          
          {availableCategories.includes('age') && (
            <div className="border rounded-lg p-4 bg-gray-50">
              <label className="block font-semibold mb-3 text-right">גיל:</label>
              <select
                value={targetAudience.age || ''}
                onChange={(e) => onAttributeChange('age', e.target.value)}
                className="w-full p-3 border rounded-lg text-right bg-white"
              >
                <option value="">בחר טווח גילאים</option>
                {attributes.age.map(range => (
                  <option key={range} value={range}>{range}</option>
                ))}
              </select>
            </div>
          )}

          {availableCategories.includes('neighborhood') && (
            <div className="border rounded-lg p-4 bg-gray-50">
              <label className="block font-semibold mb-3 text-right">שכונה:</label>
              <select
                value={targetAudience.neighborhood || ''}
                onChange={(e) => onAttributeChange('neighborhood', e.target.value)}
                className="w-full p-3 border rounded-lg text-right bg-white"
              >
                <option value="">בחר שכונה</option>
                {attributes.neighborhood.map(area => (
                  <option key={area} value={area}>{area}</option>
                ))}
              </select>
            </div>
          )}

          {availableCategories.includes('gender') && (
            <div className="border rounded-lg p-4 bg-gray-50">
              <label className="block font-semibold mb-3 text-right">מגדר:</label>
              <select
                value={targetAudience.gender || ''}
                onChange={(e) => onAttributeChange('gender', e.target.value)}
                className="w-full p-3 border rounded-lg text-right bg-white"
              >
                <option value="">בחר מגדר</option>
                {attributes.gender.map(g => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </div>
          )}

        </div>

        {Object.keys(targetAudience).length > 0 && (
          <div className="bg-blue-50 rounded-lg p-4 mb-6">
            <h4 className="font-semibold mb-2">הקהל היעד שנבחר:</h4>
            {Object.entries(targetAudience).map(([key, value]) => (
              <div key={key} className="text-sm">
                <span className="font-medium">
                  {key === 'gender' ? 'מגדר' : key === 'age' ? 'גיל' : 'שכונה'}:
                </span> {value}
              </div>
            ))}
          </div>
        )}

        <div className="text-center">
          <button
            onClick={onProceed}
            disabled={!targetAudience.age}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-8 py-3 rounded-lg font-semibold"
          >
            המשך לשלב 2
          </button>
        </div>
      </div>
    </div>
  );
};