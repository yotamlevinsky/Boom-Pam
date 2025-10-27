import React from 'react';
import { Person, AnalysisData, AIMentor as AIMentorType } from '../types/game';
import { CustomChart } from './CustomChart';
import { AIMentor } from './AIMentor';

interface AnalysisPhaseProps {
  roundEarnings: number;
  analysisData: AnalysisData;
  allSamples: Record<number, Person[]>;
  aiMentor: AIMentorType;
  round: number;
  maxRounds: number;
  onNextSubPhase: () => void;
  onViewSample: (roundNumber: number) => void;
  onAIInputChange: (value: string) => void;
  onSendAIMessage: () => void;
  onStartNewRound: () => void;
  canProceedToNextRound: boolean;
}

export const AnalysisPhase: React.FC<AnalysisPhaseProps> = ({
  roundEarnings,
  analysisData,
  allSamples,
  aiMentor,
  round,
  maxRounds,
  onNextSubPhase,
  onViewSample,
  onAIInputChange,
  onSendAIMessage,
  onStartNewRound,
  canProceedToNextRound
}) => {
  const getCurrentViewedSample = () => {
    const viewRound = analysisData.currentSampleView || round;
    return allSamples[viewRound] || analysisData.sample || [];
  };

  if (analysisData.analysisSubPhase === 1) {
    return (
      <div className="max-w-6xl mx-auto">
        <div className="space-y-4">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-2xl font-bold mb-4 text-center">תוצאות הסיבוב</h3>
            <div className="text-center p-4 bg-green-50 rounded-lg mb-8">
              <div className="text-3xl font-bold text-green-800">₪{roundEarnings}</div>
              <div className="text-green-600">רווח בסיבוב זה</div>
            </div>

            <div className="text-center space-y-6 py-12">
              <h4 className="text-2xl font-bold text-gray-800">
                צוות הדאטא שלנו אסף לך נתונים על השכונה
              </h4>
              <p className="text-lg text-gray-600">
                לחץ על הכפתור לראות את המדגם
              </p>
              <button
                onClick={onNextSubPhase}
                className="bg-blue-600 hover:bg-blue-700 text-white px-12 py-4 rounded-lg font-semibold text-xl animate-pulse"
              >
                הצג מדגם
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (analysisData.analysisSubPhase === 2) {
    return (
      <div className="max-w-6xl mx-auto">
        <div className="space-y-4">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-2xl font-bold mb-4 text-center">תוצאות הסיבוב</h3>
            <div className="text-center p-4 bg-green-50 rounded-lg mb-6">
              <div className="text-3xl font-bold text-green-800">₪{roundEarnings}</div>
              <div className="text-green-600">רווח בסיבוב זה</div>
            </div>

            <h4 className="text-xl font-bold mb-4 text-center">מדגם מתושבי תל אביב</h4>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-gray-50 rounded-lg p-4">
                <h5 className="font-semibold mb-3 text-center">נתוני המדגם</h5>
                <div className="overflow-x-auto max-h-96 overflow-y-auto border rounded bg-white">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-100 sticky top-0">
                      <tr>
                        <th className="p-2 text-right">שם</th>
                        <th className="p-2 text-right">גיל</th>
                        <th className="p-2 text-right">מגדר</th>
                        <th className="p-2 text-right">שכונה</th>
                      </tr>
                    </thead>
                    <tbody>
                      {getCurrentViewedSample().map(person => (
                        <tr key={person.id} className="border-t hover:bg-gray-50">
                          <td className="p-2">{person.name}</td>
                          <td className="p-2">{person.age}</td>
                          <td className="p-2">{person.gender}</td>
                          <td className="p-2 text-xs">{person.neighborhood}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="border rounded-lg p-4 bg-white">
                <h5 className="font-semibold mb-3 text-center">גרף המדגם: שכונה לפי גיל</h5>
                <div className="text-xs text-gray-600 mb-2 text-center">
                  <span className="inline-block w-3 h-3 bg-blue-500 rounded mr-1"></span>זכר
                  <span className="inline-block w-3 h-3 bg-pink-500 rounded mr-1 ml-3"></span>נקבה
                </div>
                <div className="h-80">
                  <CustomChart data={getCurrentViewedSample()} />
                </div>
              </div>
            </div>

            <div className="text-center mt-6">
              <button
                onClick={onNextSubPhase}
                className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-lg font-semibold text-lg"
              >
                המשך למנטור החכם
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (analysisData.analysisSubPhase === 3) {
    return (
      <div className="max-w-6xl mx-auto">
        <div className="space-y-4">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-2xl font-bold mb-6 text-center">המנטור החכם</h3>
            
            <div className="mb-6">
              <h4 className="font-semibold mb-3 text-center">מדגמים מהסיבובים</h4>
              <div className="flex flex-wrap gap-3 justify-center">
                {Object.keys(allSamples).sort((a, b) => parseInt(a) - parseInt(b)).map(roundNum => (
                  <button
                    key={roundNum}
                    onClick={() => onViewSample(parseInt(roundNum))}
                    className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                      analysisData.currentSampleView === parseInt(roundNum)
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
                    }`}
                  >
                    מדגם סיבוב {roundNum}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-6 p-4 bg-blue-50 rounded-lg">
              <h5 className="font-semibold mb-3 text-center">
                מדגם סיבוב {analysisData.currentSampleView} 
                <span className="text-sm text-gray-600 mr-2">({getCurrentViewedSample().length} אנשים)</span>
              </h5>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="bg-white rounded p-3">
                  <div className="overflow-x-auto max-h-48 overflow-y-auto border rounded text-xs">
                    <table className="w-full">
                      <thead className="bg-gray-100 sticky top-0">
                        <tr>
                          <th className="p-1 text-right">שם</th>
                          <th className="p-1 text-right">גיל</th>
                          <th className="p-1 text-right">מגדר</th>
                        </tr>
                      </thead>
                      <tbody>
                        {getCurrentViewedSample().map(person => (
                          <tr key={person.id} className="border-t">
                            <td className="p-1">{person.name.split(' ')[0]}</td>
                            <td className="p-1">{person.age}</td>
                            <td className="p-1">{person.gender}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="bg-white rounded p-3">
                  <div className="h-48">
                    <CustomChart data={getCurrentViewedSample()} />
                  </div>
                </div>
              </div>
            </div>

            <AIMentor
              aiMentor={aiMentor}
              round={round}
              roundEarnings={roundEarnings}
              onInputChange={onAIInputChange}
              onSendMessage={onSendAIMessage}
            />

            <div className="text-center">
              <button
                onClick={onStartNewRound}
                disabled={!canProceedToNextRound}
                className={`px-8 py-4 rounded-lg font-semibold text-lg ${
                  canProceedToNextRound 
                    ? 'bg-green-600 hover:bg-green-700 text-white' 
                    : 'bg-gray-400 text-gray-200 cursor-not-allowed'
                }`}
              >
                {round >= maxRounds ? 'סיום המשחק' : 'סיבוב חדש'}
              </button>
              {!canProceedToNextRound && (
                <p className="text-sm text-gray-600 mt-2">
                  דבר עם המנטור עוד קצת לפני המעבר לסיבוב הבא! 
                  ({aiMentor.interactionCount}/2 שאלות)
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
};