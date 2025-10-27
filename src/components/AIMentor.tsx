import React from 'react';
import { AIMentor as AIMentorType } from '../types/game';

interface AIMentorProps {
  aiMentor: AIMentorType;
  round: number;
  roundEarnings: number;
  onInputChange: (value: string) => void;
  onSendMessage: () => void;
}

export const AIMentor: React.FC<AIMentorProps> = ({
  aiMentor,
  round,
  roundEarnings,
  onInputChange,
  onSendMessage
}) => {
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      onSendMessage();
    }
  };

  return (
    <div className="bg-gray-50 rounded-lg p-4 mb-4">
      <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
        {aiMentor.messages.length === 0 && (
          <div className="bg-blue-100 text-blue-800 p-3 rounded">
            שלום! סיימנו את סיבוב {round}. הרווחת ₪{roundEarnings}!
            <br /><br />
            <strong>מה אתה חושב שאפשר ללמוד על הקהל שלנו? איפה הם גרים? מה הגיל שלהם?</strong>
          </div>
        )}
        
        {aiMentor.messages.map((message, index) => (
          <div key={index} className={`p-3 rounded ${
            message.type === 'ai' 
              ? 'bg-blue-100 text-blue-800' 
              : 'bg-gray-100 text-gray-800 text-right'
          }`}>
            {message.text}
          </div>
        ))}
        
        {aiMentor.isTyping && (
          <div className="bg-blue-50 text-blue-600 p-3 rounded">
            המנטור חושב...
          </div>
        )}
      </div>
      
      <div className="flex gap-2">
        <input
          type="text"
          value={aiMentor.currentInput}
          onChange={(e) => onInputChange(e.target.value)}
          onKeyPress={handleKeyPress}
          className="flex-1 p-3 border rounded-lg text-right"
          placeholder="שאל את המנטור על הנתונים..."
          disabled={aiMentor.isTyping}
        />
        <button
          onClick={onSendMessage}
          disabled={!aiMentor.currentInput.trim() || aiMentor.isTyping}
          className="bg-purple-600 hover:bg-purple-700 disabled:bg-gray-400 text-white px-6 py-3 rounded-lg font-semibold"
        >
          שלח
        </button>
      </div>
    </div>
  );
};