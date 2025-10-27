import React from 'react';

interface IntroPagesProps {
  startPhase: number;
  onNext: () => void;
  audioPlaying: boolean;
  setAudioPlaying: (playing: boolean) => void;
}

export const IntroPages: React.FC<IntroPagesProps> = ({ 
  startPhase, 
  onNext, 
  setAudioPlaying 
}) => {
  return (
    <>
      <audio 
        id="startAudio" 
        loop 
        onPlay={() => setAudioPlaying(true)}
        onPause={() => setAudioPlaying(false)}
        onEnded={() => setAudioPlaying(false)}
      >
        <source src="https://static.wixstatic.com/mp3/35149b_9a5500c9d9784b0da32f1690e6f5f840.mp3" type="audio/mpeg" />
      </audio>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in {
          animation: fadeIn 0.8s ease-out;
        }
      `}</style>

      {startPhase === 0 && (
        <div className="min-h-screen bg-blue-800 flex items-center justify-center p-4" dir="rtl">
          <div className="text-center max-w-4xl mx-auto animate-fade-in">
            <h1 className="text-white text-4xl md:text-6xl lg:text-7xl font-extrabold mb-12 drop-shadow-2xl leading-tight px-4">
              תקשיבו טוב טוב אנחנו צריכים אתכם למשימה חשובה
            </h1>
            <button
              onClick={onNext}
              className="bg-white text-blue-800 hover:bg-gray-100 font-bold text-2xl md:text-3xl px-12 py-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-105"
            >
              כן
            </button>
          </div>
        </div>
      )}

      {startPhase === 1 && (
        <div className="min-h-screen bg-blue-800 flex items-center justify-center p-4" dir="rtl">
          <div className="text-center max-w-4xl mx-auto animate-fade-in">
            <h1 className="text-white text-4xl md:text-6xl lg:text-7xl font-extrabold mb-12 drop-shadow-2xl leading-tight px-4">
              אנחנו חייבים למכור כמה שיותר פחיות של בום פאם
            </h1>
            <button
              onClick={onNext}
              className="bg-white text-blue-800 hover:bg-gray-100 font-bold text-2xl md:text-3xl px-12 py-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-105"
            >
              כן בוס
            </button>
          </div>
        </div>
      )}

      {startPhase === 2 && (
        <div className="min-h-screen bg-blue-800 flex items-center justify-center p-4" dir="rtl">
          <div className="text-center max-w-5xl mx-auto animate-fade-in">
            <h1 className="text-white text-4xl md:text-6xl lg:text-7xl font-extrabold mb-12 drop-shadow-2xl leading-tight px-4">
              אנחנו רוצים להשתלט על העיר תל אביב
            </h1>
            <button
              onClick={onNext}
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600 font-bold text-xl md:text-2xl lg:text-3xl px-8 md:px-12 py-4 md:py-6 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 animate-pulse leading-tight max-w-3xl"
            >
              אנחנו מוכנים להתחיל את מסע הפרסום האגרסיבי ביותר שנראה אי פעם
            </button>
          </div>
        </div>
      )}
    </>
  );
};