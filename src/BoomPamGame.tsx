import React, { useEffect } from 'react';
import { useGameState } from './hooks/useGameState';
import { useMarketData } from './hooks/useMarketData';
import { useAudioPlayer } from './hooks/useAudioPlayer';
import { GameHeader } from './components/GameHeader';
import { IntroPages } from './components/IntroPages';
import { TargetAudiencePhase } from './components/TargetAudiencePhase';
import { SloganPhase } from './components/SloganPhase';
import { SimulationPhase } from './components/SimulationPhase';
import { AnalysisPhase } from './components/AnalysisPhase';
import { ProgressTracker } from './components/ProgressTracker';
import { DataError } from './components/DataError';
import { 
  calculatePurchaseProbability, 
  getMatchScore, 
  checkSloganEffectiveness,
  getSampleSize 
} from './utils/calculations';
import { getAttributes, getAvailableCategories, getRandomSample } from './utils/gameLogic';

const BoomPamGame: React.FC = () => {
  const {
    gameState,
    updateGameState,
    updateTargetAudience,
    updateSlogan,
    setSloganEffectiveness,
    addSimulationResult,
    completeRound,
    startNewRound,
    updateAIMentor,
    addAIMessage,
    updateAnalysisData
  } = useGameState();

  const { marketPopulation, loading, error, retry } = useMarketData();
  const { audioPlaying, setAudioPlaying, playStartAudio } = useAudioPlayer();

  useEffect(() => {
    if (marketPopulation.length > 0) {
      updateGameState({ marketPopulation });
    }
  }, [marketPopulation]);

  const handleIntroNext = () => {
    if (gameState.startPhase < 2) {
      updateGameState({ startPhase: gameState.startPhase + 1 });
    } else {
      playStartAudio();
      updateGameState({ gameStarted: true });
    }
  };

  const proceedToPhase2 = () => {
    updateGameState({ phase: 2 });
  };

  const checkSlogan = () => {
    const effective = checkSloganEffectiveness(gameState.slogan);
    setSloganEffectiveness(effective);
  };

  const proceedToSimulation = () => {
    const shuffled = getRandomSample(gameState.marketPopulation, 10);
    
    updateGameState({
      phase: 3,
      currentSimulation: shuffled,
      simulationResults: [],
      roundEarnings: 0
    });
    
    setTimeout(() => runSimulation(shuffled), 1000);
  };

  const runSimulation = (customers: any[]) => {
    const results: any[] = [];
    
    customers.forEach((customer, index) => {
      setTimeout(() => {
        const probability = calculatePurchaseProbability(
          customer, 
          gameState.targetAudience, 
          gameState.sloganEffective
        );
        const purchased = Math.random() < probability;
        
        const result = {
          customer,
          purchased,
          earnings: purchased ? 5 : 0,
          matchScore: getMatchScore(customer, gameState.targetAudience)
        };
        
        results.push(result);
        addSimulationResult(result);
        
        if (index === customers.length - 1) {
          setTimeout(() => {
            const totalEarnings = results.reduce((sum, r) => sum + r.earnings, 0);
            const autoSample = getRandomSample(gameState.marketPopulation, getSampleSize(gameState.round));
            completeRound(totalEarnings, autoSample);
          }, 1500);
        }
      }, index * 800);
    });
  };

  const nextAnalysisSubPhase = () => {
    updateAnalysisData({
      analysisSubPhase: gameState.analysisData.analysisSubPhase + 1
    });
  };

  const viewHistoricalSample = (roundNumber: number) => {
    updateAnalysisData({
      currentSampleView: roundNumber,
      sample: gameState.allSamples[roundNumber] || gameState.analysisData.sample
    });
  };

  const sendToAIMentor = async () => {
    if (!gameState.aiMentor.currentInput.trim()) return;
    
    const userMessage = gameState.aiMentor.currentInput;
    
    addAIMessage({ type: 'user', text: userMessage });
    updateAIMentor({
      currentInput: '',
      isTyping: true,
      interactionCount: gameState.aiMentor.interactionCount + 1
    });
    
    setTimeout(() => {
      let fallbackResponse;
      const userLower = userMessage.toLowerCase();
      
      if (userLower.includes('השערה') || userLower.includes('חושב')) {
        fallbackResponse = 'מענין! מה גרם לכם לחשוב כך? האם ראיתם דפוס מסוים בנתונים שהוביל אתכם למסקנה הזו?';
      } else if (userLower.includes('מדגם')) {
        fallbackResponse = `${gameState.analysisData.sampleSize} אנשים מתוך 20 - זה מדגם קטן. מה אתם חושבים שזה אומר על הדיוק של המסקנות שלנו?`;
      } else if (userLower.includes('גרף') || userLower.includes('גראף')) {
        fallbackResponse = 'הגרף מראה לנו התפלגות מענינת! איזה דפוסים אתם רואים? האם יש קבוצות מסוימות שבולטות?';
      } else {
        fallbackResponse = 'מענין! איזה דפוס ראיתם במדגם? בואו נחשוב יחד - מה הנתונים מספרים לנו על הקהל?';
      }
      
      addAIMessage({ type: 'ai', text: fallbackResponse });
      updateAIMentor({ isTyping: false });
    }, 1500);
  };

  const canProceedToNextRound = () => {
    return gameState.aiMentor.interactionCount >= 2;
  };

  const handleStartNewRound = () => {
    if (gameState.round >= gameState.maxRounds) {
      alert(`המשחק הסתיים! רווחת בסך הכל: ₪${gameState.budget - 1000}`);
      return;
    }
    
    if (!canProceedToNextRound()) {
      alert('לפני שנמשיך לסיבוב הבא, בואו נדבר עוד קצת עם המנטור על התוצאות!');
      return;
    }
    
    startNewRound();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-2xl font-bold text-purple-600 mb-4">טוען נתונים...</div>
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return <DataError error={error} onRetry={retry} />;
  }

  if (!gameState.gameStarted) {
    return (
      <IntroPages
        startPhase={gameState.startPhase}
        onNext={handleIntroNext}
        audioPlaying={audioPlaying}
        setAudioPlaying={setAudioPlaying}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50" dir="rtl">
      <style>{`
        .animate-fade-in {
          animation: fadeIn 1s ease-in-out;
        }
        
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        
        .animate-pulse {
          animation: pulse 2s infinite;
        }
        
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
      `}</style>

      <GameHeader
        budget={gameState.budget}
        round={gameState.round}
        maxRounds={gameState.maxRounds}
      />

      <div className="container mx-auto p-6">
        {gameState.phase === 1 && (
          <TargetAudiencePhase
            round={gameState.round}
            targetAudience={gameState.targetAudience}
            attributes={getAttributes(gameState.marketPopulation)}
            availableCategories={getAvailableCategories(gameState.round)}
            onAttributeChange={updateTargetAudience}
            onProceed={proceedToPhase2}
          />
        )}

        {gameState.phase === 2 && (
          <SloganPhase
            targetAudience={gameState.targetAudience}
            slogan={gameState.slogan}
            sloganEffective={gameState.sloganEffective}
            onSloganChange={updateSlogan}
            onCheckSlogan={checkSlogan}
            onProceed={proceedToSimulation}
          />
        )}

        {gameState.phase === 3 && (
          <SimulationPhase
            roundEarnings={gameState.roundEarnings}
            simulationResults={gameState.simulationResults}
          />
        )}

        {gameState.phase === 4 && (
          <AnalysisPhase
            roundEarnings={gameState.roundEarnings}
            analysisData={gameState.analysisData}
            allSamples={gameState.allSamples}
            aiMentor={gameState.aiMentor}
            round={gameState.round}
            maxRounds={gameState.maxRounds}
            onNextSubPhase={nextAnalysisSubPhase}
            onViewSample={viewHistoricalSample}
            onAIInputChange={(value) => updateAIMentor({ currentInput: value })}
            onSendAIMessage={sendToAIMentor}
            onStartNewRound={handleStartNewRound}
            canProceedToNextRound={canProceedToNextRound()}
          />
        )}

        {gameState.round > 1 && (
          <ProgressTracker
            gameHistory={gameState.gameHistory}
            maxRounds={gameState.maxRounds}
          />
        )}
      </div>
    </div>
  );
};

export default BoomPamGame;