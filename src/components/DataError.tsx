import React from 'react';

interface DataErrorProps {
  error: string;
  onRetry: () => void;
}

export const DataError: React.FC<DataErrorProps> = ({ error, onRetry }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50 flex items-center justify-center p-4" dir="rtl">
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-2xl mx-auto text-center">
        <div className="text-6xl mb-6">⚠️</div>
        
        <h1 className="text-3xl font-bold text-red-600 mb-4">
          שגיאה בטעינת נתונים
        </h1>
        
        <h2 className="text-xl font-semibold text-gray-700 mb-6">
          Data Loading Error
        </h2>
        
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 text-right">
          <pre className="text-sm text-red-800 whitespace-pre-wrap font-mono">
            {error}
          </pre>
        </div>
        
        <div className="space-y-4 text-gray-600 text-right mb-8">
          <p className="text-lg">
            <strong>המשחק זקוק לנתונים אמיתיים כדי לפעול.</strong>
          </p>
          <p>
            אנא ודא שיש חיבור לאינטרנט או שהקובץ המקומי זמין.
          </p>
          <p className="text-sm">
            The game requires real data to function properly.
            Please ensure internet connectivity or local file availability.
          </p>
        </div>
        
        <div className="space-y-4">
          <button
            onClick={onRetry}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold text-lg transition-colors"
          >
            נסה שוב / Retry
          </button>
          
          <div className="text-sm text-gray-500">
            <p>נתונים נטענים מ:</p>
            <p className="font-mono text-xs">
              1. GitHub: synthetic_tel_aviv_data_2025-09-03 (2).csv
            </p>
            <p className="font-mono text-xs">
              2. Local: /src/data/synthetic_tel_aviv_data_2025-09-03 (1).csv
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};