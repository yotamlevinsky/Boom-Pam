import React from 'react';
import { SimulationResult } from '../types/game';

interface SimulationPhaseProps {
  roundEarnings: number;
  simulationResults: SimulationResult[];
}

export const SimulationPhase: React.FC<SimulationPhaseProps> = ({
  roundEarnings,
  simulationResults
}) => {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-xl font-bold mb-4 text-center">שלב 3: סימולציית השוק</h3>
        
        <div className="mb-4 bg-blue-50 p-3 rounded-lg text-center">
          <span className="font-semibold">רווחים: ₪{roundEarnings}</span>
        </div>

        <div className="space-y-4">
          {simulationResults.map((result, index) => (
            <div key={index} className="border rounded-lg p-4 bg-gray-50">
              <div className="flex justify-between items-start">
                <div className="text-right">
                  <div className="font-semibold">{result.customer.name}</div>
                  <div className="text-sm text-gray-600">
                    {result.customer.gender}, {result.customer.age} שנים, {result.customer.neighborhood}
                  </div>
                  <div className="text-sm text-gray-600">
                    העדפת סוכר: {result.customer.sugarPreference}
                  </div>
                </div>
                <div className="text-left">
                  <div className="bg-blue-100 px-2 py-1 rounded text-xs">
                    התאמה: {result.matchScore}
                  </div>
                </div>
              </div>
              
              <div className={`text-center p-2 rounded mt-2 font-semibold ${
                result.purchased ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
              }`}>
                {result.purchased ? 'קנה! +₪5' : 'לא קנה'}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};